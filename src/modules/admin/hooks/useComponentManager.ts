import { useState, useCallback } from 'react';

interface ComponentInstance {
  id: string;
  type: string;
  name: string;
  properties: Record<string, any>;
  style?: Record<string, any>;
}

export default function useComponentManager() {
  const [components, setComponents] = useState<ComponentInstance[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<ComponentInstance | null>(null);

  const addComponent = useCallback((type: string, properties: Record<string, any> = {}) => {
    const newComponent: ComponentInstance = {
      id: `${type}_${Date.now()}`,
      type,
      name: `${type} ${components.length + 1}`,
      properties,
      style: {}
    };

    setComponents(prev => [...prev, newComponent]);
    return newComponent.id;
  }, [components.length]);

  const updateComponent = useCallback((componentId: string, updates: Partial<ComponentInstance>) => {
    setComponents(prev => 
      prev.map(comp => 
        comp.id === componentId 
          ? { ...comp, ...updates }
          : comp
      )
    );

    if (selectedComponent?.id === componentId) {
      setSelectedComponent(prev => prev ? { ...prev, ...updates } : null);
    }
  }, [selectedComponent]);

  const removeComponent = useCallback((componentId: string) => {
    setComponents(prev => prev.filter(comp => comp.id !== componentId));
    
    if (selectedComponent?.id === componentId) {
      setSelectedComponent(null);
    }
  }, [selectedComponent]);

  const duplicateComponent = useCallback((componentId: string) => {
    const component = components.find(comp => comp.id === componentId);
    if (!component) return null;

    const duplicated: ComponentInstance = {
      ...component,
      id: `${component.type}_${Date.now()}`,
      name: `${component.name} (Cópia)`
    };

    setComponents(prev => [...prev, duplicated]);
    return duplicated.id;
  }, [components]);

  const selectComponent = useCallback((componentId: string | null) => {
    if (!componentId) {
      setSelectedComponent(null);
      return;
    }

    const component = components.find(comp => comp.id === componentId);
    setSelectedComponent(component || null);
  }, [components]);

  return {
    components,
    selectedComponent,
    addComponent,
    updateComponent,
    removeComponent,
    duplicateComponent,
    selectComponent,
    setComponents
  };
}