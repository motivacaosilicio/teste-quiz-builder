import { supabase } from "@/integrations/supabase/client";
import type { QuizSession, QuizAnswer, QuizEvent, Quiz } from "../types";

export const quizApi = {
  // Get quiz by slug
  getQuizBySlug: async (slug: string): Promise<Quiz | null> => {
    const { data, error } = await supabase
      .from('quizzes')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw error;
    }
    return data;
  },

  // Get all quizzes (for compatibility with old API)
  getQuizzes: async (): Promise<Quiz[]> => {
    const { data, error } = await supabase
      .from('quizzes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Legacy methods for compatibility
  getFunnelBySlug: async (slug: string): Promise<Quiz | null> => {
    return quizApi.getQuizBySlug(slug);
  },

  getAllFunnels: async (): Promise<Quiz[]> => {
    return quizApi.getQuizzes();
  },

  // Create a new quiz session with session token
  createSession: async (quizId: string, personId?: string): Promise<QuizSession> => {
    const sessionToken = crypto.randomUUID();
    
    const sessionData: any = {
      quiz_id: quizId,
      session_token: sessionToken,
      current_step: 'step_1',
      started_at: new Date().toISOString(),
      metadata: {}
    };
    
    if (personId) {
      sessionData.person_id = personId;
    }

    const { data, error } = await supabase
      .from('quiz_sessions')
      .insert(sessionData)
      .select()
      .single();

    if (error) throw error;
    return {
      id: data.id,
      quiz_id: data.quiz_id,
      person_id: data.person_id,
      status: (data.status as any) || 'in_progress',
      current_step: data.current_step || 0,
      started_at: data.started_at,
      completed_at: data.completed_at,
      metadata: (data.metadata as any) || {}
    };
  },

  // Get session by ID
  getSession: async (sessionId: string): Promise<QuizSession | null> => {
    const { data, error } = await supabase
      .from('quiz_sessions')
      .select('*')
      .eq('id', sessionId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw error;
    }
    
    return {
      id: data.id,
      quiz_id: data.quiz_id,
      person_id: data.person_id,
      status: (data.status as any) || 'in_progress',
      current_step: data.current_step || 0,
      started_at: data.started_at,
      completed_at: data.completed_at,
      metadata: (data.metadata as any) || {}
    };
  },

  // Update session
  updateSession: async (sessionId: string, updates: Partial<QuizSession>): Promise<QuizSession> => {
    const updateData: any = {};
    if (updates.current_step !== undefined) updateData.current_step = updates.current_step;
    if (updates.status !== undefined) updateData.status = updates.status;
    if (updates.completed_at !== undefined) updateData.completed_at = updates.completed_at;
    if (updates.person_id !== undefined) updateData.person_id = updates.person_id;
    if (updates.metadata !== undefined) updateData.metadata = updates.metadata;

    const { data, error } = await supabase
      .from('quiz_sessions')
      .update(updateData)
      .eq('id', sessionId)
      .select()
      .single();

    if (error) throw error;
    return {
      id: data.id,
      quiz_id: data.quiz_id,
      person_id: data.person_id,
      status: (data.status as any) || 'in_progress',
      current_step: data.current_step || 0,
      started_at: data.started_at,
      completed_at: data.completed_at,
      metadata: (data.metadata as any) || {}
    };
  },

  // Complete session
  completeSession: async (sessionId: string): Promise<QuizSession> => {
    const { data, error } = await supabase
      .from('quiz_sessions')
      .update({
        status: 'completed',
        completed_at: new Date().toISOString()
      })
      .eq('id', sessionId)
      .select()
      .single();

    if (error) throw error;
    return {
      id: data.id,
      quiz_id: data.quiz_id,
      person_id: data.person_id,
      status: (data.status as any) || 'completed',
      current_step: data.current_step || 0,
      started_at: data.started_at,
      completed_at: data.completed_at,
      metadata: (data.metadata as any) || {}
    };
  },

  // Save quiz answer (updated to match new schema)
  saveAnswer: async (sessionId: string, stepId: string, question: string, answer: string): Promise<QuizAnswer> => {
    const { data, error } = await supabase
      .from('quiz_answers')
      .insert({
        quiz_session_id: sessionId,
        question_id: stepId,
        answer_text: answer,
        // Additional compatibility fields for new schema
        session_id: sessionId,
        step_id: stepId,
        question: question,
        answer: answer
      })
      .select()
      .single();

    if (error) throw error;
    return {
      id: data.id,
      quiz_session_id: data.quiz_session_id || data.session_id,
      question_id: data.question_id || data.step_id,
      answer_text: data.answer_text || data.answer,
      created_at: data.created_at
    };
  },

  // Track quiz event (updated to match new schema)
  trackEvent: async (sessionId: string, eventType: string, eventData?: any): Promise<QuizEvent> => {
    const { data, error } = await supabase
      .from('quiz_events')
      .insert({
        quiz_session_id: sessionId,
        event_type: eventType as any,
        event_data: eventData || {},
        // Additional compatibility fields for new schema
        session_id: sessionId
      })
      .select()
      .single();

    if (error) throw error;
    return {
      id: data.id,
      quiz_session_id: data.quiz_session_id || data.session_id,
      event_type: data.event_type as any,
      event_data: (data.event_data as any) || {},
      created_at: data.created_at
    };
  },

  // Legacy compatibility methods
  createPerson: async (person: any) => {
    return quizApi.createOrGetPerson(person.email, person.name, person.phone);
  },

  createAnswer: async (answer: any) => {
    return quizApi.saveAnswer(answer.quiz_session_id, answer.question_id, answer.question_id, answer.answer_text);
  },

  createEvent: async (event: any) => {
    return quizApi.trackEvent(event.quiz_session_id, event.event_type, event.event_data);
  },

  getSessionEvents: async (sessionId: string) => {
    const { data, error } = await supabase
      .from('quiz_events')
      .select('*')
      .eq('quiz_session_id', sessionId)
      .order('created_at');

    if (error) throw error;
    return data || [];
  },

  // Create or get person by email
  createOrGetPerson: async (email: string, name?: string, phone?: string) => {
    // First try to find existing person
    const { data: existingPerson } = await supabase
      .from('persons')
      .select('*')
      .eq('email', email)
      .single();

    if (existingPerson) {
      // Update if new info provided
      if (name || phone) {
        const updates: any = {};
        if (name) updates.name = name;
        if (phone) updates.phone = phone;
        
        const { data, error } = await supabase
          .from('persons')
          .update(updates)
          .eq('id', existingPerson.id)
          .select()
          .single();
          
        if (error) throw error;
        return data;
      }
      return existingPerson;
    }

    // Create new person
    const { data, error } = await supabase
      .from('persons')
      .insert({
        email,
        name: name || '',
        phone
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Create lead from quiz session
  createLead: async (sessionId: string, personId: string, additionalData?: any) => {
    const { data, error } = await supabase
      .from('leads')
      .insert({
        quiz_session_id: sessionId,
        person_id: personId,
        additional_data: additionalData || {},
        funnel_id: null, // Will be updated later if needed
        ip_address: null,
        user_agent: null,
        data: additionalData || {},
        step_reached: 0,
        completed: true
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Get session answers
  getSessionAnswers: async (sessionId: string): Promise<QuizAnswer[]> => {
    const { data, error } = await supabase
      .from('quiz_answers')
      .select('*')
      .or(`quiz_session_id.eq.${sessionId},session_id.eq.${sessionId}`)
      .order('created_at');

    if (error) throw error;
    return (data || []).map(answer => ({
      id: answer.id,
      quiz_session_id: answer.quiz_session_id || answer.session_id,
      question_id: answer.question_id || answer.step_id,
      answer_text: answer.answer_text || answer.answer,
      created_at: answer.created_at
    }));
  },

  // Get quiz sessions
  getQuizSessions: async (quizId: string, limit = 50): Promise<QuizSession[]> => {
    const { data, error } = await supabase
      .from('quiz_sessions')
      .select('*')
      .eq('quiz_id', quizId)
      .order('started_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return (data || []).map(session => ({
      id: session.id,
      quiz_id: session.quiz_id,
      person_id: session.person_id,
      status: (session.status as any) || 'in_progress',
      current_step: session.current_step || 0,
      started_at: session.started_at,
      completed_at: session.completed_at,
      metadata: (session.metadata as any) || {}
    }));
  },

  // Get quiz analytics
  getQuizAnalytics: async (quizId: string) => {
    const { data: sessions, error } = await supabase
      .from('quiz_sessions')
      .select('*')
      .eq('quiz_id', quizId);

    if (error) throw error;

    const total = sessions?.length || 0;
    const completed = sessions?.filter(s => s.status === 'completed').length || 0;
    const abandoned = total - completed;
    const completionRate = total > 0 ? (completed / total) * 100 : 0;

    return {
      totalSessions: total,
      completedSessions: completed,
      abandonedSessions: abandoned,
      completionRate,
      sessions: sessions || []
    };
  }
};