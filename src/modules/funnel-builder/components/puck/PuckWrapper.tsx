import React, { useState, useCallback } from 'react';
import { Data } from '@measured/puck';
import { FunnelStep, ComponentInstance } from '../../types';
import { getDefaultProperties } from '../../utils/componentDefaults';
import PuckFunnelBuilder from './PuckFunnelBuilder';
import { v4 as uuidv4 } from 'uuid';

interface PuckWrapperProps {
  step: FunnelStep;
  onUpdateStep: (step: FunnelStep) => void;
}

const PuckWrapper: React.FC<PuckWrapperProps> = ({ step, onUpdateStep }) => {
  const convertPuckDataToComponents = useCallback((data: Data): ComponentInstance[] => {
    if (!data.content || !Array.isArray(data.content)) {
      return [];
    }

    return data.content.map((item: any) => {
      const { id, ...properties } = item.props || {};
      
      return {
        id: id || uuidv4(),
        type: item.type,
        name: getComponentDisplayName(item.type),
        properties: {
          ...getDefaultProperties(item.type as any),
          ...properties
        }
      };
    });
  }, []);

  const getComponentDisplayName = (type: string): string => {
    const displayNames: Record<string, string> = {
      campo: 'Campo',
      email: 'Email',
      telefone: 'Telefone',
      botao: 'Botão',
      numero: 'Número',
      textarea: 'Textarea',
      data: 'Data',
      altura: 'Altura',
      peso: 'Peso',
      opcoes: 'Opções',
      'multipla-escolha': 'Múltipla Escolha',
      'escolha-unica': 'Escolha Única',
      'sim-nao': 'Sim/Não',
      'video-resposta': 'Vídeo Resposta',
      texto: 'Texto',
      imagem: 'Imagem',
      video: 'Vídeo',
      audio: 'Áudio'
    };
    
    return displayNames[type] || type;
  };

  const handleSave = useCallback((data: Data) => {
    const updatedComponents = convertPuckDataToComponents(data);
    
    const updatedStep: FunnelStep = {
      ...step,
      components: updatedComponents
    };
    
    onUpdateStep(updatedStep);
  }, [step, onUpdateStep, convertPuckDataToComponents]);

  return (
    <div className="h-full w-full">
      <PuckFunnelBuilder
        step={step}
        onSave={handleSave}
      />
    </div>
  );
};

export default PuckWrapper;

