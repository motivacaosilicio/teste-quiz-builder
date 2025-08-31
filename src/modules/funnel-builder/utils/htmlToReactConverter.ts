/**
 * Utility to convert HTML components from InLead repository to React components
 */

import { ComponentType } from '../types';

export interface HTMLComponentData {
  html: string;
  properties: Record<string, any>;
  defaultValues: Record<string, any>;
}

export interface ConvertedComponent {
  type: ComponentType;
  jsx: string;
  properties: Record<string, any>;
  styles: Record<string, any>;
}

/**
 * Extract component properties from HTML structure
 */
export function extractComponentProperties(html: string, type: ComponentType): Record<string, any> {
  const properties: Record<string, any> = {};
  
  // Common property extraction patterns
  if (type === 'text' || type === 'texto') {
    const textMatch = html.match(/<h[1-6][^>]*>([^<]+)<\/h[1-6]>/);
    const paragraphMatch = html.match(/<p[^>]*>([^<]+)<\/p>/);
    
    properties.title = textMatch ? textMatch[1] : 'Título';
    properties.content = paragraphMatch ? paragraphMatch[1] : 'Conteúdo do texto';
    properties.tag = textMatch ? 'h1' : 'p';
  }
  
  if (type === 'button' || type === 'botao') {
    const buttonMatch = html.match(/<button[^>]*>([^<]+)<\/button>/);
    properties.text = buttonMatch ? buttonMatch[1] : 'Botão';
    properties.variant = 'default';
    properties.size = 'default';
  }
  
  if (type === 'input' || type === 'campo') {
    const labelMatch = html.match(/<label[^>]*>([^<]+)<\/label>/);
    const placeholderMatch = html.match(/placeholder="([^"]+)"/);
    const typeMatch = html.match(/type="([^"]+)"/);
    
    properties.label = labelMatch ? labelMatch[1] : 'Campo';
    properties.placeholder = placeholderMatch ? placeholderMatch[1] : 'Digite aqui...';
    properties.type = typeMatch ? typeMatch[1] : 'text';
    properties.required = html.includes('required');
  }
  
  if (type === 'altura' || type === 'height') {
    properties.title = 'Qual é a sua altura?';
    properties.unit = 'cm';
    properties.minValue = 120;
    properties.maxValue = 220;
    properties.defaultValue = 170;
  }
  
  if (type === 'peso' || type === 'weight') {
    properties.title = 'Qual é o seu peso?';
    properties.unit = 'kg';
    properties.minValue = 40;
    properties.maxValue = 200;
    properties.defaultValue = 70;
  }
  
  return properties;
}

/**
 * Extract inline styles from HTML and convert to React style object
 */
export function extractStyles(html: string): Record<string, any> {
  const styles: Record<string, any> = {};
  
  // Extract style attribute
  const styleMatch = html.match(/style="([^"]+)"/);
  if (styleMatch) {
    const styleString = styleMatch[1];
    const styleRules = styleString.split(';');
    
    styleRules.forEach(rule => {
      const [property, value] = rule.split(':').map(s => s.trim());
      if (property && value) {
        // Convert CSS property to camelCase
        const camelCaseProperty = property.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        styles[camelCaseProperty] = value;
      }
    });
  }
  
  // Extract class-based styles (Tailwind)
  const classMatch = html.match(/class="([^"]+)"/);
  if (classMatch) {
    const classes = classMatch[1];
    
    // Map common Tailwind classes to semantic styles
    if (classes.includes('text-center')) styles.textAlign = 'center';
    if (classes.includes('text-left')) styles.textAlign = 'left';
    if (classes.includes('text-right')) styles.textAlign = 'right';
    
    if (classes.includes('rounded')) styles.borderRadius = '0.375rem';
    if (classes.includes('rounded-lg')) styles.borderRadius = '0.5rem';
    if (classes.includes('rounded-xl')) styles.borderRadius = '0.75rem';
    
    if (classes.includes('p-2')) styles.padding = '0.5rem';
    if (classes.includes('p-4')) styles.padding = '1rem';
    if (classes.includes('p-6')) styles.padding = '1.5rem';
    
    if (classes.includes('bg-blue-600')) styles.backgroundColor = 'hsl(var(--primary))';
    if (classes.includes('bg-gray-100')) styles.backgroundColor = 'hsl(var(--muted))';
    if (classes.includes('text-white')) styles.color = 'hsl(var(--primary-foreground))';
  }
  
  return styles;
}

/**
 * Convert HTML component to React JSX
 */
export function convertHTMLToReactComponent(
  html: string, 
  type: ComponentType,
  componentId: string
): ConvertedComponent {
  const properties = extractComponentProperties(html, type);
  const styles = extractStyles(html);
  
  let jsx = '';
  
  switch (type) {
    case 'text':
    case 'texto':
      jsx = `
        <div className="component-text" style={componentStyle}>
          {properties.tag === 'h1' && <h1 className="text-xl font-bold">{properties.title}</h1>}
          {properties.tag === 'h2' && <h2 className="text-lg font-semibold">{properties.title}</h2>}
          {properties.tag === 'h3' && <h3 className="text-base font-medium">{properties.title}</h3>}
          {properties.tag === 'p' && <p className="text-sm">{properties.content}</p>}
        </div>
      `;
      break;
      
    case 'button':
    case 'botao':
      jsx = `
        <Button 
          variant={properties.variant || 'default'}
          size={properties.size || 'default'}
          style={componentStyle}
          onClick={() => onValueChange?.(componentId, 'clicked')}
        >
          {properties.text || 'Botão'}
        </Button>
      `;
      break;
      
    case 'input':
    case 'campo':
      jsx = `
        <div className="space-y-2" style={componentStyle}>
          {properties.label && (
            <Label htmlFor={componentId}>{properties.label}</Label>
          )}
          <Input
            id={componentId}
            type={properties.type || 'text'}
            placeholder={properties.placeholder}
            required={properties.required}
            onChange={(e) => onValueChange?.(componentId, e.target.value)}
          />
        </div>
      `;
      break;
      
    case 'altura':
    case 'height':
      jsx = `<FunctionalHeightComponent component={{id: componentId, properties}} onValueChange={onValueChange} />`;
      break;
      
    case 'peso':
    case 'weight':
      jsx = `<FunctionalWeightComponent component={{id: componentId, properties}} onValueChange={onValueChange} />`;
      break;
      
    default:
      jsx = `
        <div className="p-4 border border-dashed border-gray-300 rounded" style={componentStyle}>
          <p className="text-gray-500">Componente: {type}</p>
        </div>
      `;
  }
  
  return {
    type,
    jsx,
    properties,
    styles
  };
}

/**
 * Registry of HTML components from InLead repository
 */
export class ComponentRegistry {
  private static components = new Map<ComponentType, HTMLComponentData>();
  
  static register(type: ComponentType, data: HTMLComponentData) {
    this.components.set(type, data);
  }
  
  static get(type: ComponentType): HTMLComponentData | undefined {
    return this.components.get(type);
  }
  
  static getAll(): Map<ComponentType, HTMLComponentData> {
    return this.components;
  }
  
  static convert(type: ComponentType, componentId: string): ConvertedComponent | null {
    const data = this.get(type);
    if (!data) return null;
    
    return convertHTMLToReactComponent(data.html, type, componentId);
  }
}

/**
 * Register default components from InLead repository
 */
export function registerInLeadComponents() {
  // Text component
  ComponentRegistry.register('text', {
    html: `<div class="content text break-words py-2"><h1 class="ql-align-center">Texto informativo</h1><p class="ql-align-center">Este componente serve para fornecer instruções claras ao usuário.</p></div>`,
    properties: {
      title: 'Texto informativo',
      content: 'Este componente serve para fornecer instruções claras ao usuário.',
      tag: 'h1',
      textAlign: 'center'
    },
    defaultValues: {
      title: 'Título',
      content: 'Conteúdo do texto',
      tag: 'h1'
    }
  });
  
  // Button component
  ComponentRegistry.register('button', {
    html: `<button type="button" class="bg-blue-600 text-white px-4 py-2 rounded">Continuar</button>`,
    properties: {
      text: 'Continuar',
      variant: 'default',
      size: 'default',
      action: 'next-step'
    },
    defaultValues: {
      text: 'Botão',
      variant: 'default',
      size: 'default'
    }
  });
  
  // Input field component
  ComponentRegistry.register('campo', {
    html: `<div class="group-field relative mb-[1px]"><label class="text-sm rounded-md" for="field">Nome</label><input required id="field" type="text" placeholder="Digite seu nome..." class="form-control-theme text-gray-600 appearance-none rounded-md border"></div>`,
    properties: {
      label: 'Nome',
      placeholder: 'Digite seu nome...',
      type: 'text',
      required: true
    },
    defaultValues: {
      label: 'Campo',
      placeholder: 'Digite aqui...',
      type: 'text',
      required: false
    }
  });
}