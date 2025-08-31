import { QuizTemplate } from '../types';
import { healthQuizTemplate } from './healthQuiz';

// Template registry
const templates = new Map<string, QuizTemplate>();

// Register default templates
export const registerTemplate = (template: QuizTemplate) => {
  templates.set(template.id, template);
};

export const getTemplate = (id: string): QuizTemplate | undefined => {
  return templates.get(id);
};

export const getAllTemplates = (): QuizTemplate[] => {
  return Array.from(templates.values());
};

export const getTemplatesByCategory = (category: string): QuizTemplate[] => {
  return Array.from(templates.values()).filter(template => 
    template.category === category || 
    template.settings.categories?.includes(category)
  );
};

// Initialize default templates
registerTemplate(healthQuizTemplate);

// Export templates for direct use
export { healthQuizTemplate };

// Template creation helpers
export const createSimpleQuizTemplate = (
  id: string,
  name: string,
  description: string,
  questions: Array<{ id: string; text: string; type: 'single_choice' | 'multiple_choice' | 'text'; options?: Array<{ id: string; text: string; value: string; }> }>
): QuizTemplate => {
  return {
    id,
    name,
    description,
    category: 'custom',
    settings: {
      allowCustomization: true,
      categories: ['custom'],
      tags: ['custom']
    },
    steps: [
      {
        id: 'welcome',
        type: 'content',
        title: name,
        subtitle: description,
        content: '<p>Bem-vindo ao nosso quiz! Responda às perguntas a seguir.</p>'
      },
      ...questions.map((q, index) => ({
        id: `question-${index + 1}`,
        type: 'question' as const,
        title: `Pergunta ${index + 1}`,
        question: {
          id: q.id,
          text: q.text,
          type: q.type,
          required: true,
          options: q.options
        }
      })),
      {
        id: 'results',
        type: 'content',
        title: 'Obrigado!',
        subtitle: 'Quiz completado com sucesso',
        content: '<p>Suas respostas foram registradas. Obrigado por participar!</p>'
      }
    ]
  };
};

export const createLeadCaptureQuizTemplate = (
  id: string,
  name: string,
  description: string,
  questions: Array<{ id: string; text: string; type: 'single_choice' | 'multiple_choice' | 'text'; options?: Array<{ id: string; text: string; value: string; }> }>,
  leadMagnet: { title: string; description: string; offerText: string; }
): QuizTemplate => {
  return {
    id,
    name,
    description,
    category: 'lead-generation',
    settings: {
      allowCustomization: true,
      categories: ['lead-generation'],
      tags: ['lead-capture', 'email']
    },
    steps: [
      {
        id: 'welcome',
        type: 'content',
        title: name,
        subtitle: description,
        content: `<p>${description}</p><p>Complete o quiz para receber: <strong>${leadMagnet.title}</strong></p>`
      },
      ...questions.map((q, index) => ({
        id: `question-${index + 1}`,
        type: 'question' as const,
        title: `Pergunta ${index + 1}`,
        question: {
          id: q.id,
          text: q.text,
          type: q.type,
          required: true,
          options: q.options
        }
      })),
      {
        id: 'lead-capture',
        type: 'form',
        title: leadMagnet.title,
        subtitle: leadMagnet.description,
        formFields: [
          {
            id: 'name',
            name: 'name',
            type: 'text',
            label: 'Seu nome',
            placeholder: 'Digite seu nome completo',
            required: true
          },
          {
            id: 'email',
            name: 'email',
            type: 'email',
            label: 'Seu melhor e-mail',
            placeholder: 'seuemail@exemplo.com',
            required: true
          }
        ]
      },
      {
        id: 'results',
        type: 'content',
        title: 'Parabéns!',
        subtitle: 'Quiz completado com sucesso',
        content: `
          <p>Obrigado por completar o quiz!</p>
          <p><strong>${leadMagnet.offerText}</strong></p>
          <p>Verifique seu e-mail nos próximos minutos para receber seu material gratuito.</p>
        `
      }
    ]
  };
};