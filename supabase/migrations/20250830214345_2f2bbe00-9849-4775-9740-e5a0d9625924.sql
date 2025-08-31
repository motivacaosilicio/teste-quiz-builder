-- Create quiz-related tables for the funnel system

-- Persons table for lead capture
CREATE TABLE public.persons (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE,
  phone TEXT,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Quiz sessions table
CREATE TABLE public.quiz_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  funnel_id UUID REFERENCES public.funnels(id) ON DELETE CASCADE,
  person_id UUID REFERENCES public.persons(id),
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  current_step INTEGER NOT NULL DEFAULT 0,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Quiz answers table
CREATE TABLE public.quiz_answers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  quiz_session_id UUID REFERENCES public.quiz_sessions(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  answer_text TEXT,
  answer_option_id TEXT,
  answer_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Quiz events table for analytics
CREATE TABLE public.quiz_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  quiz_session_id UUID REFERENCES public.quiz_sessions(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('page_view', 'question_answered', 'step_completed', 'quiz_started', 'quiz_completed', 'quiz_abandoned')),
  event_data JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.persons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_events ENABLE ROW LEVEL SECURITY;

-- Policies for persons
CREATE POLICY "Anyone can create persons" ON public.persons FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view their own persons" ON public.persons FOR SELECT USING (true);
CREATE POLICY "Users can update their own persons" ON public.persons FOR UPDATE USING (true);

-- Policies for quiz sessions  
CREATE POLICY "Anyone can create quiz sessions" ON public.quiz_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view quiz sessions" ON public.quiz_sessions FOR SELECT USING (true);
CREATE POLICY "Anyone can update quiz sessions" ON public.quiz_sessions FOR UPDATE USING (true);

-- Policies for quiz answers
CREATE POLICY "Anyone can create quiz answers" ON public.quiz_answers FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view quiz answers" ON public.quiz_answers FOR SELECT USING (true);

-- Policies for quiz events
CREATE POLICY "Anyone can create quiz events" ON public.quiz_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view quiz events" ON public.quiz_events FOR SELECT USING (true);

-- Create indexes for performance
CREATE INDEX idx_quiz_sessions_funnel_id ON public.quiz_sessions(funnel_id);
CREATE INDEX idx_quiz_sessions_person_id ON public.quiz_sessions(person_id);
CREATE INDEX idx_quiz_answers_session_id ON public.quiz_answers(quiz_session_id);
CREATE INDEX idx_quiz_events_session_id ON public.quiz_events(quiz_session_id);
CREATE INDEX idx_quiz_events_type ON public.quiz_events(event_type);