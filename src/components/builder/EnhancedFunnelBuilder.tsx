import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Save, Eye, Send, Settings, BarChart3, Trophy, FileText, MousePointer, Gift, Star, Users, Award, Target, Type, Image, Video, Mouse, FormInput, HelpCircle, Layers3, Sliders, Palette, BarChart, Cog, Smartphone, Share2 } from "lucide-react";
import { useFunnelBuilder } from "@/modules/funnel-builder";
import EnhancedFunnelCanvas from "./EnhancedFunnelCanvas";
import EnhancedPropertiesPanel from "./EnhancedPropertiesPanel";
import ComponentToolbar from "./ComponentToolbar";
import { useNavigate } from "react-router-dom";

const EnhancedFunnelBuilder = () => {
  const navigate = useNavigate();
  const {
    currentStep,
    setCurrentStep,
    selectedComponent,
    setSelectedComponent,
    steps,
    addComponent,
    updateComponent,
    duplicateComponent,
    removeComponent,
    reorderComponents,
    addStep,
    saveFunnel,
    funnel
  } = useFunnelBuilder();

  const [activeTab, setActiveTab] = useState('constructor');

  const handleSave = async () => {
    try {
      await saveFunnel();
      console.log('Funil salvo com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar funil:', error);
    }
  };

  const handlePreview = () => {
    handleSave();
    window.open('/funnel-preview', '_blank');
  };

  const handlePublish = async () => {
    try {
      await saveFunnel(false); // false = não é rascunho
      console.log('Funil publicado com sucesso!');
    } catch (error) {
      console.error('Erro ao publicar funil:', error);
    }
  };

  const componentCategories = [
    {
      id: 'gamification',
      name: 'Gamificação',
      icon: Trophy,
      components: [
        { id: 'options', name: 'Opções', icon: MousePointer },
        { id: 'weight', name: 'Peso', icon: BarChart3 },
        { id: 'progress-bar', name: 'Barra de Progresso', icon: BarChart },
      ]
    },
    {
      id: 'form',
      name: 'Formulário',
      icon: FileText,
      components: [
        { id: 'input', name: 'Campo de Texto', icon: FormInput },
        { id: 'email-input', name: 'Email', icon: FormInput },
        { id: 'phone-input', name: 'Telefone', icon: FormInput },
        { id: 'textarea', name: 'Área de Texto', icon: FileText },
        { id: 'select', name: 'Seleção', icon: FormInput },
        { id: 'checkbox', name: 'Checkbox', icon: FormInput },
        { id: 'radio', name: 'Radio', icon: FormInput },
      ]
    },
    {
      id: 'media',
      name: 'Mídia',
      icon: Image,
      components: [
        { id: 'image', name: 'Imagem', icon: Image },
        { id: 'video', name: 'Vídeo', icon: Video },
      ]
    },
    {
      id: 'content',
      name: 'Conteúdo',
      icon: Type,
      components: [
        { id: 'text', name: 'Texto', icon: Type },
        { id: 'heading', name: 'Título', icon: Type },
        { id: 'button', name: 'Botão', icon: Mouse },
      ]
    },
    {
      id: 'layout',
      name: 'Layout',
      icon: Layers3,
      components: [
        { id: 'spacer', name: 'Espaçador', icon: Layers3 },
        { id: 'divider', name: 'Divisor', icon: Layers3 },
      ]
    },
  ];

  const getCurrentStepData = () => {
    return steps.find(step => step.id === currentStep) || null;
  };

  const currentStepData = getCurrentStepData();
  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'constructor':
        return (
          <div className="p-4">
            <div className="space-y-6">
              {/* Step Management */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Etapas do Funil</h3>
                  <Button size="sm" onClick={() => addStep()}>
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar
                  </Button>
                </div>
                <div className="space-y-2">
                  {steps.map((step, index) => (
                    <Card
                      key={step.id}
                      className={`cursor-pointer transition-colors ${
                        currentStep === step.id ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => setCurrentStep(step.id)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Badge variant="secondary">{index + 1}</Badge>
                            <span className="text-sm font-medium">{step.name}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {step.components.length} comp.
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Component Toolbar */}
              <div>
                <h3 className="font-semibold mb-3">Componentes</h3>
                <ComponentToolbar categories={componentCategories} />
              </div>
            </div>
          </div>
        );
      
      case 'design':
        return (
          <div className="p-4">
            <h3 className="font-semibold mb-4">Design Global</h3>
            <p className="text-sm text-muted-foreground">Configure cores, fontes e estilos globais.</p>
          </div>
        );
      
      case 'leads':
        return (
          <div className="p-4">
            <h3 className="font-semibold mb-4">Configurações de Leads</h3>
            <p className="text-sm text-muted-foreground">Configure integração e captura de leads.</p>
          </div>
        );
      
      case 'settings':
        return (
          <div className="p-4">
            <h3 className="font-semibold mb-4">Configurações Gerais</h3>
            <p className="text-sm text-muted-foreground">Configure SEO, domínio e outras configurações.</p>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Main Content - Full height layout */}
      <div className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 0px)' }}>
        {/* Left Sidebar */}
        <div className="w-80 border-r bg-muted/30 overflow-y-auto flex flex-col">
          {/* Header inside sidebar */}
          <div className="border-b bg-background p-4 flex-shrink-0">
            <h1 className="text-xl font-bold mb-4">Construtor de Funis</h1>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 text-xs">
                <TabsTrigger value="constructor" className="text-xs">Construtor</TabsTrigger>
                <TabsTrigger value="design" className="text-xs">Design</TabsTrigger>
                <TabsTrigger value="leads" className="text-xs">Leads</TabsTrigger>
                <TabsTrigger value="settings" className="text-xs">Config</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          
          {/* Tab content */}
          <div className="flex-1 overflow-y-auto">
            {renderTabContent()}
          </div>
          
          {/* Action buttons at bottom */}
          <div className="border-t p-4 bg-background flex-shrink-0">
            <div className="flex flex-col space-y-2">
              <Button variant="outline" size="sm" onClick={handlePreview} className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Visualizar
              </Button>
              <Button variant="outline" size="sm" onClick={handleSave} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Salvar
              </Button>
              <Button size="sm" onClick={handlePublish} className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Publicar
              </Button>
            </div>
          </div>
        </div>

        {/* Canvas - Full height */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50" style={{ height: '100vh' }}>
          {currentStepData && (
            <EnhancedFunnelCanvas
              step={currentStepData}
              selectedComponent={selectedComponent}
              onSelectComponent={setSelectedComponent}
              onAddComponent={(type: string, name: string) => addComponent(type as any)}
              onDuplicateComponent={duplicateComponent}
              onRemoveComponent={removeComponent}
              onReorderComponents={reorderComponents}
            />
          )}
        </div>

        {/* Right Properties Panel - Full height */}
        <div className="w-80 border-l bg-muted/30 overflow-y-auto" style={{ height: '100vh' }}>
          <EnhancedPropertiesPanel
            component={selectedComponent}
            onUpdateComponent={(componentId: string, properties: Record<string, any>) => {
              console.log('Update component called:', componentId, properties);
              updateComponent(componentId, { properties });
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default EnhancedFunnelBuilder;