import React, { useState, useCallback } from 'react';
import { Puck, Data } from '@measured/puck';
import '@measured/puck/puck.css';
import { FunnelStep } from '../../types';
import { enhancedPuckConfig } from './EnhancedPuckConfig';
import PuckDoubleClickHandler from './PuckDoubleClickHandler';

interface PuckFunnelBuilderProps {
  step: FunnelStep;
  onSave: (data: Data) => void;
}

const PuckFunnelBuilder: React.FC<PuckFunnelBuilderProps> = ({ step, onSave }) => {
  // Converter componentes existentes para o formato do Puck
  const convertToData = useCallback((step: FunnelStep): Data => {
    return {
      content: step.components.map((component, index) => ({
        type: component.type,
        props: {
          id: component.id,
          ...component.properties
        }
      })),
      root: {
        props: {
          title: step.name
        }
      }
    };
  }, []);

  const [data, setData] = useState<Data>(convertToData(step));

  const handleSave = useCallback((newData: Data) => {
    setData(newData);
    onSave(newData);
  }, [onSave]);

  const handleAddComponentByDoubleClick = useCallback((componentType: string) => {
    // Adicionar componente ao Puck via duplo clique
    console.log('Adicionando componente por duplo clique:', componentType);
    // Implementar lógica para adicionar componente
  }, []);

  return (
    <div className="h-full">
      <PuckDoubleClickHandler onAddComponent={handleAddComponentByDoubleClick} />
      <Puck
        config={enhancedPuckConfig}
        data={data}
        onPublish={handleSave}
        onChange={setData}
        headerTitle={step.name || 'Editor de Funil'}
        headerPath={`Etapa: ${step.name}`}
      />
    </div>
  );
};

export default PuckFunnelBuilder;

