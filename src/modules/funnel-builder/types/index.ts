// Core types for the funnel builder module

export interface ComponentInstance {
  id: string;
  type: ComponentType;
  name: string;
  properties: Record<string, any>;
  position: {
    x?: number;
    y?: number;
  };
  style?: Record<string, any>;
}

export interface FunnelStep {
  id: string;
  name: string;
  type: StepType;
  components: ComponentInstance[];
  settings: StepSettings;
}

export interface FunnelTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  preview?: string;
  steps: FunnelStep[];
  settings: FunnelSettings;
  published?: boolean;
}

export interface StepSettings {
  backgroundColor?: string;
  backgroundImage?: string;
  padding?: string;
  maxWidth?: string;
  alignment?: 'left' | 'center' | 'right';
}

export interface FunnelSettings {
  domain?: string;
  analytics?: boolean;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  social?: {
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
  };
}

export type ComponentType = 
  // Basic components
  | 'text' | 'texto' | 'heading'
  | 'button' | 'botao'
  | 'image' | 'imagem'
  | 'video'
  | 'audio'
  | 'spacer' | 'espaco'
  | 'divider'
  
  // Form components
  | 'form'
  | 'input' | 'campo' | 'campo-texto'
  | 'email-input' | 'email'
  | 'phone-input' | 'telefone' | 'phone'
  | 'textarea'
  | 'select'
  | 'checkbox' | 'multipla-escolha'
  | 'radio' | 'escolha-unica'
  | 'file-upload'
  | 'height-weight' | 'altura' | 'peso' | 'height' | 'weight'
  | 'date' | 'data'
  | 'number' | 'numero'
  
  // Gamification components
  | 'options' | 'opcoes'
  | 'progress-bar'
  | 'reward' | 'recompensa'
  | 'animated-icons' | 'icones-animados'
  | 'online-users' | 'pessoas-online'
  | 'badges' | 'medalhas'
  | 'score' | 'pontuacao'
  | 'benefit-cards' | 'cartoes-beneficios'
  | 'level' | 'nivel'
  
  // Interactive components
  | 'yes-no' | 'sim-nao'
  | 'video-response' | 'video-resposta'
  | 'quiz-question'
  | 'countdown' | 'timer'
  | 'loading'
  
  // Content components
  | 'alert' | 'alerta'
  | 'notification' | 'notificacao'
  | 'arguments' | 'argumentos'
  | 'testimonial' | 'depoimentos'
  | 'faq'
  | 'pricing' | 'preco'
  | 'before-after' | 'antes-depois'
  | 'carousel' | 'carrossel'
  | 'metrics' | 'metricas'
  | 'chart' | 'graficos'
  | 'script'
  
  // Layout
  | 'card'
  | 'container';

export type StepType = 
  | 'landing'
  | 'quiz'
  | 'form'
  | 'result'
  | 'thank-you'
  | 'redirect'
  | 'content';

export interface ComponentCategory {
  id: string;
  name: string;
  icon: string;
  components: Component[];
}

export interface Component {
  id: ComponentType;
  name: string;
  icon: string;
  category: string;
  defaultProperties: Record<string, any>;
}

export interface BuilderState {
  currentStep: string;
  selectedComponent: ComponentInstance | null;
  steps: FunnelStep[];
  funnel: FunnelTemplate | null;
  isDirty: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface PropertyPanelTab {
  id: 'properties' | 'appearance' | 'display';
  label: string;
  active: boolean;
}

// Events and handlers
export interface ComponentEvent {
  type: 'add' | 'update' | 'delete' | 'duplicate' | 'reorder';
  componentId: string;
  data?: any;
}

export interface StepEvent {
  type: 'add' | 'update' | 'delete' | 'reorder';
  stepId: string;
  data?: any;
}

// API related types
export interface SaveFunnelRequest {
  funnel: FunnelTemplate;
  isDraft?: boolean;
}

export interface SaveFunnelResponse {
  success: boolean;
  funnelId: string;
  message?: string;
}

export interface PublishFunnelRequest {
  funnelId: string;
  domain?: string;
}

export interface PublishFunnelResponse {
  success: boolean;
  url: string;
  message?: string;
}