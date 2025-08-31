import { useCallback, useEffect } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { FunnelStep, ComponentInstance } from "../../types";
import DraggableComponent from "./DraggableComponent";

interface EnhancedFunnelCanvasProps {
  step: FunnelStep;
  selectedComponent: ComponentInstance | null;
  onSelectComponent: (component: ComponentInstance) => void;
  onAddComponent: (type: string, name: string) => string;
  onDuplicateComponent: (componentId: string) => void;
  onRemoveComponent: (componentId: string) => void;
  onReorderComponents: (oldIndex: number, newIndex: number) => void;
}

const EnhancedFunnelCanvas = ({
  step,
  selectedComponent,
  onSelectComponent,
  onAddComponent,
  onDuplicateComponent,
  onRemoveComponent,
  onReorderComponents
}: EnhancedFunnelCanvasProps) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id && over) {
      const oldIndex = step.components.findIndex((item) => item.id === active.id);
      const newIndex = step.components.findIndex((item) => item.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        onReorderComponents(oldIndex, newIndex);
      }
    }
  }, [step.components, onReorderComponents]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const componentData = JSON.parse(e.dataTransfer.getData("application/json"));
    onAddComponent(componentData.id, componentData.name);
  }, [onAddComponent]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  // Handle custom event for double-click component addition
  useEffect(() => {
    const canvas = document.querySelector('[data-canvas="true"]');
    const handleAddComponent = (e: any) => {
      const component = e.detail;
      onAddComponent(component.id, component.name);
    };

    if (canvas) {
      canvas.addEventListener('addComponent', handleAddComponent);
      return () => canvas.removeEventListener('addComponent', handleAddComponent);
    }
  }, [onAddComponent]);

  return (
    <div className="h-full relative">
      {/* Canvas Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">{step?.name || "Nova Etapa"}</h2>
        <p className="text-muted-foreground">Arraste componentes ou clique duas vezes para adicionar</p>
      </div>

      {/* Drop Zone */}
      <div
        className="min-h-[calc(100vh-200px)] border-2 border-dashed border-border rounded-lg p-6 bg-white"
        data-canvas="true"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {step.components.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <Plus className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Comece arrastando ou clicando duas vezes</p>
              <p className="text-sm">Escolha da barra lateral e solte aqui ou clique duas vezes para adicionar</p>
            </div>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext 
              items={step.components.map(c => c.id)} 
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-4">
                {step.components.map((component) => (
                  <DraggableComponent
                    key={component.id}
                    component={component}
                    isSelected={selectedComponent?.id === component.id}
                    onSelect={onSelectComponent}
                    onDuplicate={onDuplicateComponent}
                    onRemove={onRemoveComponent}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
};

export default EnhancedFunnelCanvas;