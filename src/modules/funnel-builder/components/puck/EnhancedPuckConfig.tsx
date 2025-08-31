import React from 'react';
import { Config } from '@measured/puck';
import { getDefaultProperties } from '../../utils/componentDefaults';
import ComponentRenderer from '@/components/forms/AllComponents';

// Configuração completa dos componentes para o Puck Editor
export const enhancedPuckConfig: Config = {
  components: {
    // === COMPONENTES DE FORMULÁRIO ===
    campo: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        placeholder: { type: 'text', label: 'Placeholder' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        },
        maxLength: { type: 'number', label: 'Tamanho máximo' }
      },
      defaultProps: getDefaultProperties('campo'),
      render: ({ label, placeholder, required, maxLength }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'campo',
            name: 'Campo',
            properties: { label, placeholder, required, maxLength }
          }}
          isPreview={false}
        />
      )
    },
    
    email: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        placeholder: { type: 'text', label: 'Placeholder' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('email'),
      render: ({ label, placeholder, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'email',
            name: 'Email',
            properties: { label, placeholder, required }
          }}
          isPreview={false}
        />
      )
    },
    
    telefone: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        placeholder: { type: 'text', label: 'Placeholder' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('telefone'),
      render: ({ label, placeholder, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'telefone',
            name: 'Telefone',
            properties: { label, placeholder, required }
          }}
          isPreview={false}
        />
      )
    },
    
    botao: {
      fields: {
        text: { type: 'text', label: 'Texto do botão' },
        variant: { 
          type: 'select', 
          label: 'Variante',
          options: [
            { label: 'Padrão', value: 'default' },
            { label: 'Primário', value: 'primary' },
            { label: 'Secundário', value: 'secondary' },
            { label: 'Destrutivo', value: 'destructive' }
          ]
        },
        size: {
          type: 'select',
          label: 'Tamanho',
          options: [
            { label: 'Pequeno', value: 'sm' },
            { label: 'Padrão', value: 'default' },
            { label: 'Grande', value: 'lg' }
          ]
        }
      },
      defaultProps: getDefaultProperties('botao'),
      render: ({ text, variant, size }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'botao',
            name: 'Botão',
            properties: { text, variant, size }
          }}
          isPreview={false}
        />
      )
    },
    
    numero: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        min: { type: 'number', label: 'Valor mínimo' },
        max: { type: 'number', label: 'Valor máximo' },
        step: { type: 'number', label: 'Incremento' },
        placeholder: { type: 'text', label: 'Placeholder' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('numero'),
      render: ({ label, min, max, step, placeholder, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'numero',
            name: 'Número',
            properties: { label, min, max, step, placeholder, required }
          }}
          isPreview={false}
        />
      )
    },
    
    textarea: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        placeholder: { type: 'text', label: 'Placeholder' },
        rows: { type: 'number', label: 'Número de linhas' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('textarea'),
      render: ({ label, placeholder, rows, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'textarea',
            name: 'Textarea',
            properties: { label, placeholder, rows, required }
          }}
          isPreview={false}
        />
      )
    },
    
    data: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        format: { type: 'text', label: 'Formato da data' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('data'),
      render: ({ label, format, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'data',
            name: 'Data',
            properties: { label, format, required }
          }}
          isPreview={false}
        />
      )
    },
    
    altura: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        unit: { 
          type: 'select', 
          label: 'Unidade',
          options: [
            { label: 'Centímetros', value: 'cm' },
            { label: 'Polegadas', value: 'pol' }
          ]
        },
        min: { type: 'number', label: 'Valor mínimo' },
        max: { type: 'number', label: 'Valor máximo' },
        defaultValue: { type: 'number', label: 'Valor padrão' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('altura'),
      render: ({ label, unit, min, max, defaultValue, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'altura',
            name: 'Altura',
            properties: { label, unit, min, max, defaultValue, required }
          }}
          isPreview={false}
        />
      )
    },
    
    peso: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        unit: { 
          type: 'select', 
          label: 'Unidade',
          options: [
            { label: 'Quilogramas', value: 'kg' },
            { label: 'Libras', value: 'lbs' }
          ]
        },
        min: { type: 'number', label: 'Valor mínimo' },
        max: { type: 'number', label: 'Valor máximo' },
        defaultValue: { type: 'number', label: 'Valor padrão' },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('peso'),
      render: ({ label, unit, min, max, defaultValue, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'peso',
            name: 'Peso',
            properties: { label, unit, min, max, defaultValue, required }
          }}
          isPreview={false}
        />
      )
    },
    
    // === COMPONENTES DE OPÇÕES ===
    opcoes: {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        options: { 
          type: 'array', 
          label: 'Opções',
          arrayFields: { 
            option: { type: 'text', label: 'Opção' } 
          } 
        }
      },
      defaultProps: getDefaultProperties('opcoes'),
      render: ({ label, options }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'opcoes',
            name: 'Opções',
            properties: { label, options: options?.map((o: any) => o.option) || [] }
          }}
          isPreview={false}
        />
      )
    },
    
    'multipla-escolha': {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        options: { 
          type: 'array', 
          label: 'Opções',
          arrayFields: { 
            option: { type: 'text', label: 'Opção' } 
          } 
        },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('multipla-escolha'),
      render: ({ label, options, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'multipla-escolha',
            name: 'Múltipla Escolha',
            properties: { label, options: options?.map((o: any) => o.option) || [], required }
          }}
          isPreview={false}
        />
      )
    },
    
    'escolha-unica': {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        options: { 
          type: 'array', 
          label: 'Opções',
          arrayFields: { 
            option: { type: 'text', label: 'Opção' } 
          } 
        },
        required: { 
          type: 'radio', 
          label: 'Obrigatório',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('escolha-unica'),
      render: ({ label, options, required }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'escolha-unica',
            name: 'Escolha Única',
            properties: { label, options: options?.map((o: any) => o.option) || [], required }
          }}
          isPreview={false}
        />
      )
    },
    
    'sim-nao': {
      fields: {
        label: { type: 'text', label: 'Pergunta' },
        yesText: { type: 'text', label: 'Texto do Sim' },
        noText: { type: 'text', label: 'Texto do Não' }
      },
      defaultProps: getDefaultProperties('sim-nao'),
      render: ({ label, yesText, noText }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'sim-nao',
            name: 'Sim/Não',
            properties: { label, yesText, noText }
          }}
          isPreview={false}
        />
      )
    },
    
    'video-resposta': {
      fields: {
        label: { type: 'text', label: 'Rótulo' },
        maxDuration: { type: 'number', label: 'Duração máxima (segundos)' }
      },
      defaultProps: getDefaultProperties('video-resposta'),
      render: ({ label, maxDuration }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'video-resposta',
            name: 'Vídeo Resposta',
            properties: { label, maxDuration }
          }}
          isPreview={false}
        />
      )
    },
    
    // === COMPONENTES DE MÍDIA ===
    texto: {
      fields: {
        title: { type: 'text', label: 'Título' },
        content: { type: 'textarea', label: 'Conteúdo' },
        fontSize: { type: 'number', label: 'Tamanho da fonte' },
        fontWeight: { 
          type: 'select', 
          label: 'Peso da fonte',
          options: [
            { label: 'Normal', value: 'normal' },
            { label: 'Negrito', value: 'bold' },
            { label: 'Mais Negrito', value: 'bolder' }
          ]
        },
        textAlign: {
          type: 'select',
          label: 'Alinhamento',
          options: [
            { label: 'Esquerda', value: 'left' },
            { label: 'Centro', value: 'center' },
            { label: 'Direita', value: 'right' }
          ]
        }
      },
      defaultProps: getDefaultProperties('texto'),
      render: ({ title, content, fontSize, fontWeight, textAlign }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'texto',
            name: 'Texto',
            properties: { title, content, fontSize, fontWeight, textAlign }
          }}
          isPreview={false}
        />
      )
    },
    
    imagem: {
      fields: {
        src: { type: 'text', label: 'URL da imagem' },
        alt: { type: 'text', label: 'Texto alternativo' },
        width: { type: 'text', label: 'Largura' },
        height: { type: 'text', label: 'Altura' }
      },
      defaultProps: getDefaultProperties('imagem'),
      render: ({ src, alt, width, height }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'imagem',
            name: 'Imagem',
            properties: { src, alt, width, height }
          }}
          isPreview={false}
        />
      )
    },
    
    video: {
      fields: {
        src: { type: 'text', label: 'URL do vídeo' },
        controls: { 
          type: 'radio', 
          label: 'Mostrar controles',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        },
        autoplay: { 
          type: 'radio', 
          label: 'Reprodução automática',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        },
        loop: { 
          type: 'radio', 
          label: 'Repetir',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        },
        width: { type: 'text', label: 'Largura' },
        height: { type: 'text', label: 'Altura' }
      },
      defaultProps: getDefaultProperties('video'),
      render: ({ src, controls, autoplay, loop, width, height }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'video',
            name: 'Vídeo',
            properties: { src, controls, autoplay, loop, width, height }
          }}
          isPreview={false}
        />
      )
    },
    
    audio: {
      fields: {
        src: { type: 'text', label: 'URL do áudio' },
        controls: { 
          type: 'radio', 
          label: 'Mostrar controles',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        },
        autoplay: { 
          type: 'radio', 
          label: 'Reprodução automática',
          options: [
            { label: 'Sim', value: true }, 
            { label: 'Não', value: false }
          ] 
        }
      },
      defaultProps: getDefaultProperties('audio'),
      render: ({ src, controls, autoplay }) => (
        <ComponentRenderer 
          component={{
            id: 'temp',
            type: 'audio',
            name: 'Áudio',
            properties: { src, controls, autoplay }
          }}
          isPreview={false}
        />
      )
    }
  },
  
  categories: {
    formulario: {
      title: 'Formulário',
      components: ['campo', 'email', 'telefone', 'botao', 'numero', 'textarea', 'data', 'altura', 'peso']
    },
    opcoes: {
      title: 'Opções',
      components: ['opcoes', 'multipla-escolha', 'escolha-unica', 'sim-nao', 'video-resposta']
    },
    midia: {
      title: 'Mídia e Conteúdo',
      components: ['texto', 'imagem', 'video', 'audio']
    }
  }
};

