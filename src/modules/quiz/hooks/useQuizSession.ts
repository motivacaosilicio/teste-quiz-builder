import { useState, useCallback, useEffect } from 'react';
import { QuizSession, QuizAnswer, QuizEvent, Person } from '../types';
import { quizApi } from '../api/quizApi';

export interface UseQuizSessionReturn {
  session: QuizSession | null;
  isLoading: boolean;
  error: string | null;
  
  // Session management
  startSession: (quizId: string, personData?: Partial<Person>) => Promise<QuizSession>;
  completeSession: () => Promise<void>;
  updateSessionStatus: (status: QuizSession['status']) => Promise<void>;
  
  // Navigation
  goToStep: (stepIndex: number | string) => Promise<void>;
  nextStep: () => Promise<void>;
  previousStep: () => Promise<void>;
  
  // Answers
  recordAnswer: (questionId: string, answer: any) => Promise<void>;
  getAnswer: (questionId: string) => any;
  getAllAnswers: () => Record<string, any>;
  
  // Events
  recordEvent: (eventType: QuizEvent['event_type'], eventData?: any) => Promise<void>;
  getEvents: () => QuizEvent[];
}

export const useQuizSession = (): UseQuizSessionReturn => {
  const [session, setSession] = useState<QuizSession | null>(null);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [events, setEvents] = useState<QuizEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load existing session from localStorage on mount
  useEffect(() => {
    const savedSessionId = localStorage.getItem('quiz_session_id');
    if (savedSessionId) {
      loadSession(savedSessionId);
    }
  }, []);

  const loadSession = async (sessionId: string) => {
    try {
      setIsLoading(true);
      const sessionData = await quizApi.getSession(sessionId);
      if (!sessionData) return;
      
      const sessionAnswers = await quizApi.getSessionAnswers(sessionId);
      const sessionEvents = await quizApi.getSessionEvents(sessionId);
      
      setSession(sessionData);
      
      // Convert answers array to object
      const answersMap: Record<string, any> = {};
      sessionAnswers.forEach((answer: QuizAnswer) => {
        answersMap[answer.question_id] = answer.answer_data || answer.answer_text || answer.answer_option_id;
      });
      setAnswers(answersMap);
      
      // Map events with proper typing
      const mappedEvents: QuizEvent[] = sessionEvents.map((event: any) => ({
        id: event.id,
        quiz_session_id: event.quiz_session_id || event.session_id,
        event_type: event.event_type as QuizEvent['event_type'],
        event_data: event.event_data || {},
        created_at: event.created_at
      }));
      setEvents(mappedEvents);
      
      localStorage.setItem('quiz_session_id', sessionId);
    } catch (err: any) {
      setError(err.message || 'Failed to load session');
    } finally {
      setIsLoading(false);
    }
  };

  const startSession = useCallback(async (quizId: string, personData?: Partial<Person>): Promise<QuizSession> => {
    try {
      setIsLoading(true);
      setError(null);

      // Create or get person
      let person: Person | null = null;
      if (personData?.email || personData?.phone) {
        person = await quizApi.createOrGetPerson(
          personData.email || '',
          personData.name,
          personData.phone
        );
      }

      // Create session
      const newSession = await quizApi.createSession(quizId, person?.id);

      setSession(newSession);
      setAnswers({});
      setEvents([]);
      
      localStorage.setItem('quiz_session_id', newSession.id);
      
      // Record start event
      await recordEvent('quiz_start', { quizId });
      
      return newSession;
    } catch (err: any) {
      setError(err.message || 'Failed to start session');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const completeSession = useCallback(async (): Promise<void> => {
    if (!session) return;

    try {
      setIsLoading(true);
      
      const updatedSession = await quizApi.completeSession(session.id);
      setSession(updatedSession);
      await recordEvent('quiz_complete', { sessionId: session.id });
      
      localStorage.removeItem('quiz_session_id');
    } catch (err: any) {
      setError(err.message || 'Failed to complete session');
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  const updateSessionStatus = useCallback(async (status: QuizSession['status']): Promise<void> => {
    if (!session) return;

    try {
      const updatedSession = await quizApi.updateSession(session.id, { status });
      setSession(updatedSession);
    } catch (err: any) {
      setError(err.message || 'Failed to update session status');
    }
  }, [session]);

  const goToStep = useCallback(async (stepIndex: number | string): Promise<void> => {
    if (!session) return;

    try {
      const updatedSession = await quizApi.updateSession(session.id, {
        current_step: stepIndex
      });
      setSession(updatedSession);
    } catch (err: any) {
      setError(err.message || 'Failed to navigate to step');
    }
  }, [session]);

  const nextStep = useCallback(async (): Promise<void> => {
    if (!session) return;
    const currentStep = typeof session.current_step === 'number' 
      ? session.current_step + 1 
      : parseInt(session.current_step as string) + 1;
    await goToStep(currentStep);
  }, [session, goToStep]);

  const previousStep = useCallback(async (): Promise<void> => {
    if (!session) return;
    const currentStep = typeof session.current_step === 'number' 
      ? Math.max(0, session.current_step - 1)
      : Math.max(0, parseInt(session.current_step as string) - 1);
    await goToStep(currentStep);
  }, [session, goToStep]);

  const recordAnswer = useCallback(async (questionId: string, answer: any): Promise<void> => {
    if (!session) return;

    try {
      await quizApi.saveAnswer(session.id, questionId, questionId, String(answer));
      
      // Update local state
      setAnswers(prev => ({
        ...prev,
        [questionId]: answer
      }));

      await recordEvent('answer', { questionId, answer });
    } catch (err: any) {
      setError(err.message || 'Failed to record answer');
    }
  }, [session]);

  const getAnswer = useCallback((questionId: string): any => {
    return answers[questionId];
  }, [answers]);

  const getAllAnswers = useCallback((): Record<string, any> => {
    return { ...answers };
  }, [answers]);

  const recordEvent = useCallback(async (eventType: QuizEvent['event_type'], eventData?: any): Promise<void> => {
    if (!session) return;

    try {
      const newEvent = await quizApi.trackEvent(session.id, eventType, eventData);
      setEvents(prev => [...prev, newEvent]);
    } catch (err: any) {
      console.error('Failed to record event:', err);
      // Don't throw error for events to avoid breaking user flow
    }
  }, [session]);

  const getEvents = useCallback((): QuizEvent[] => {
    return [...events];
  }, [events]);

  return {
    session,
    isLoading,
    error,
    startSession,
    completeSession,
    updateSessionStatus,
    goToStep,
    nextStep,
    previousStep,
    recordAnswer,
    getAnswer,
    getAllAnswers,
    recordEvent,
    getEvents
  };
};