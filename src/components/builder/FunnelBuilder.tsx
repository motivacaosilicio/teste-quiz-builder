import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus,
  Eye,
  Save,
  Settings,
  Palette,
  Users,
  BarChart3,
  Workflow,
  Type,
  Image as ImageIcon,
  Play,
  Gamepad2,
  Gift,
  Sparkles,
  Timer,
  Target
} from "lucide-react";
import ComponentToolbar from "./ComponentToolbar";
import FunnelCanvas from "./FunnelCanvas";
import PropertiesPanel from "./PropertiesPanel";

interface FunnelStep {
  id: string;
  name: string;
  type: "quiz" | "form" | "content" | "gamification";
  components: any[];
  settings: any;
}

const FunnelBuilder = () => {
  const [selectedComponent, setSelectedComponent] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeTab, setActiveTab] = useState("constructor");
  const [steps, setSteps] = useState<FunnelStep[]>([
    {
      id: "1",
      name: "Primeira Pergunta",
      type: "quiz",
      components: [],
      settings: {}
    }
  ]);

  const componentCategories = [
    {
      id: "form",
      name: "Formulário",
      icon: Type,
      components: [
        { id: "campo", name: "Campo", icon: Type },
        { id: "email", name: "Email", icon: Type },
        { id: "telefone", name: "Telefone", icon: Type },
        { id: "botao", name: "Botão", icon: Type },
        { id: "numero", name: "Número", icon: Type },
        { id: "textarea", name: "Textarea", icon: Type },
        { id: "data", name: "Data", icon: Type },
        { id: "altura", name: "Altura", icon: Type },
        { id: "peso", name: "Peso", icon: Type }
      ]
    },
    {
      id: "options",
      name: "Opções",
      icon: Target,
      components: [
        { id: "opcoes", name: "Opções", icon: Target },
        { id: "multipla-escolha", name: "Múltipla Escolha", icon: Target },
        { id: "escolha-unica", name: "Escolha Única", icon: Target },
        { id: "sim-nao", name: "Sim/Não", icon: Target }
      ]
    },
    {
      id: "media",
      name: "Mídia",
      icon: ImageIcon,
      components: [
        { id: "video-resposta", name: "Vídeo Resposta", icon: Play },
        { id: "texto", name: "Texto", icon: Type },
        { id: "imagem", name: "Imagem", icon: ImageIcon },
        { id: "video", name: "Vídeo", icon: Play },
        { id: "audio", name: "Áudio", icon: Play }
      ]
    },
    {
      id: "interactive",
      name: "Interativo",
      icon: Sparkles,
      components: [
        { id: "alerta", name: "Alerta", icon: Sparkles },
        { id: "notificacao", name: "Notificação", icon: Sparkles },
        { id: "timer", name: "Timer", icon: Timer },
        { id: "loading", name: "Loading", icon: Sparkles },
        { id: "nivel", name: "Nível", icon: BarChart3 }
      ]
    },
    {
      id: "content",
      name: "Conteúdo",
      icon: BarChart3,
      components: [
        { id: "argumentos", name: "Argumentos", icon: Type },
        { id: "depoimentos", name: "Depoimentos", icon: Users },
        { id: "faq", name: "FAQ", icon: Type },
        { id: "preco", name: "Preço", icon: BarChart3 },
        { id: "antes-depois", name: "Antes/Depois", icon: ImageIcon },
        { id: "carrossel", name: "Carrossel", icon: ImageIcon },
        { id: "metricas", name: "Métricas", icon: BarChart3 },
        { id: "graficos", name: "Gráficos", icon: BarChart3 },
        { id: "espaco", name: "Espaço", icon: Type },
        { id: "script", name: "Script", icon: Type }
      ]
    },
    {
      id: "gamification",
      name: "Gamificação",
      icon: Gamepad2,
      components: [
        { id: "recompensa", name: "Recompensa", icon: Gift },
        { id: "icones-animados", name: "Ícones Animados", icon: Sparkles },
        { id: "pessoas-online", name: "Pessoas Online", icon: Users },
        { id: "progress-bar", name: "Barra de Progresso", icon: BarChart3 },
        { id: "medalhas", name: "Medalhas", icon: Gift },
        { id: "pontuacao", name: "Pontuação", icon: Target }
      ]
    }
  ];

  const addStep = () => {
    const newStep: FunnelStep = {
      id: (steps.length + 1).toString(),
      name: `Etapa ${steps.length + 1}`,
      type: "quiz",
      components: [],
      settings: {}
    };
    setSteps([...steps, newStep]);
    setCurrentStep(steps.length);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold">Construtor de Funil</h1>
            <Badge variant="outline">Etapa {currentStep + 1} de {steps.length}</Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Salvar
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Visualizar
            </Button>
            <Button className="bg-gradient-primary">
              Publicar
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar with Tabs */}
        <div className="w-80 bg-white border-r border-border overflow-y-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
            <TabsList className="grid w-full grid-cols-5 p-1 m-2">
              <TabsTrigger value="constructor" className="text-xs">
                <Plus className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="flow" className="text-xs">
                <Workflow className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="design" className="text-xs">
                <Palette className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="leads" className="text-xs">
                <Users className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-xs">
                <Settings className="w-3 h-3" />
              </TabsTrigger>
            </TabsList>

            <TabsContent value="constructor" className="p-4 space-y-4">
              <ComponentToolbar categories={componentCategories} />
            </TabsContent>

            <TabsContent value="flow" className="p-4">
              <div className="space-y-4">
                <h3 className="font-semibold">Fluxo do Funil</h3>
                <div className="space-y-2">
                  {steps.map((step, index) => (
                    <Card 
                      key={step.id}
                      className={`cursor-pointer transition-all ${
                        currentStep === index ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => setCurrentStep(index)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{step.name}</span>
                          <Badge variant="outline">{step.type}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={addStep}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Etapa
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="design" className="p-4">
              <div className="space-y-4">
                <h3 className="font-semibold">Personalização</h3>
                <div className="space-y-2">
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-sm">Cores e Tema</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-sm">Fontes</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-sm">Layout</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="leads" className="p-4">
              <div className="space-y-4">
                <h3 className="font-semibold">Leads</h3>
                <Card>
                  <CardContent className="p-3">
                    <p className="text-sm">Nenhum lead ainda</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="p-4">
              <div className="space-y-4">
                <h3 className="font-semibold">Configurações</h3>
                <div className="space-y-2">
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-sm">Geral</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-sm">Pixel/Scripts</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-sm">SEO</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <p className="text-sm">Webhook</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 flex">
          <div className="flex-1 bg-gradient-to-br from-slate-50 to-blue-50 p-6 overflow-y-auto">
            <FunnelCanvas step={steps[currentStep]} />
          </div>
          
          {/* Properties Panel */}
          <div className="w-80 bg-white border-l border-border overflow-y-auto">
            <PropertiesPanel 
              selectedComponent={selectedComponent}
              onUpdateComponent={(componentId: string, updates: any) => {
                // Implementar lógica de atualização do componente
                console.log('Updating component:', componentId, updates);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FunnelBuilder;