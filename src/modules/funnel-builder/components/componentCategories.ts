
import { ComponentCategory } from '../types';

export const componentCategories: ComponentCategory[] = [
  {
    id: 'form',
    name: 'Formulário',
    icon: '📝',
    components: [
      { id: 'campo', name: 'Campo', icon: '📝', category: 'form', defaultProperties: { placeholder: 'Digite aqui...', required: false } },
      { id: 'email', name: 'Email', icon: '📧', category: 'form', defaultProperties: { placeholder: 'seu@email.com', required: true } },
      { id: 'telefone', name: 'Telefone', icon: '📞', category: 'form', defaultProperties: { placeholder: '(11) 99999-9999', required: false } },
      { id: 'botao', name: 'Botão', icon: '🔲', category: 'form', defaultProperties: { text: 'Clique aqui', variant: 'default' } },
      { id: 'numero', name: 'Número', icon: '🔢', category: 'form', defaultProperties: { min: 0, max: 100, step: 1 } },
      { id: 'textarea', name: 'Textarea', icon: '📄', category: 'form', defaultProperties: { placeholder: 'Digite sua mensagem...', rows: 4 } },
      { id: 'data', name: 'Data', icon: '📅', category: 'form', defaultProperties: { format: 'dd/mm/yyyy' } },
      { id: 'select', name: 'Seleção', icon: '📋', category: 'form', defaultProperties: { options: ['Opção 1', 'Opção 2'] } },
      { id: 'file-upload', name: 'Upload', icon: '📎', category: 'form', defaultProperties: { acceptedTypes: 'PDF, JPG, PNG' } },
    ]
  },
  {
    id: 'measurements',
    name: 'Medidas',
    icon: '📏',
    components: [
      { id: 'altura', name: 'Altura', icon: '📏', category: 'measurements', defaultProperties: { unit: 'cm', min: 50, max: 250 } },
      { id: 'peso', name: 'Peso', icon: '⚖️', category: 'measurements', defaultProperties: { unit: 'kg', min: 20, max: 300 } },
    ]
  },
  {
    id: 'interactive',
    name: 'Interativo',
    icon: '🎮',
    components: [
      { id: 'opcoes', name: 'Opções', icon: '☑️', category: 'interactive', defaultProperties: { options: ['Opção 1', 'Opção 2', 'Opção 3'] } },
      { id: 'multipla-escolha', name: 'Múltipla Escolha', icon: '☑️', category: 'interactive', defaultProperties: { options: ['Opção 1', 'Opção 2'] } },
      { id: 'escolha-unica', name: 'Escolha Única', icon: '🔘', category: 'interactive', defaultProperties: { options: ['Sim', 'Não', 'Talvez'] } },
      { id: 'sim-nao', name: 'Sim/Não', icon: '❓', category: 'interactive', defaultProperties: { yesText: 'Sim', noText: 'Não' } },
      { id: 'video-resposta', name: 'Vídeo Resposta', icon: '🎥', category: 'interactive', defaultProperties: { videoUrl: '', maxDuration: 60 } },
      { id: 'quiz-question', name: 'Pergunta Quiz', icon: '❓', category: 'interactive', defaultProperties: { question: 'Sua pergunta?', answers: ['A', 'B', 'C'] } },
    ]
  },
  {
    id: 'media',
    name: 'Mídia',
    icon: '🎬',
    components: [
      { id: 'texto', name: 'Texto', icon: '📝', category: 'media', defaultProperties: { content: 'Digite seu texto aqui', fontSize: 16 } },
      { id: 'heading', name: 'Título', icon: '📰', category: 'media', defaultProperties: { content: 'Título', level: 'h2', fontSize: 24 } },
      { id: 'imagem', name: 'Imagem', icon: '🖼️', category: 'media', defaultProperties: { src: '', alt: 'Descrição da imagem' } },
      { id: 'video', name: 'Vídeo', icon: '🎥', category: 'media', defaultProperties: { src: '', autoplay: false, controls: true } },
      { id: 'audio', name: 'Áudio', icon: '🎵', category: 'media', defaultProperties: { src: '', controls: true, autoplay: false } },
    ]
  },
  {
    id: 'gamification',
    name: 'Gamificação',
    icon: '🎮',
    components: [
      { id: 'recompensa', name: 'Recompensa', icon: '🎁', category: 'gamification', defaultProperties: { value: 0, currency: 'R$', title: 'Valor Acumulado' } },
      { id: 'icones-animados', name: 'Ícones Animados', icon: '✨', category: 'gamification', defaultProperties: { icons: [], bottomText: 'Método aprovado!' } },
      { id: 'pessoas-online', name: 'Pessoas Online', icon: '👥', category: 'gamification', defaultProperties: { count: 45, text: 'pessoas online agora' } },
      { id: 'progress-bar', name: 'Barra Progresso', icon: '📊', category: 'gamification', defaultProperties: { step: 1, totalSteps: 17, label: 'Progresso' } },
      { id: 'medalhas', name: 'Medalhas', icon: '🏆', category: 'gamification', defaultProperties: { badges: [] } },
      { id: 'pontuacao', name: 'Pontuação', icon: '🎯', category: 'gamification', defaultProperties: { score: 0, maxScore: 100 } },
      { id: 'cartoes-beneficios', name: 'Cartões Benefícios', icon: '💎', category: 'gamification', defaultProperties: { cards: [] } },
      { id: 'nivel', name: 'Nível', icon: '⭐', category: 'gamification', defaultProperties: { currentLevel: 1, maxLevel: 10 } },
    ]
  },
  {
    id: 'feedback',
    name: 'Feedback',
    icon: '💬',
    components: [
      { id: 'alerta', name: 'Alerta', icon: '⚠️', category: 'feedback', defaultProperties: { message: 'Mensagem de alerta', type: 'info' } },
      { id: 'notificacao', name: 'Notificação', icon: '🔔', category: 'feedback', defaultProperties: { message: 'Nova notificação', type: 'info' } },
      { id: 'timer', name: 'Timer', icon: '⏱️', category: 'feedback', defaultProperties: { duration: 300, format: 'mm:ss' } },
      { id: 'loading', name: 'Loading', icon: '⏳', category: 'feedback', defaultProperties: { message: 'Carregando...', type: 'spinner' } },
    ]
  },
  {
    id: 'content',
    name: 'Conteúdo',
    icon: '📋',
    components: [
      { id: 'argumentos', name: 'Argumentos', icon: '💡', category: 'content', defaultProperties: { title: 'Argumentos', points: ['Ponto 1', 'Ponto 2'] } },
      { id: 'depoimentos', name: 'Depoimentos', icon: '💬', category: 'content', defaultProperties: { testimonials: [{ name: 'Cliente', text: 'Excelente!', avatar: '' }] } },
      { id: 'faq', name: 'FAQ', icon: '❓', category: 'content', defaultProperties: { questions: [{ question: 'Pergunta?', answer: 'Resposta.' }] } },
      { id: 'preco', name: 'Preço', icon: '💰', category: 'content', defaultProperties: { price: 'R$ 99,90', currency: 'BRL', period: 'mensal' } },
      { id: 'antes-depois', name: 'Antes/Depois', icon: '🔄', category: 'content', defaultProperties: { beforeImage: '', afterImage: '', description: '' } },
      { id: 'carrossel', name: 'Carrossel', icon: '🎠', category: 'content', defaultProperties: { images: [], autoplay: true, interval: 3000 } },
      { id: 'metricas', name: 'Métricas', icon: '📈', category: 'content', defaultProperties: { metrics: [{ label: 'Clientes', value: '1000+' }] } },
      { id: 'graficos', name: 'Gráficos', icon: '📊', category: 'content', defaultProperties: { type: 'bar', data: [], title: 'Gráfico' } },
    ]
  },
  {
    id: 'layout',
    name: 'Layout',
    icon: '📐',
    components: [
      { id: 'espaco', name: 'Espaço', icon: '⬜', category: 'layout', defaultProperties: { height: 40, width: '100%' } },
      { id: 'divider', name: 'Divisor', icon: '➖', category: 'layout', defaultProperties: { color: '#e5e7eb', thickness: 1 } },
      { id: 'script', name: 'Script', icon: '💻', category: 'layout', defaultProperties: { code: '', position: 'body' } },
      { id: 'card', name: 'Card', icon: '🃏', category: 'layout', defaultProperties: { title: 'Título', content: 'Conteúdo' } },
      { id: 'container', name: 'Container', icon: '📦', category: 'layout', defaultProperties: { backgroundColor: 'transparent', padding: '24px' } },
    ]
  },
];
