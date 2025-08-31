import { useState, useCallback, useEffect } from 'react';
import { ComponentInstance } from '../types';

export interface FunnelSession {
  id: string;
  funnelId: string;
  currentStepIndex: number;
  startedAt: Date;
  completedAt?: Date;
  answers: Record<string, any>;
  events: SessionEvent[];
  metadata: Record<string, any>;
}

export interface SessionEvent {
  id: string;
  sessionId: string;
  type: 'step_viewed' | 'component_interacted' | 'answer_recorded' | 'step_completed';
  data: Record<string, any>;
  timestamp: Date;
}

export interface UseFunnelSessionReturn {
  session: FunnelSession | null;
  currentStepIndex: number;
  answers: Record<string, any>;
  isLoading: boolean;
  error: string | null;
  
  // Session management
  startSession: (funnelId: string) => Promise<void>;
  completeSession: () => Promise<void>;
  
  // Step navigation
  goToStep: (stepIndex: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  
  // Answer management
  recordAnswer: (componentId: string, value: any) => void;
  getAnswer: (componentId: string) => any;
  
  // Events
  recordEvent: (type: SessionEvent['type'], data: Record<string, any>) => void;
}

export const useFunnelSession = (): UseFunnelSessionReturn => {
  const [session, setSession] = useState<FunnelSession | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const startSession = useCallback(async (funnelId: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const newSession: FunnelSession = {
        id: generateId(),
        funnelId,
        currentStepIndex: 0,
        startedAt: new Date(),
        answers: {},
        events: [],
        metadata: {}
      };
      
      setSession(newSession);
      
      // Record session start event
      const startEvent: SessionEvent = {
        id: generateId(),
        sessionId: newSession.id,
        type: 'step_viewed',
        data: { stepIndex: 0 },
        timestamp: new Date()
      };
      
      newSession.events.push(startEvent);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start session');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const completeSession = useCallback(async () => {
    if (!session) return;
    
    setIsLoading(true);
    try {
      const updatedSession = {
        ...session,
        completedAt: new Date()
      };
      
      setSession(updatedSession);
      
      // Here you could save to database
      console.log('Session completed:', updatedSession);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to complete session');
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  const goToStep = useCallback((stepIndex: number) => {
    if (!session) return;
    
    const updatedSession = {
      ...session,
      currentStepIndex: stepIndex
    };
    
    setSession(updatedSession);
    
    // Record step view event
    recordEvent('step_viewed', { stepIndex });
  }, [session]);

  const nextStep = useCallback(() => {
    if (!session) return;
    goToStep(session.currentStepIndex + 1);
  }, [session, goToStep]);

  const previousStep = useCallback(() => {
    if (!session) return;
    if (session.currentStepIndex > 0) {
      goToStep(session.currentStepIndex - 1);
    }
  }, [session, goToStep]);

  const recordAnswer = useCallback((componentId: string, value: any) => {
    if (!session) return;
    
    const updatedSession = {
      ...session,
      answers: {
        ...session.answers,
        [componentId]: value
      }
    };
    
    setSession(updatedSession);
    
    // Record answer event
    recordEvent('answer_recorded', { componentId, value });
  }, [session]);

  const getAnswer = useCallback((componentId: string) => {
    return session?.answers[componentId];
  }, [session]);

  const recordEvent = useCallback((type: SessionEvent['type'], data: Record<string, any>) => {
    if (!session) return;
    
    const event: SessionEvent = {
      id: generateId(),
      sessionId: session.id,
      type,
      data,
      timestamp: new Date()
    };
    
    setSession(prev => prev ? {
      ...prev,
      events: [...prev.events, event]
    } : null);
  }, [session]);

  return {
    session,
    currentStepIndex: session?.currentStepIndex ?? 0,
    answers: session?.answers ?? {},
    isLoading,
    error,
    
    startSession,
    completeSession,
    
    goToStep,
    nextStep,
    previousStep,
    
    recordAnswer,
    getAnswer,
    
    recordEvent
  };
};