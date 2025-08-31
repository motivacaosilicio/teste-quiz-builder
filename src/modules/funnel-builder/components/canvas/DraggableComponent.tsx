import React, { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Copy, Trash2 } from "lucide-react";
import { ComponentInstance } from "../../types";
import ComponentRenderer from "@/components/forms/AllComponents";

interface DraggableComponentProps {
  component: ComponentInstance;
  isSelected: boolean;
  onSelect: (component: ComponentInstance) => void;
  onDuplicate: (componentId: string) => void;
  onRemove: (componentId: string) => void;
}

const DraggableComponent = memo(({ 
  component, 
  isSelected, 
  onSelect, 
  onDuplicate, 
  onRemove 
}: DraggableComponentProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: component.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(component);
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log('Duplicating component:', component.id);
    onDuplicate(component.id);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log('Removing component:', component.id);
    onRemove(component.id);
  };

  const handleSettings = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log('Opening settings for component:', component.id);
    onSelect(component);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        relative group cursor-pointer
        ${isDragging ? 'opacity-50 z-50' : ''}
        ${isSelected ? 'ring-2 ring-primary ring-offset-2' : ''}
      `}
      onClick={handleClick}
    >
      <Card className={`
        transition-all duration-200 hover:shadow-md
        ${isSelected ? 'border-primary' : 'border-border'}
      `}>
        <CardContent className="p-4">
          {/* Component Actions - Visible on hover or when selected */}
          <div className={`
            absolute top-2 right-2 z-20 flex gap-1
            ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
            transition-opacity duration-200
          `}>
            <Button
              size="sm"
              variant="secondary"
              className="h-8 w-8 p-0 pointer-events-auto"
              onClick={handleSettings}
              title="Configurações"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <Settings className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="h-8 w-8 p-0 pointer-events-auto"
              onClick={handleDuplicate}
              title="Duplicar"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="destructive"
              className="h-8 w-8 p-0 pointer-events-auto"
              onClick={handleRemove}
              title="Remover"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Component Name Label */}
          {isSelected && (
            <div className="absolute top-2 left-2 z-10">
              <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                {component.name}
              </span>
            </div>
          )}

          {/* Render the actual component */}
          <div className="mt-6" {...attributes} {...listeners}>
            <ComponentRenderer
              component={component}
              isPreview={false}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

DraggableComponent.displayName = 'DraggableComponent';

export default DraggableComponent;