-- Synchronize with Gemini Funnels Supabase schema - Fixed version
-- Create missing quizzes table and update existing structures

-- Create UUID extension if not exists
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create quizzes table (missing in our schema)
CREATE TABLE IF NOT EXISTS public.quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    final_url TEXT,
    webhook_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add quiz_id reference to quiz_sessions if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'quiz_sessions' AND column_name = 'quiz_id') THEN
        ALTER TABLE public.quiz_sessions ADD COLUMN quiz_id UUID REFERENCES public.quizzes(id) ON DELETE CASCADE;
    END IF;
END $$;

-- Add session_token to quiz_sessions if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'quiz_sessions' AND column_name = 'session_token') THEN
        ALTER TABLE public.quiz_sessions ADD COLUMN session_token TEXT UNIQUE;
    END IF;
END $$;

-- Update quiz_answers table structure to match Gemini schema
DO $$ 
BEGIN
    -- Add session_id column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'quiz_answers' AND column_name = 'session_id') THEN
        ALTER TABLE public.quiz_answers ADD COLUMN session_id UUID REFERENCES public.quiz_sessions(id) ON DELETE CASCADE;
    END IF;
    
    -- Add step_id column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'quiz_answers' AND column_name = 'step_id') THEN
        ALTER TABLE public.quiz_answers ADD COLUMN step_id TEXT;
    END IF;
    
    -- Add question column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'quiz_answers' AND column_name = 'question') THEN
        ALTER TABLE public.quiz_answers ADD COLUMN question TEXT;
    END IF;
    
    -- Add answer column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'quiz_answers' AND column_name = 'answer') THEN
        ALTER TABLE public.quiz_answers ADD COLUMN answer TEXT;
    END IF;
END $$;

-- Update quiz_events table structure
DO $$ 
BEGIN
    -- Add session_id column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'quiz_events' AND column_name = 'session_id') THEN
        ALTER TABLE public.quiz_events ADD COLUMN session_id UUID REFERENCES public.quiz_sessions(id) ON DELETE CASCADE;
    END IF;
END $$;

-- Create quiz_event_type ENUM if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'quiz_event_type') THEN
        CREATE TYPE quiz_event_type AS ENUM (
            'page_view', 'button_click', 'form_submit', 'quiz_start', 'quiz_complete', 'step_complete',
            'step_view', 'answer', 'submit_lead', 'webhook_success', 'webhook_failure'
        );
    END IF;
END$$;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_quizzes_slug ON public.quizzes (slug);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_quiz_id ON public.quiz_sessions (quiz_id);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_session_token ON public.quiz_sessions (session_token);
CREATE INDEX IF NOT EXISTS idx_quiz_answers_session_id ON public.quiz_answers (session_id);
CREATE INDEX IF NOT EXISTS idx_quiz_answers_step_id ON public.quiz_answers (step_id);
CREATE INDEX IF NOT EXISTS idx_quiz_events_session_id ON public.quiz_events (session_id);

-- Enable RLS on quizzes table if not already enabled
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE c.relname = 'quizzes' AND n.nspname = 'public' AND c.relrowsecurity = true
    ) THEN
        ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
    END IF;
END $$;

-- Create RLS policies for quizzes table only if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'quizzes' AND policyname = 'Anyone can view quizzes'
    ) THEN
        CREATE POLICY "Anyone can view quizzes" ON public.quizzes FOR SELECT USING (true);
    END IF;
    
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'quizzes' AND policyname = 'Authenticated users can manage quizzes'
    ) THEN
        CREATE POLICY "Authenticated users can manage quizzes" ON public.quizzes FOR ALL USING (auth.role() = 'authenticated');
    END IF;
END $$;

-- Add triggers for updated_at if not exists
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.triggers 
        WHERE trigger_name = 'update_quizzes_updated_at'
    ) THEN
        CREATE TRIGGER update_quizzes_updated_at
            BEFORE UPDATE ON public.quizzes
            FOR EACH ROW
            EXECUTE FUNCTION public.update_updated_at_column();
    END IF;
END $$;

-- Add sample quizzes data
INSERT INTO public.quizzes (slug, title, description, final_url) VALUES
('health-assessment', 'Health Assessment Quiz', 'Discover your health status through our comprehensive assessment', '/health-results'),
('aprendizagem-ia-criancas', 'Aprendizagem com IA para Crianças', 'Descubra como a IA pode melhorar o aprendizado infantil', '/ia-criancas-results'),
('transformacao-digital-negocios', 'Transformação Digital para Negócios', 'Avalie o nível de maturidade digital do seu negócio', '/digital-transformation-results')
ON CONFLICT (slug) DO NOTHING;

-- Create utility functions for debugging
CREATE OR REPLACE FUNCTION public.available_tables()
RETURNS TABLE (table_name text, table_schema text)
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT
    tables.table_name::text,
    tables.table_schema::text
  FROM
    information_schema.tables tables
  WHERE
    tables.table_schema = 'public'
  ORDER BY
    tables.table_name;
END;
$$ LANGUAGE plpgsql;

-- Grant permissions for utility functions
GRANT EXECUTE ON FUNCTION public.available_tables() TO anon, authenticated, service_role;