import { useState, useEffect, useCallback } from 'react';
import { ComponentInstance, FunnelStep, FunnelTemplate, ComponentType, BuilderState } from '../types';
import { getDefaultProperties } from '../utils/componentDefaults';
import { saveFunnelApi, getFunnelApi } from '../api/funnelApi';

const useFunnelBuilder = (funnelId?: string) => {
  const [state, setState] = useState<BuilderState>({
    currentStep: '',
    selectedComponent: null,
    steps: [],
    funnel: null,
    isDirty: false,
    isLoading: false,
    error: null
  });

  // Initialize with default step if no steps exist and load draft/funnel
  useEffect(() => {
    const initializeBuilder = async () => {
      if (funnelId) {
        await loadFunnel(funnelId);
      } else {
        // Try to load draft first
        try {
          const draft = localStorage.getItem('funnel-draft');
          if (draft) {
            const parsedDraft = JSON.parse(draft);
            setState(prev => ({
              ...prev,
              funnel: parsedDraft,
              steps: parsedDraft.steps || [],
              currentStep: parsedDraft.steps?.[0]?.id || 'step-1',
              isLoading: false
            }));
            return;
          }
        } catch (error) {
          console.error('Erro ao carregar rascunho:', error);
        }

        // Initialize with default step if no draft exists
        const defaultStep: FunnelStep = {
          id: 'step-1',
          name: 'Primeira Etapa',
          type: 'landing',
          components: [],
          settings: {
            backgroundColor: '#ffffff',
            padding: '20px',
            maxWidth: '1200px',
            alignment: 'center'
          }
        };

        const defaultFunnel: FunnelTemplate = {
          id: `funnel-${Date.now()}`,
          name: 'Novo Funil',
          description: '',
          category: 'general',
          steps: [defaultStep],
          settings: {},
          published: false
        };
        
        setState(prev => ({
          ...prev,
          funnel: defaultFunnel,
          steps: [defaultStep],
          currentStep: defaultStep.id,
          isLoading: false
        }));
      }
    };

    initializeBuilder();
  }, [funnelId]);

  const loadFunnel = async (id: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const funnel = await getFunnelApi(id);
      setState(prev => ({
        ...prev,
        funnel,
        steps: funnel.steps,
        currentStep: funnel.steps[0]?.id || '',
        isLoading: false
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: 'Erro ao carregar funil',
        isLoading: false
      }));
    }
  };

  const addComponent = useCallback((componentType: ComponentType, position?: { x: number; y: number }) => {
    const newComponent: ComponentInstance = {
      id: `component-${Date.now()}`,
      type: componentType,
      name: getComponentName(componentType),
      properties: getDefaultProperties(componentType),
      position: position || { x: 0, y: 0 }
    };

    setState(prev => ({
      ...prev,
      steps: prev.steps.map(step =>
        step.id === prev.currentStep
          ? { ...step, components: [...step.components, newComponent] }
          : step
      ),
      isDirty: true
    }));

    return newComponent.id;
  }, [state.currentStep]);

  const updateComponent = useCallback((componentId: string, updates: Partial<ComponentInstance>) => {
    console.log('useFunnelBuilder.updateComponent called:', componentId, updates);
    
    setState(prev => ({
      ...prev,
      steps: prev.steps.map(step =>
        step.id === prev.currentStep
          ? {
              ...step,
              components: step.components.map(comp =>
                comp.id === componentId ? { ...comp, ...updates } : comp
              )
            }
          : step
      ),
      isDirty: true
    }));
  }, [state.currentStep]);

  const duplicateComponent = useCallback((componentId: string) => {
    console.log('useFunnelBuilder.duplicateComponent called:', componentId);
    
    setState(prev => ({
      ...prev,
      steps: prev.steps.map(step => {
        if (step.id === prev.currentStep) {
          const component = step.components.find(c => c.id === componentId);
          if (component) {
            const duplicatedComponent: ComponentInstance = {
              ...component,
              id: `component-${Date.now()}`,
              name: `${component.name} (Cópia)`,
              position: {
                x: (component.position.x || 0) + 20,
                y: (component.position.y || 0) + 20
              }
            };
            return {
              ...step,
              components: [...step.components, duplicatedComponent]
            };
          }
        }
        return step;
      }),
      isDirty: true
    }));
  }, [state.currentStep]);

  const removeComponent = useCallback((componentId: string) => {
    console.log('useFunnelBuilder.removeComponent called:', componentId);
    
    setState(prev => ({
      ...prev,
      steps: prev.steps.map(step =>
        step.id === prev.currentStep
          ? {
              ...step,
              components: step.components.filter(comp => comp.id !== componentId)
            }
          : step
      ),
      selectedComponent: prev.selectedComponent?.id === componentId ? null : prev.selectedComponent,
      isDirty: true
    }));
  }, [state.currentStep]);

  const reorderComponents = useCallback((oldIndex: number, newIndex: number) => {
    setState(prev => ({
      ...prev,
      steps: prev.steps.map(step => {
        if (step.id === prev.currentStep) {
          const newComponents = [...step.components];
          const [reorderedItem] = newComponents.splice(oldIndex, 1);
          newComponents.splice(newIndex, 0, reorderedItem);
          
          return { ...step, components: newComponents };
        }
        return step;
      }),
      isDirty: true
    }));
  }, [state.currentStep]);

  const addStep = useCallback((stepType: FunnelStep['type'] = 'landing') => {
    const newStep: FunnelStep = {
      id: `step-${Date.now()}`,
      name: `Nova Etapa`,
      type: stepType,
      components: [],
      settings: {
        backgroundColor: '#ffffff',
        padding: '20px',
        maxWidth: '1200px',
        alignment: 'center'
      }
    };

    setState(prev => ({
      ...prev,
      steps: [...prev.steps, newStep],
      currentStep: newStep.id,
      isDirty: true
    }));

    return newStep.id;
  }, []);

  const selectComponent = useCallback((component: ComponentInstance | null) => {
    setState(prev => ({
      ...prev,
      selectedComponent: component
    }));
  }, []);

  const setCurrentStep = useCallback((stepId: string) => {
    setState(prev => ({
      ...prev,
      currentStep: stepId
    }));
  }, []);

  const setSelectedComponent = useCallback((component: ComponentInstance | null) => {
    setState(prev => ({
      ...prev,
      selectedComponent: component
    }));
  }, []);

  const getCurrentStepData = useCallback(() => {
    return state.steps.find(step => step.id === state.currentStep) || null;
  }, [state.steps, state.currentStep]);

  const saveFunnel = useCallback(async (isDraft: boolean = true) => {
    if (!state.steps.length) return;

    const funnelData: FunnelTemplate = {
      id: state.funnel?.id || `funnel-${Date.now()}`,
      name: state.funnel?.name || 'Novo Funil',
      description: state.funnel?.description || '',
      category: state.funnel?.category || 'general',
      steps: state.steps,
      settings: state.funnel?.settings || {}
    };

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      await saveFunnelApi({ funnel: funnelData, isDraft });
      setState(prev => ({
        ...prev,
        funnel: funnelData,
        isDirty: false,
        isLoading: false
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: 'Erro ao salvar funil',
        isLoading: false
      }));
      throw error;
    }
  }, [state.steps, state.funnel]);

  return {
    // State
    currentStep: state.currentStep,
    selectedComponent: state.selectedComponent,
    steps: state.steps,
    funnel: state.funnel,
    isDirty: state.isDirty,
    isLoading: state.isLoading,
    error: state.error,

    // Actions
    addComponent,
    updateComponent,
    duplicateComponent,
    removeComponent,
    reorderComponents,
    addStep,
    selectComponent,
    setCurrentStep,
    setSelectedComponent,
    getCurrentStepData,
    saveFunnel,
    loadFunnel
  };
};

const getComponentName = (type: ComponentType): string => {
  const names: Partial<Record<ComponentType, string>> = {
    // Basic components
    text: 'Texto',
    texto: 'Texto',
    heading: 'Título',
    button: 'Botão',
    botao: 'Botão',
    image: 'Imagem',
    imagem: 'Imagem',
    video: 'Vídeo',
    audio: 'Áudio',
    spacer: 'Espaçador',
    espaco: 'Espaçador',
    divider: 'Divisor',
    
    // Form components
    form: 'Formulário',
    input: 'Campo de Texto',
    'campo-texto': 'Campo de Texto',
    'email-input': 'Campo de Email',
    email: 'Email',
    'phone-input': 'Campo de Telefone',
    telefone: 'Telefone',
    textarea: 'Área de Texto',
    select: 'Seleção',
    checkbox: 'Checkbox',
    'multipla-escolha': 'Múltipla Escolha',
    radio: 'Radio Button',
    'escolha-unica': 'Escolha Única',
    'file-upload': 'Upload de Arquivo',
    'height-weight': 'Altura/Peso',
    altura: 'Altura',
    peso: 'Peso',
    date: 'Data',
    data: 'Data',
    number: 'Número',
    numero: 'Número',
    
    // Gamification components
    options: 'Opções',
    opcoes: 'Opções',
    weight: 'Peso',
    'progress-bar': 'Barra de Progresso',
    reward: 'Recompensa',
    recompensa: 'Recompensa',
    'animated-icons': 'Ícones Animados',
    'icones-animados': 'Ícones Animados',
    'online-users': 'Pessoas Online',
    'pessoas-online': 'Pessoas Online',
    badges: 'Medalhas',
    medalhas: 'Medalhas',
    score: 'Pontuação',
    pontuacao: 'Pontuação',
    'benefit-cards': 'Cartões de Benefícios',
    'cartoes-beneficios': 'Cartões de Benefícios',
    level: 'Nível',
    nivel: 'Nível',
    
    // Interactive components
    'yes-no': 'Sim/Não',
    'sim-nao': 'Sim/Não',
    'video-response': 'Resposta em Vídeo',
    'video-resposta': 'Resposta em Vídeo',
    'quiz-question': 'Pergunta Quiz',
    countdown: 'Contador',
    timer: 'Timer',
    loading: 'Carregando',
    
    // Content components
    alert: 'Alerta',
    alerta: 'Alerta',
    notification: 'Notificação',
    notificacao: 'Notificação',
    arguments: 'Argumentos',
    argumentos: 'Argumentos',
    testimonial: 'Depoimento',
    depoimentos: 'Depoimentos',
    faq: 'FAQ',
    pricing: 'Preço',
    preco: 'Preço',
    'before-after': 'Antes/Depois',
    'antes-depois': 'Antes/Depois',
    carousel: 'Carrossel',
    carrossel: 'Carrossel',
    metrics: 'Métricas',
    metricas: 'Métricas',
    chart: 'Gráfico',
    graficos: 'Gráficos',
    script: 'Script',
    
    // Layout
    card: 'Card',
    container: 'Container'
  };
  
  return names[type] || 'Componente';
};

export default useFunnelBuilder;