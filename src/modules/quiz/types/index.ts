// Core types for the quiz module

export interface Person {
  id: string;
  email?: string;
  phone?: string;
  name?: string;
  created_at: string;
  updated_at: string;
}

// Updated Quiz type to match the new quizzes table
export interface Quiz {
  id: string;
  slug: string;
  title: string;
  description?: string;
  final_url?: string;
  webhook_url?: string;
  created_at: string;
  updated_at: string;
}

export interface QuizSettings {
  theme?: {
    primaryColor?: string;
    backgroundColor?: string;
    textColor?: string;
    fontFamily?: string;
  };
  branding?: {
    logo?: string;
    showBranding?: boolean;
  };
  redirectUrl?: string;
  webhookUrl?: string;
  autoAdvance?: boolean;
  showProgress?: boolean;
  collectEmail?: boolean;
  collectPhone?: boolean;
  collectName?: boolean;
}

export interface QuizSession {
  id: string;
  quiz_id: string;
  person_id?: string;
  session_token?: string;
  status: 'in_progress' | 'completed' | 'abandoned';
  current_step: number | string;
  started_at: string;
  completed_at?: string;
  metadata?: Record<string, any>;
}

export interface Lead {
  id: string;
  person_id: string;
  quiz_session_id: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  score?: number;
  created_at: string;
  updated_at: string;
}

export interface QuizAnswer {
  id: string;
  quiz_session_id: string;
  question_id: string;
  answer_text?: string;
  answer_option_id?: string;
  answer_data?: Record<string, any>;
  created_at: string;
}

export interface QuizEvent {
  id: string;
  quiz_session_id: string;
  event_type: 'page_view' | 'button_click' | 'form_submit' | 'quiz_start' | 'quiz_complete' | 'step_complete' | 'step_view' | 'answer' | 'submit_lead' | 'webhook_success' | 'webhook_failure';
  event_data?: Record<string, any>;
  created_at: string;
}

// Template types
export interface QuizTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  steps: QuizStep[];
  settings: QuizTemplateSettings;
}

export interface QuizStep {
  id: string;
  type: 'question' | 'form' | 'result' | 'content';
  title: string;
  subtitle?: string;
  content?: string;
  question?: QuizQuestion;
  formFields?: FormField[];
  logic?: StepLogic;
  settings?: StepSettings;
}

export interface QuizQuestion {
  id: string;
  text: string;
  type: 'single_choice' | 'multiple_choice' | 'text' | 'email' | 'phone' | 'number' | 'scale' | 'yes_no';
  required?: boolean;
  options?: QuestionOption[];
  validation?: QuestionValidation;
  scoring?: QuestionScoring;
}

export interface QuestionOption {
  id: string;
  text: string;
  value: string;
  score?: number;
  logic?: OptionLogic;
}

export interface QuestionValidation {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  min?: number;
  max?: number;
}

export interface QuestionScoring {
  points?: number;
  weight?: number;
  categories?: string[];
}

export interface FormField {
  id: string;
  name: string;
  type: 'text' | 'email' | 'phone' | 'number' | 'select' | 'checkbox' | 'radio';
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string; }[];
  validation?: QuestionValidation;
}

export interface StepLogic {
  conditions?: LogicCondition[];
  nextStepId?: string;
  actions?: LogicAction[];
}

export interface OptionLogic {
  nextStepId?: string;
  score?: number;
  actions?: LogicAction[];
}

export interface LogicCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than';
  value: string | number;
}

export interface LogicAction {
  type: 'redirect' | 'webhook' | 'tag' | 'score' | 'email';
  data: Record<string, any>;
}

export interface StepSettings {
  backgroundColor?: string;
  textColor?: string;
  buttonColor?: string;
  animation?: string;
  layout?: 'default' | 'centered' | 'split';
}

export interface QuizTemplateSettings {
  defaultTheme?: QuizSettings['theme'];
  allowCustomization?: boolean;
  categories?: string[];
  tags?: string[];
  showProgress?: boolean;
}

// Analytics types
export interface QuizAnalytics {
  quiz_id: string;
  total_sessions: number;
  completed_sessions: number;
  abandoned_sessions: number;
  completion_rate: number;
  average_time: number;
  step_analytics: StepAnalytics[];
  conversion_funnel: ConversionStep[];
}

export interface StepAnalytics {
  step_id: string;
  step_name: string;
  views: number;
  completions: number;
  abandonment_rate: number;
  average_time: number;
}

export interface ConversionStep {
  step_id: string;
  step_name: string;
  visitors: number;
  conversion_rate: number;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}