export interface AdminComponentInstance {
  id: string;
  type: ComponentType;
  name: string;
  category: ComponentCategory;
  properties: Record<string, any>;
  style?: Record<string, any>;
  validation?: ValidationRule[];
  template?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ComponentTemplate {
  id: string;
  name: string;
  description: string;
  category: ComponentCategory;
  defaultProperties: Record<string, any>;
  previewImage?: string;
  components: AdminComponentInstance[];
}

export interface ValidationRule {
  field: string;
  type: 'required' | 'email' | 'phone' | 'min' | 'max' | 'pattern';
  value?: any;
  message: string;
}

export type ComponentType = 
  | 'text'
  | 'heading' 
  | 'button'
  | 'input'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'image'
  | 'video'
  | 'audio'
  | 'options'
  | 'weight'
  | 'progress-bar'
  | 'spacer'
  | 'divider';

export type ComponentCategory = 
  | 'content'
  | 'form'
  | 'media'
  | 'gamification'
  | 'layout';

export interface AdminBuilderState {
  components: AdminComponentInstance[];
  templates: ComponentTemplate[];
  selectedComponent: AdminComponentInstance | null;
  activeTemplate: ComponentTemplate | null;
  isDirty: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface PropertyEditorConfig {
  component: AdminComponentInstance;
  availableProperties: PropertyDefinition[];
  onChange: (updates: Partial<AdminComponentInstance>) => void;
}

export interface PropertyDefinition {
  key: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'color' | 'select' | 'textarea';
  options?: { label: string; value: any }[];
  default?: any;
  validation?: ValidationRule[];
}