import { QuizTemplate } from '../types';

export const healthQuizTemplate: QuizTemplate = {
  id: 'health-assessment',
  name: 'Avaliação de Saúde e Bem-estar',
  description: 'Quiz completo para avaliar hábitos de saúde e gerar recomendações personalizadas',
  category: 'saude',
  settings: {
    defaultTheme: {
      primaryColor: '#10b981',
      backgroundColor: '#f0fdf4',
      textColor: '#1f2937'
    },
    allowCustomization: true,
    categories: ['saude', 'bem-estar'],
    tags: ['health', 'wellness', 'assessment']
  },
  steps: [
    {
      id: 'welcome',
      type: 'content',
      title: 'Bem-vindo à sua Avaliação de Saúde',
      subtitle: 'Descubra como melhorar sua qualidade de vida',
      content: `
        <p>Este quiz foi desenvolvido para entender melhor seus hábitos atuais de saúde e bem-estar.</p>
        <p>Com base nas suas respostas, criaremos um plano personalizado para você alcançar seus objetivos de saúde.</p>
        <ul>
          <li>✅ Avaliação completa em 5 minutos</li>
          <li>✅ Recomendações personalizadas</li>
          <li>✅ Plano de ação específico para você</li>
        </ul>
      `
    },
    {
      id: 'personal-info',
      type: 'form',
      title: 'Informações Pessoais',
      subtitle: 'Para personalizar suas recomendações',
      formFields: [
        {
          id: 'name',
          name: 'name',
          type: 'text',
          label: 'Qual é o seu nome?',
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
        },
        {
          id: 'age',
          name: 'age',
          type: 'number',
          label: 'Qual sua idade?',
          placeholder: '25',
          required: true,
          validation: { min: 18, max: 120 }
        },
        {
          id: 'gender',
          name: 'gender',
          type: 'select',
          label: 'Gênero',
          required: true,
          options: [
            { value: 'masculino', label: 'Masculino' },
            { value: 'feminino', label: 'Feminino' },
            { value: 'outro', label: 'Outro' },
            { value: 'prefiro-nao-dizer', label: 'Prefiro não dizer' }
          ]
        }
      ]
    },
    {
      id: 'health-goal',
      type: 'question',
      title: 'Qual é seu principal objetivo de saúde?',
      subtitle: 'Escolha a opção que mais se identifica com você',
      question: {
        id: 'main-goal',
        text: 'Qual é seu principal objetivo de saúde?',
        type: 'single_choice',
        required: true,
        options: [
          {
            id: 'weight-loss',
            text: 'Perder peso e melhorar a forma física',
            value: 'weight-loss',
            score: 10
          },
          {
            id: 'muscle-gain',
            text: 'Ganhar massa muscular',
            value: 'muscle-gain',
            score: 10
          },
          {
            id: 'energy',
            text: 'Ter mais energia e disposição',
            value: 'energy',
            score: 10
          },
          {
            id: 'stress',
            text: 'Reduzir estresse e ansiedade',
            value: 'stress',
            score: 10
          },
          {
            id: 'sleep',
            text: 'Melhorar a qualidade do sono',
            value: 'sleep',
            score: 10
          },
          {
            id: 'overall',
            text: 'Melhorar saúde geral',
            value: 'overall',
            score: 8
          }
        ]
      }
    },
    {
      id: 'current-activity',
      type: 'question',
      title: 'Como você descreveria seu nível atual de atividade física?',
      question: {
        id: 'activity-level',
        text: 'Qual seu nível de atividade física?',
        type: 'single_choice',
        required: true,
        options: [
          {
            id: 'sedentary',
            text: 'Sedentário - Pouco ou nenhum exercício',
            value: 'sedentary',
            score: 2
          },
          {
            id: 'light',
            text: 'Leve - Exercícios leves 1-3 dias por semana',
            value: 'light',
            score: 5
          },
          {
            id: 'moderate',
            text: 'Moderado - Exercícios moderados 3-5 dias por semana',
            value: 'moderate',
            score: 8
          },
          {
            id: 'active',
            text: 'Ativo - Exercícios intensos 6-7 dias por semana',
            value: 'active',
            score: 10
          }
        ]
      }
    },
    {
      id: 'diet-habits',
      type: 'question',
      title: 'Como você avalia seus hábitos alimentares?',
      question: {
        id: 'diet-quality',
        text: 'Como você avalia sua alimentação?',
        type: 'single_choice',
        required: true,
        options: [
          {
            id: 'poor',
            text: 'Ruim - Como principalmente fast food e processados',
            value: 'poor',
            score: 2
          },
          {
            id: 'fair',
            text: 'Regular - Mistura de comida saudável e não saudável',
            value: 'fair',
            score: 5
          },
          {
            id: 'good',
            text: 'Boa - Principalmente comida saudável, algumas exceções',
            value: 'good',
            score: 8
          },
          {
            id: 'excellent',
            text: 'Excelente - Sempre comida natural e balanceada',
            value: 'excellent',
            score: 10
          }
        ]
      }
    },
    {
      id: 'sleep-quality',
      type: 'question',
      title: 'Como está a qualidade do seu sono?',
      question: {
        id: 'sleep-hours',
        text: 'Quantas horas você dorme por noite, em média?',
        type: 'single_choice',
        required: true,
        options: [
          {
            id: 'less-5',
            text: 'Menos de 5 horas',
            value: 'less-5',
            score: 2
          },
          {
            id: '5-6',
            text: '5-6 horas',
            value: '5-6',
            score: 4
          },
          {
            id: '7-8',
            text: '7-8 horas',
            value: '7-8',
            score: 10
          },
          {
            id: 'more-8',
            text: 'Mais de 8 horas',
            value: 'more-8',
            score: 8
          }
        ]
      }
    },
    {
      id: 'stress-level',
      type: 'question',
      title: 'Como você classificaria seu nível de estresse?',
      question: {
        id: 'stress-rating',
        text: 'Em uma escala de 1 a 10, qual seu nível de estresse?',
        type: 'scale',
        required: true,
        validation: { min: 1, max: 10 }
      }
    },
    {
      id: 'water-intake',
      type: 'question',
      title: 'Quantos copos de água você bebe por dia?',
      question: {
        id: 'daily-water',
        text: 'Quantos copos de água você bebe diariamente?',
        type: 'single_choice',
        required: true,
        options: [
          {
            id: 'less-3',
            text: 'Menos de 3 copos',
            value: 'less-3',
            score: 2
          },
          {
            id: '3-5',
            text: '3-5 copos',
            value: '3-5',
            score: 5
          },
          {
            id: '6-8',
            text: '6-8 copos',
            value: '6-8',
            score: 10
          },
          {
            id: 'more-8',
            text: 'Mais de 8 copos',
            value: 'more-8',
            score: 10
          }
        ]
      }
    },
    {
      id: 'health-concerns',
      type: 'question',
      title: 'Você tem alguma preocupação específica com sua saúde?',
      question: {
        id: 'health-issues',
        text: 'Selecione todas as opções que se aplicam:',
        type: 'multiple_choice',
        required: false,
        options: [
          {
            id: 'back-pain',
            text: 'Dores nas costas',
            value: 'back-pain'
          },
          {
            id: 'joint-pain',
            text: 'Dores nas articulações',
            value: 'joint-pain'
          },
          {
            id: 'fatigue',
            text: 'Fadiga crônica',
            value: 'fatigue'
          },
          {
            id: 'anxiety',
            text: 'Ansiedade',
            value: 'anxiety'
          },
          {
            id: 'depression',
            text: 'Depressão',
            value: 'depression'
          },
          {
            id: 'digestive',
            text: 'Problemas digestivos',
            value: 'digestive'
          },
          {
            id: 'none',
            text: 'Nenhuma preocupação específica',
            value: 'none'
          }
        ]
      }
    },
    {
      id: 'motivation',
      type: 'question',
      title: 'O que mais te motiva a cuidar da sua saúde?',
      question: {
        id: 'primary-motivation',
        text: 'Qual é sua principal motivação?',
        type: 'single_choice',
        required: true,
        options: [
          {
            id: 'appearance',
            text: 'Melhorar minha aparência física',
            value: 'appearance',
            score: 8
          },
          {
            id: 'energy',
            text: 'Ter mais energia para o dia a dia',
            value: 'energy',
            score: 10
          },
          {
            id: 'longevity',
            text: 'Viver mais e com qualidade',
            value: 'longevity',
            score: 10
          },
          {
            id: 'family',
            text: 'Ser um exemplo para minha família',
            value: 'family',
            score: 9
          },
          {
            id: 'confidence',
            text: 'Aumentar minha autoestima',
            value: 'confidence',
            score: 8
          },
          {
            id: 'performance',
            text: 'Melhorar performance no trabalho/estudos',
            value: 'performance',
            score: 9
          }
        ]
      }
    },
    {
      id: 'results',
      type: 'content',
      title: 'Seus Resultados Personalizados',
      subtitle: 'Com base nas suas respostas, preparamos recomendações específicas para você',
      content: `
        <div id="quiz-results">
          <p>Parabéns por completar a avaliação! Suas respostas mostram que você está no caminho certo para melhorar sua saúde.</p>
          
          <h3>Próximos Passos:</h3>
          <ol>
            <li>📧 Verifique seu e-mail - enviamos um relatório detalhado</li>
            <li>📋 Acesse seu plano personalizado de 30 dias</li>
            <li>👥 Junte-se à nossa comunidade de saúde</li>
          </ol>
          
          <p><strong>Bônus Especial:</strong> Como você completou o quiz, ganhou 50% de desconto na nossa consultoria personalizada!</p>
        </div>
      `
    }
  ]
};