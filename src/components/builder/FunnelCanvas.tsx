import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Settings } from "lucide-react";
import * as GamificationComponents from "../gamification/GamificationComponents";

interface FunnelStep {
  id: string;
  name: string;
  type: "quiz" | "form" | "content" | "gamification";
  components: any[];
  settings: any;
}

interface FunnelCanvasProps {
  step: FunnelStep;
}

const FunnelCanvas = ({ step }: FunnelCanvasProps) => {
  const [components, setComponents] = useState<any[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<any>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const componentData = JSON.parse(e.dataTransfer.getData("application/json"));
    
    const newComponent = {
      id: Date.now().toString(),
      type: componentData.id,
      name: componentData.name,
      properties: {},
      position: { x: 0, y: 0 }
    };

    setComponents([...components, newComponent]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const removeComponent = (componentId: string) => {
    setComponents(components.filter(comp => comp.id !== componentId));
    if (selectedComponent?.id === componentId) {
      setSelectedComponent(null);
    }
  };

  const renderComponent = (component: any) => {
    switch (component.type) {
      case "recompensa":
        return <GamificationComponents.RewardDisplay value={87.0} />;
      case "icones-animados":
        return <GamificationComponents.AnimatedIcons />;
      case "pessoas-online":
        return <GamificationComponents.OnlineUsers count={45} />;
      case "progress-bar":
        return <GamificationComponents.ProgressBar progress={30} />;
      case "botao":
        return (
          <Button className="bg-gradient-primary">
            {component.properties.text || "Clique Aqui"}
          </Button>
        );
      case "texto":
        return (
          <div className="p-4">
            <p>{component.properties.content || "Texto de exemplo"}</p>
          </div>
        );
      default:
        return (
          <div className="p-4 border-2 border-dashed border-border rounded-lg text-center text-muted-foreground">
            Componente: {component.name}
          </div>
        );
    }
  };

  return (
    <div className="h-full relative">
      {/* Canvas Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">{step?.name || "Nova Etapa"}</h2>
        <p className="text-muted-foreground">Arraste componentes da barra lateral para construir sua página</p>
      </div>

      {/* Drop Zone */}
      <div
        className="min-h-[600px] border-2 border-dashed border-border rounded-lg p-6 bg-white"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {components.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <Plus className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Comece arrastando um componente</p>
              <p className="text-sm">Escolha da barra lateral e solte aqui para construir sua página</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {components.map((component) => (
              <Card
                key={component.id}
                className={`relative group cursor-pointer transition-all ${
                  selectedComponent?.id === component.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedComponent(component)}
              >
                <CardContent className="p-0">
                  {/* Component Controls */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedComponent(component);
                      }}
                    >
                      <Settings className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-6 w-6 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeComponent(component.id);
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>

                  {/* Component Content */}
                  {renderComponent(component)}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FunnelCanvas;