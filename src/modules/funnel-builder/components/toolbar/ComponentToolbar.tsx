import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronDown, ChevronRight } from "lucide-react";

interface Component {
  id: string;
  name: string;
  icon: any;
}

interface ComponentCategory {
  id: string;
  name: string;
  icon: any;
  components: Component[];
}

interface ComponentToolbarProps {
  categories: ComponentCategory[];
}

const ComponentToolbar = ({ categories }: ComponentToolbarProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["form", "gamification"]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const filteredCategories = categories.map(category => ({
    ...category,
    components: category.components.filter(component =>
      component.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.components.length > 0);

  const handleDragStart = (e: React.DragEvent, component: Component) => {
    e.dataTransfer.setData("application/json", JSON.stringify(component));
  };

  const handleDoubleClick = (component: Component) => {
    // Trigger the same action as drag and drop
    const canvas = document.querySelector('[data-canvas="true"]');
    if (canvas) {
      const event = new CustomEvent('addComponent', { 
        detail: component 
      });
      canvas.dispatchEvent(event);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 p-4 border-b">
        <h3 className="font-semibold mb-3">Componentes</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Buscar componentes..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredCategories.map((category) => (
          <div key={category.id}>
            <Button
              variant="ghost"
              className="w-full justify-between p-2 h-auto"
              onClick={() => toggleCategory(category.id)}
            >
              <div className="flex items-center space-x-2">
                {typeof category.icon === 'string' ? (
                  <span className="text-lg">{category.icon}</span>
                ) : (
                  <category.icon className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">{category.name}</span>
                <Badge variant="outline" className="ml-auto text-xs">
                  {category.components.length}
                </Badge>
              </div>
              {expandedCategories.includes(category.id) ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </Button>
            
            {expandedCategories.includes(category.id) && (
              <div className="ml-2 space-y-1">
                {category.components.map((component) => (
                  <Card
                    key={component.id}
                    className="cursor-move hover:shadow-md transition-shadow border-dashed select-none"
                    draggable
                    onDragStart={(e) => handleDragStart(e, component)}
                    onDoubleClick={() => handleDoubleClick(component)}
                    title="Arraste ou clique duas vezes para adicionar"
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center space-x-2">
                        {typeof component.icon === 'string' ? (
                          <span className="text-base">{component.icon}</span>
                        ) : (
                          <component.icon className="w-4 h-4 text-muted-foreground" />
                        )}
                        <span className="text-sm">{component.name}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComponentToolbar;