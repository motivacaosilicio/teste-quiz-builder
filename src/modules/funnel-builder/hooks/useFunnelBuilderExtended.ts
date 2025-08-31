import { useCallback } from 'react';
import useFunnelBuilder from './useFunnelBuilder';
import { FunnelStep } from '../types';

const useFunnelBuilderExtended = (funnelId?: string) => {
  const originalHook = useFunnelBuilder(funnelId);

  const updateStep = useCallback((updatedStep: FunnelStep) => {
    // Usar a função interna do hook original para atualizar o estado
    // Como não temos acesso direto ao setState, vamos usar uma abordagem alternativa
    
    // Primeiro, vamos encontrar o índice da etapa
    const stepIndex = originalHook.steps.findIndex(step => step.id === updatedStep.id);
    
    if (stepIndex === -1) {
      console.error('Etapa não encontrada:', updatedStep.id);
      return;
    }

    // Criar uma nova lista de etapas com a etapa atualizada
    const newSteps = [...originalHook.steps];
    newSteps[stepIndex] = updatedStep;

    // Como não temos acesso direto ao setState do hook original,
    // vamos usar uma abordagem que simula a atualização
    // Isso pode ser melhorado no futuro com uma refatoração do hook original
    
    // Por enquanto, vamos usar localStorage para persistir as mudanças
    const funnelData = {
      ...originalHook.funnel,
      steps: newSteps
    };
    
    localStorage.setItem('funnel-draft', JSON.stringify(funnelData));
    
    // Forçar uma atualização da página para refletir as mudanças
    // Isso é uma solução temporária
    window.location.reload();
  }, [originalHook.steps, originalHook.funnel]);

  return {
    ...originalHook,
    updateStep
  };
};

export default useFunnelBuilderExtended;

