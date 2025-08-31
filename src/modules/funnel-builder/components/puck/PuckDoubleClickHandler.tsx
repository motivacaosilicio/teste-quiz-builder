import React, { useEffect } from 'react';

interface PuckDoubleClickHandlerProps {
  onAddComponent: (componentType: string) => void;
}

const PuckDoubleClickHandler: React.FC<PuckDoubleClickHandlerProps> = ({ onAddComponent }) => {
  useEffect(() => {
    const handleDoubleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      // Verificar se o clique foi em um componente da sidebar
      const componentElement = target.closest('[data-component-type]');
      if (componentElement) {
        const componentType = componentElement.getAttribute('data-component-type');
        if (componentType) {
          onAddComponent(componentType);
        }
      }
    };

    // Adicionar event listener para duplo clique
    document.addEventListener('dblclick', handleDoubleClick);

    return () => {
      document.removeEventListener('dblclick', handleDoubleClick);
    };
  }, [onAddComponent]);

  return null; // Este componente não renderiza nada
};

export default PuckDoubleClickHandler;

