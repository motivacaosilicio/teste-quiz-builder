
import { ComponentType } from '../types';

export const getDefaultProperties = (type: ComponentType): Record<string, any> => {
  const defaults: Partial<Record<ComponentType, Record<string, any>>> = {
    // Basic components
    text: {
      title: 'Texto informativo',
      content: 'Este componente serve para fornecer instruções claras ao usuário. Utilize-o para destacar informações essenciais de forma objetiva e fácil de entender na plataforma.',
      tag: 'h1',
      fontSize: 16,
      fontWeight: 'normal',
      textAlign: 'center',
      textColor: 'hsl(var(--foreground))',
      backgroundColor: 'transparent',
      padding: '10px',
      margin: '0px',
      borderRadius: '0px',
      animation: 'fade-in',
      delay: 0
    },
    
    texto: {
      title: 'Texto informativo',
      content: 'Este componente serve para fornecer instruções claras ao usuário. Utilize-o para destacar informações essenciais de forma objetiva e fácil de entender na plataforma.',
      tag: 'h1',
      fontSize: 16,
      fontWeight: 'normal',
      textAlign: 'center',
      textColor: 'hsl(var(--foreground))',
      backgroundColor: 'transparent',
      padding: '10px',
      margin: '0px',
      borderRadius: '0px',
      animation: 'fade-in',
      delay: 0
    },

    heading: {
      content: 'Título',
      level: 'h2',
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'left',
      color: '#000000'
    },

    button: {
      text: 'Continuar',
      variant: 'default',
      size: 'default',
      action: 'next-step',
      disabled: false,
      icon: '',
      backgroundColor: 'hsl(var(--primary))',
      textColor: 'hsl(var(--primary-foreground))',
      borderRadius: '0.375rem',
      padding: '0.5rem 1rem',
      fontSize: '14px',
      fontWeight: 'medium',
      animation: 'fade-in',
      delay: 0
    },

    botao: {
      text: 'Continuar',
      variant: 'default',
      size: 'default',
      action: 'next-step',
      disabled: false,
      icon: '',
      backgroundColor: 'hsl(var(--primary))',
      textColor: 'hsl(var(--primary-foreground))',
      borderRadius: '0.375rem',
      padding: '0.5rem 1rem',
      fontSize: '14px',
      fontWeight: 'medium',
      animation: 'fade-in',
      delay: 0
    },

    image: {
      src: '',
      alt: 'Descrição da imagem',
      width: 'auto',
      height: 'auto'
    },

    imagem: {
      src: '',
      alt: 'Descrição da imagem',
      width: 'auto',
      height: 'auto'
    },

    video: {
      src: '',
      controls: true,
      autoplay: false,
      loop: false,
      width: '100%',
      height: 'auto'
    },

    audio: {
      src: '',
      controls: true,
      autoplay: false
    },

    spacer: {
      height: 40,
      width: '100%'
    },

    espaco: {
      height: 40,
      width: '100%'
    },

    divider: {
      color: '#e5e7eb',
      thickness: 1
    },

    // Form components
    form: {
      action: '',
      method: 'POST',
      fields: []
    },

    input: {
      label: 'Nome',
      placeholder: 'Digite seu nome...',
      type: 'text',
      required: true,
      maxLength: null,
      backgroundColor: 'hsl(var(--background))',
      textColor: 'hsl(var(--foreground))',
      labelColor: 'hsl(var(--foreground))',
      inputBackgroundColor: 'hsl(var(--background))',
      borderColor: 'hsl(var(--border))',
      borderRadius: '0.375rem',
      padding: '0.5rem 0.75rem',
      fontSize: '14px',
      animation: 'fade-in',
      delay: 100
    },

    campo: {
      label: 'Nome',
      placeholder: 'Digite seu nome...',
      type: 'text',
      required: true,
      maxLength: null,
      backgroundColor: 'hsl(var(--background))',
      textColor: 'hsl(var(--foreground))',
      labelColor: 'hsl(var(--foreground))',
      inputBackgroundColor: 'hsl(var(--background))',
      borderColor: 'hsl(var(--border))',
      borderRadius: '0.375rem',
      padding: '0.5rem 0.75rem',
      fontSize: '14px',
      animation: 'fade-in',
      delay: 100
    },

    'campo-texto': {
      label: 'Campo de Texto',
      placeholder: 'Digite aqui...',
      required: false,
      maxLength: 100
    },

    'email-input': {
      label: 'Email',
      placeholder: 'seu@email.com',
      required: true,
      type: 'email'
    },

    email: {
      label: 'Email',
      placeholder: 'seu@email.com',
      required: true
    },

    'phone-input': {
      label: 'Telefone',
      placeholder: '(11) 99999-9999',
      required: false,
      type: 'tel'
    },

    telefone: {
      label: 'Telefone',
      placeholder: '(11) 99999-9999',
      required: false
    },

    phone: {
      label: 'Telefone',
      placeholder: '(11) 99999-9999',
      required: false
    },

    textarea: {
      label: 'Mensagem',
      placeholder: 'Digite sua mensagem...',
      rows: 4,
      required: false
    },

    select: {
      label: 'Selecione uma opção',
      options: ['Opção 1', 'Opção 2', 'Opção 3'],
      required: false
    },

    checkbox: {
      label: 'Selecione as opções',
      options: ['Opção 1', 'Opção 2'],
      required: false
    },

    'multipla-escolha': {
      label: 'Múltipla Escolha',
      options: ['Opção 1', 'Opção 2'],
      required: false
    },

    radio: {
      label: 'Escolha uma opção',
      options: ['Sim', 'Não', 'Talvez'],
      required: false
    },

    'escolha-unica': {
      label: 'Escolha Única',
      options: ['Sim', 'Não', 'Talvez'],
      required: false
    },

    'file-upload': {
      label: 'Upload de Arquivo',
      acceptedTypes: 'PDF, DOC, JPG, PNG até 10MB',
      maxSize: 10,
      required: false
    },

    'height-weight': {
      heightLabel: 'Altura',
      weightLabel: 'Peso',
      heightUnit: 'cm',
      weightUnit: 'kg'
    },

    altura: {
      label: 'Altura',
      inputType: 'ruler', // 'ruler' or 'input'
      unit: 'cm', // 'cm' or 'pol'
      min: 100,
      max: 250,
      defaultValue: 180,
      required: false,
      showAfter: 0,
      displayRules: []
    },

    peso: {
      label: 'Peso',
      inputType: 'ruler',
      unit: 'kg',
      min: 30,
      max: 200,
      defaultValue: 70,
      required: false,
      id: '',
      name: ''
    },

    height: {
      label: 'Altura',
      inputType: 'ruler',
      unit: 'cm',
      min: 100,
      max: 250,
      defaultValue: 180,
      required: false,
      id: '',
      name: ''
    },

    weight: {
      label: 'Peso',
      inputType: 'ruler',
      unit: 'kg',
      min: 30,
      max: 200,
      defaultValue: 70,
      required: false,
      id: '',
      name: ''
    },

    date: {
      label: 'Data',
      format: 'dd/mm/yyyy',
      required: false
    },

    data: {
      label: 'Data',
      format: 'dd/mm/yyyy',
      required: false
    },

    number: {
      label: 'Número',
      min: 0,
      max: 100,
      step: 1,
      placeholder: '0',
      required: false
    },

    numero: {
      label: 'Número',
      min: 0,
      max: 100,
      step: 1,
      placeholder: '0',
      required: false
    },

    // Gamification components
    options: {
      label: 'Selecione uma opção',
      options: ['Opção 1', 'Opção 2', 'Opção 3']
    },

    opcoes: {
      label: 'Selecione uma opção',
      options: ['Opção 1', 'Opção 2', 'Opção 3']
    },

    'progress-bar': {
      progress: 0,
      step: 1,
      totalSteps: 17,
      showPercentage: true,
      label: 'Progresso'
    },

    reward: {
      value: 0,
      currency: 'R$',
      showAnimation: false,
      title: 'Valor Acumulado'
    },

    recompensa: {
      value: 0,
      currency: 'R$',
      showAnimation: false,
      title: 'Valor Acumulado'
    },

    'animated-icons': {
      icons: [
        { emoji: "💰", text: "Renda Extra", color: "text-green-600" },
        { emoji: "🏠", text: "De Casa", color: "text-blue-600" },
        { emoji: "⚡", text: "Sem Fogo", color: "text-purple-600" },
        { emoji: "📈", text: "Lucrativo", color: "text-orange-600" }
      ],
      bottomText: "Método testado e aprovado por centenas de pessoas!"
    },

    'icones-animados': {
      icons: [
        { emoji: "💰", text: "Renda Extra", color: "text-green-600" },
        { emoji: "🏠", text: "De Casa", color: "text-blue-600" },
        { emoji: "⚡", text: "Sem Fogo", color: "text-purple-600" },
        { emoji: "📈", text: "Lucrativo", color: "text-orange-600" }
      ],
      bottomText: "Método testado e aprovado por centenas de pessoas!"
    },

    'online-users': {
      count: 45,
      minCount: 30,
      maxCount: 60,
      updateInterval: 3000,
      text: 'pessoas online agora'
    },

    'pessoas-online': {
      count: 45,
      minCount: 30,
      maxCount: 60,
      updateInterval: 3000,
      text: 'pessoas online agora'
    },

    badges: {
      badges: [
        { title: "Primeira Conquista", description: "Complete sua primeira etapa", unlocked: true, icon: "🏆" },
        { title: "Explorador", description: "Complete 5 etapas", unlocked: false, icon: "🎯" },
        { title: "Especialista", description: "Complete 10 etapas", unlocked: false, icon: "⭐" }
      ]
    },

    medalhas: {
      badges: [
        { title: "Primeira Conquista", description: "Complete sua primeira etapa", unlocked: true, icon: "🏆" },
        { title: "Explorador", description: "Complete 5 etapas", unlocked: false, icon: "🎯" },
        { title: "Especialista", description: "Complete 10 etapas", unlocked: false, icon: "⭐" }
      ]
    },

    score: {
      score: 0,
      maxScore: 100,
      label: 'Pontuação Total'
    },

    pontuacao: {
      score: 0,
      maxScore: 100,
      label: 'Pontuação Total'
    },

    'benefit-cards': {
      cards: [
        { icon: 'Clock', title: 'Apenas 2 minutos', subtitle: 'Quiz completo', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
        { icon: 'Coins', title: 'Ganhe dinheiro', subtitle: 'A cada resposta', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
        { icon: 'Gift', title: 'Plano personalizado', subtitle: 'Feito para você', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' }
      ]
    },

    'cartoes-beneficios': {
      cards: [
        { icon: 'Clock', title: 'Apenas 2 minutos', subtitle: 'Quiz completo', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
        { icon: 'Coins', title: 'Ganhe dinheiro', subtitle: 'A cada resposta', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
        { icon: 'Gift', title: 'Plano personalizado', subtitle: 'Feito para você', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' }
      ]
    },

    level: {
      currentLevel: 1,
      maxLevel: 10,
      xp: 150,
      xpToNextLevel: 200,
      title: 'Seu Nível'
    },

    nivel: {
      currentLevel: 1,
      maxLevel: 10,
      xp: 150,
      xpToNextLevel: 200,
      title: 'Seu Nível'
    },

    // Interactive components
    'yes-no': {
      label: 'Escolha uma opção',
      yesText: 'Sim',
      noText: 'Não'
    },

    'sim-nao': {
      label: 'Escolha uma opção',
      yesText: 'Sim',
      noText: 'Não'
    },

    'video-response': {
      label: 'Gravar resposta em vídeo',
      videoUrl: '',
      maxDuration: 60
    },

    'video-resposta': {
      label: 'Gravar resposta em vídeo',
      videoUrl: '',
      maxDuration: 60
    },

    'quiz-question': {
      question: 'Pergunta do Quiz',
      answers: ['Resposta A', 'Resposta B', 'Resposta C'],
      correctAnswer: 0
    },

    countdown: {
      duration: 300,
      format: 'mm:ss',
      label: 'Tempo restante'
    },

    timer: {
      duration: 300,
      format: 'mm:ss',
      label: 'Tempo restante'
    },

    loading: {
      message: 'Carregando...',
      type: 'spinner'
    },

    // Content components
    alert: {
      message: 'Mensagem de alerta',
      type: 'info'
    },

    alerta: {
      message: 'Mensagem de alerta',
      type: 'info'
    },

    notification: {
      message: 'Nova notificação',
      type: 'info'
    },

    notificacao: {
      message: 'Nova notificação',
      type: 'info'
    },

    arguments: {
      title: 'Argumentos',
      points: ['Ponto 1', 'Ponto 2', 'Ponto 3']
    },

    argumentos: {
      title: 'Argumentos',
      points: ['Ponto 1', 'Ponto 2', 'Ponto 3']
    },

    testimonial: {
      testimonials: [
        { name: 'Cliente Satisfeito', text: 'Excelente serviço!', avatar: '', role: 'Cliente' }
      ]
    },

    depoimentos: {
      testimonials: [
        { name: 'Cliente Satisfeito', text: 'Excelente serviço!', avatar: '', role: 'Cliente' }
      ]
    },

    faq: {
      questions: [
        { question: 'Como funciona?', answer: 'É muito simples e fácil de usar.' },
        { question: 'Quanto custa?', answer: 'Temos vários planos disponíveis.' }
      ]
    },

    pricing: {
      price: 'R$ 99,90',
      currency: 'BRL',
      period: 'mensal',
      features: ['Recurso 1', 'Recurso 2', 'Recurso 3']
    },

    preco: {
      price: 'R$ 99,90',
      currency: 'BRL',
      period: 'mensal',
      features: ['Recurso 1', 'Recurso 2', 'Recurso 3']
    },

    'before-after': {
      beforeImage: '',
      afterImage: '',
      description: 'Veja a transformação'
    },

    'antes-depois': {
      beforeImage: '',
      afterImage: '',
      description: 'Veja a transformação'
    },

    carousel: {
      images: [],
      autoplay: true,
      interval: 3000
    },

    carrossel: {
      images: [],
      autoplay: true,
      interval: 3000
    },

    metrics: {
      metrics: [
        { label: 'Clientes Satisfeitos', value: '1000+' },
        { label: 'Projetos Concluídos', value: '500+' }
      ]
    },

    metricas: {
      metrics: [
        { label: 'Clientes Satisfeitos', value: '1000+' },
        { label: 'Projetos Concluídos', value: '500+' }
      ]
    },

    chart: {
      type: 'bar',
      data: [],
      title: 'Gráfico'
    },

    graficos: {
      type: 'bar',
      data: [],
      title: 'Gráfico'
    },

    script: {
      code: '',
      position: 'body'
    },

    // Layout
    card: {
      title: 'Título do Card',
      content: 'Conteúdo do card'
    },

    container: {
      backgroundColor: 'transparent',
      padding: '24px',
      borderRadius: '8px'
    }
  };

  return defaults[type] || {};
};
