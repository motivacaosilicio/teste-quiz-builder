import { ComponentInstance, FunnelStep } from "@/modules/funnel-builder/types";

export interface FunnelTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  preview: string;
  steps: Omit<FunnelStep, 'id'>[];
}

export const funnelTemplates: FunnelTemplate[] = [
  {
    id: 'quiz-recompensas',
    name: 'Quiz com Recompensas',
    description: 'Funil gamificado com sistema de recompensas em dinheiro a cada resposta',
    category: 'Quiz',
    preview: '💰 Sistema de recompensas + Quiz interativo',
    steps: [
      {
        name: 'Página Inicial',
        type: 'landing',
        components: [
          {
            id: 'header-1',
            type: 'texto',
            name: 'Título Principal',
            properties: {
              content: 'Descubra como faturar todos os dias com RECHEIOS QUE NÃO VÃO AO FOGO!',
              fontSize: '32px',
              fontWeight: 'bold',
              textAlign: 'center',
              margin: '0 0 20px 0'
            },
            position: { x: 0, y: 0 }
          },
          {
            id: 'subtitle-1',
            type: 'texto',
            name: 'Subtítulo',
            properties: {
              content: 'Responda e veja se você tem o perfil pra usar esse método LUCRATIVO.',
              fontSize: '18px',
              textAlign: 'center',
              margin: '0 0 30px 0'
            },
            position: { x: 0, y: 1 }
          },
          {
            id: 'pessoas-online-1',
            type: 'pessoas-online',
            name: 'Contador Online',
            properties: {
              count: 1247,
              minCount: 1200,
              maxCount: 1300,
              updateInterval: 5000
            },
            position: { x: 0, y: 2 }
          },
          {
            id: 'icones-animados-1',
            type: 'icones-animados',
            name: 'Benefícios',
            properties: {
              icons: [
                { icon: '💰', text: 'Renda Extra', color: '#FFD700' },
                { icon: '🏠', text: 'De Casa', color: '#32CD32' },
                { icon: '⚡', text: 'Sem Fogo', color: '#FF6B35' },
                { icon: '📈', text: 'Lucrativo', color: '#1E90FF' }
              ]
            },
            position: { x: 0, y: 3 }
          },
          {
            id: 'benefits-cards',
            type: 'argumentos',
            name: 'Cards de Benefícios',
            properties: {
              title: '',
              points: [
                '⏰ Apenas 2 minutos - Quiz completo',
                '💰 Ganhe dinheiro - A cada resposta',
                '🎁 Plano personalizado - Feito para você'
              ]
            },
            position: { x: 0, y: 4 }
          },
          {
            id: 'cta-button-1',
            type: 'botao',
            name: 'Botão Começar',
            properties: {
              text: '⚡ COMEÇAR O QUIZ AGORA!',
              variant: 'default',
              size: 'lg'
            },
            position: { x: 0, y: 5 }
          },
          {
            id: 'social-proof',
            type: 'texto',
            name: 'Prova Social',
            properties: {
              content: '👥 Mais de 1.247 pessoas já descobriram seu potencial!',
              fontSize: '16px',
              textAlign: 'center',
              margin: '20px 0'
            },
            position: { x: 0, y: 6 }
          },
          {
            id: 'urgency-alert',
            type: 'alerta',
            name: 'Alerta de Urgência',
            properties: {
              title: '🔥 ATENÇÃO: Vagas limitadas para o método completo!',
              message: 'Aproveite enquanto ainda há disponibilidade.',
              type: 'warning'
            },
            position: { x: 0, y: 7 }
          }
        ],
        settings: {}
      },
      {
        name: 'Pergunta 1',
        type: 'quiz',
        components: [
          {
            id: 'progress-1',
            type: 'progress-bar',
            name: 'Barra de Progresso',
            properties: {
              progress: 20,
              step: 1,
              totalSteps: 5,
              showPercentage: true
            },
            position: { x: 0, y: 0 }
          },
          {
            id: 'reward-display-1',
            type: 'recompensa',
            name: 'Recompensa Acumulada',
            properties: {
              value: 0,
              currency: 'R$',
              showAnimation: true
            },
            position: { x: 0, y: 1 }
          },
          {
            id: 'question-1',
            type: 'multipla-escolha',
            name: 'Pergunta sobre Experiência',
            properties: {
              question: 'Seus recheios ficam com a qualidade que você deseja?',
              options: [
                '😞 Não, cada vez ficam de um jeito (+R$ 50)',
                '😐 As vezes sim, mas não sempre (+R$ 75)',
                '🙄 Tenho muita dificuldade (+R$ 100)',
                '😊 Ficam sempre iguais (+R$ 125)'
              ]
            },
            position: { x: 0, y: 2 }
          },
          {
            id: 'next-button-1',
            type: 'botao',
            name: 'Continuar',
            properties: {
              text: 'Continuar →',
              variant: 'default',
              size: 'lg'
            },
            position: { x: 0, y: 3 }
          }
        ],
        settings: {}
      },
      {
        name: 'Pergunta 2',
        type: 'quiz',
        components: [
          {
            id: 'progress-2',
            type: 'progress-bar',
            name: 'Barra de Progresso',
            properties: {
              progress: 40,
              step: 2,
              totalSteps: 5,
              showPercentage: true
            },
            position: { x: 0, y: 0 }
          },
          {
            id: 'reward-display-2',
            type: 'recompensa',
            name: 'Recompensa Acumulada',
            properties: {
              value: 75,
              currency: 'R$',
              showAnimation: true
            },
            position: { x: 0, y: 1 }
          },
          {
            id: 'question-2',
            type: 'sim-nao',
            name: 'Pergunta Sim/Não',
            properties: {
              question: 'A massa do recheio fica grossa ou em uma textura indesejada? Já parou para pensar nisso?'
            },
            position: { x: 0, y: 2 }
          }
        ],
        settings: {}
      },
      {
        name: 'Pergunta 3',
        type: 'quiz',
        components: [
          {
            id: 'progress-3',
            type: 'progress-bar',
            name: 'Barra de Progresso',
            properties: {
              progress: 60,
              step: 3,
              totalSteps: 5,
              showPercentage: true
            },
            position: { x: 0, y: 0 }
          },
          {
            id: 'reward-display-3',
            type: 'recompensa',
            name: 'Recompensa Acumulada',
            properties: {
              value: 150,
              currency: 'R$',
              showAnimation: true
            },
            position: { x: 0, y: 1 }
          },
          {
            id: 'question-3',
            type: 'escolha-unica',
            name: 'Pergunta sobre Tempo',
            properties: {
              question: 'Quanto tempo você tem disponível por dia para cozinhar?',
              options: [
                'Menos de 30 minutos (+R$ 80)',
                '30 minutos a 1 hora (+R$ 100)',
                '1 a 2 horas (+R$ 120)',
                'Mais de 2 horas (+R$ 150)'
              ]
            },
            position: { x: 0, y: 2 }
          }
        ],
        settings: {}
      },
      {
        name: 'Pergunta 4',
        type: 'quiz',
        components: [
          {
            id: 'progress-4',
            type: 'progress-bar',
            name: 'Barra de Progresso',
            properties: {
              progress: 80,
              step: 4,
              totalSteps: 5,
              showPercentage: true
            },
            position: { x: 0, y: 0 }
          },
          {
            id: 'reward-display-4',
            type: 'recompensa',
            name: 'Recompensa Acumulada',
            properties: {
              value: 250,
              currency: 'R$',
              showAnimation: true
            },
            position: { x: 0, y: 1 }
          },
          {
            id: 'question-4',
            type: 'multipla-escolha',
            name: 'Pergunta sobre Objetivo',
            properties: {
              question: 'Qual é seu principal objetivo com os recheios?',
              options: [
                '💰 Vender e ter renda extra (+R$ 100)',
                '👨‍👩‍👧‍👦 Fazer para a família (+R$ 80)',
                '🎂 Ocasiões especiais (+R$ 90)',
                '📚 Aprender novas receitas (+R$ 110)'
              ]
            },
            position: { x: 0, y: 2 }
          }
        ],
        settings: {}
      },
      {
        name: 'Resultado Final',
        type: 'result',
        components: [
          {
            id: 'progress-final',
            type: 'progress-bar',
            name: 'Barra Completa',
            properties: {
              progress: 100,
              step: 5,
              totalSteps: 5,
              showPercentage: true
            },
            position: { x: 0, y: 0 }
          },
          {
            id: 'final-reward',
            type: 'recompensa',
            name: 'Recompensa Total',
            properties: {
              value: 350,
              currency: 'R$',
              showAnimation: true
            },
            position: { x: 0, y: 1 }
          },
          {
            id: 'congratulations',
            type: 'texto',
            name: 'Parabéns',
            properties: {
              content: '🎉 PARABÉNS! Você tem o perfil IDEAL para faturar com recheios!',
              fontSize: '28px',
              fontWeight: 'bold',
              textAlign: 'center',
              margin: '30px 0'
            },
            position: { x: 0, y: 2 }
          },
          {
            id: 'testimonial-1',
            type: 'depoimentos',
            name: 'Depoimento',
            properties: {
              name: 'Maria Silva',
              role: '@maria.doceira',
              content: 'Em 30 dias faturei R$ 2.500 só com recheios! Método incrível!',
              rating: 5,
              avatar: ''
            },
            position: { x: 0, y: 3 }
          },
          {
            id: 'price-offer',
            type: 'preco',
            name: 'Oferta Especial',
            properties: {
              title: 'MÉTODO COMPLETO',
              price: '97,00',
              currency: 'R$',
              period: 'à vista',
              discount: '70% OFF - Só hoje!'
            },
            position: { x: 0, y: 4 }
          },
          {
            id: 'final-cta',
            type: 'botao',
            name: 'CTA Final',
            properties: {
              text: '🚀 QUERO FATURAR AGORA!',
              variant: 'default',
              size: 'lg'
            },
            position: { x: 0, y: 5 }
          },
          {
            id: 'timer-urgency',
            type: 'timer',
            name: 'Timer de Urgência',
            properties: {
              time: 900,
              label: 'Oferta especial expira em:'
            },
            position: { x: 0, y: 6 }
          }
        ],
        settings: {}
      }
    ]
  },
  {
    id: 'lead-magnet',
    name: 'Captação de Leads',
    description: 'Funil simples para capturar leads com isca digital',
    category: 'Lead Generation',
    preview: '📧 Formulário + Material grátis',
    steps: [
      {
        name: 'Página de Captura',
        type: 'form',
        components: [
          {
            id: 'headline',
            type: 'texto',
            name: 'Headline',
            properties: {
              content: 'Baixe GRÁTIS o E-book com 50 Receitas de Sucesso',
              fontSize: '32px',
              fontWeight: 'bold',
              textAlign: 'center'
            },
            position: { x: 0, y: 0 }
          },
          {
            id: 'lead-form',
            type: 'email',
            name: 'Campo Email',
            properties: {
              label: 'Seu melhor e-mail:',
              placeholder: 'seuemail@exemplo.com',
              required: true
            },
            position: { x: 0, y: 1 }
          },
          {
            id: 'cta-download',
            type: 'botao',
            name: 'Baixar Grátis',
            properties: {
              text: 'BAIXAR E-BOOK GRÁTIS',
              variant: 'default',
              size: 'lg'
            },
            position: { x: 0, y: 2 }
          }
        ],
        settings: {}
      }
    ]
  }
];

export const getTemplateById = (id: string): FunnelTemplate | undefined => {
  return funnelTemplates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string): FunnelTemplate[] => {
  return funnelTemplates.filter(template => template.category === category);
};