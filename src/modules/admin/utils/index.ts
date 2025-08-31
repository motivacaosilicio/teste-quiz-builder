import { AdminComponentInstance, PropertyDefinition } from '../types';

export const getDefaultProperties = (componentType: string): Record<string, any> => {
  const defaults: Record<string, Record<string, any>> = {
    text: {
      content: 'Texto exemplo',
      fontSize: '16px',
      color: '#000000',
      textAlign: 'left'
    },
    button: {
      text: 'Clique aqui',
      action: 'next',
      variant: 'primary',
      size: 'medium'
    },
    input: {
      type: 'text',
      placeholder: 'Digite aqui...',
      required: false,
      label: 'Campo'
    },
    options: {
      title: 'Escolha uma opção',
      options: [
        { text: 'Opção 1', value: '1' },
        { text: 'Opção 2', value: '2' }
      ],
      multiple: false,
      style: 'default'
    },
    image: {
      src: '',
      alt: 'Imagem',
      width: 'auto',
      height: 'auto'
    }
  };

  return defaults[componentType] || {};
};

export const getPropertyDefinitions = (componentType: string): PropertyDefinition[] => {
  const definitions: Record<string, PropertyDefinition[]> = {
    text: [
      { key: 'content', label: 'Conteúdo', type: 'textarea', default: 'Texto exemplo' },
      { key: 'fontSize', label: 'Tamanho da fonte', type: 'string', default: '16px' },
      { key: 'color', label: 'Cor', type: 'color', default: '#000000' },
      { 
        key: 'textAlign', 
        label: 'Alinhamento', 
        type: 'select', 
        options: [
          { label: 'Esquerda', value: 'left' },
          { label: 'Centro', value: 'center' },
          { label: 'Direita', value: 'right' }
        ],
        default: 'left'
      }
    ],
    button: [
      { key: 'text', label: 'Texto do botão', type: 'string', default: 'Clique aqui' },
      { 
        key: 'action', 
        label: 'Ação', 
        type: 'select', 
        options: [
          { label: 'Próxima etapa', value: 'next' },
          { label: 'Enviar formulário', value: 'submit' },
          { label: 'Abrir URL', value: 'url' }
        ],
        default: 'next'
      },
      { 
        key: 'variant', 
        label: 'Variante', 
        type: 'select', 
        options: [
          { label: 'Primário', value: 'primary' },
          { label: 'Secundário', value: 'secondary' },
          { label: 'Outline', value: 'outline' }
        ],
        default: 'primary'
      }
    ],
    options: [
      { key: 'title', label: 'Título', type: 'string', default: 'Escolha uma opção' },
      { key: 'multiple', label: 'Múltipla escolha', type: 'boolean', default: false },
      { 
        key: 'style', 
        label: 'Estilo', 
        type: 'select', 
        options: [
          { label: 'Simples', value: 'default' },
          { label: 'Destacar', value: 'featured' },
          { label: 'Relevo', value: 'bubble' },
          { label: 'Contraste', value: 'contrast' }
        ],
        default: 'default'
      }
    ]
  };

  return definitions[componentType] || [];
};

export const validateComponent = (component: AdminComponentInstance): string[] => {
  const errors: string[] = [];

  if (!component.name.trim()) {
    errors.push('Nome do componente é obrigatório');
  }

  if (!component.type) {
    errors.push('Tipo do componente é obrigatório');
  }

  // Validações específicas por tipo
  switch (component.type) {
    case 'text':
      if (!component.properties.content?.trim()) {
        errors.push('Conteúdo do texto é obrigatório');
      }
      break;
    case 'button':
      if (!component.properties.text?.trim()) {
        errors.push('Texto do botão é obrigatório');
      }
      break;
    case 'options':
      if (!component.properties.options || component.properties.options.length === 0) {
        errors.push('Pelo menos uma opção é obrigatória');
      }
      break;
  }

  return errors;
};