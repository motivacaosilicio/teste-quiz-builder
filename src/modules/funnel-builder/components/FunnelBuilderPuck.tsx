import React, { useState, useEffect } from 'react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BuilderHeader from './header/BuilderHeader';
import StepManager from './steps/StepManager';
import MauticConfigPanel from './mautic/MauticConfigPanel';
import useFunnelBuilderExtended from '../hooks/useFunnelBuilderExtended';
import { useNavigate, useParams } from 'react-router-dom';
import { publishFunnelApi } from '../api/funnelApi';
import PuckWrapper from './puck/PuckWrapper';

const FunnelBuilderPuck: React.FC = () => {
  const navigate = useNavigate();
  const { id: funnelId } = useParams();
  
  const {
    currentStep,
    setCurrentStep,
    steps,
    addStep,
    updateStep,
    getCurrentStepData,
    saveFunnel,
    isDirty,
    funnel
  } = useFunnelBuilderExtended(funnelId);

  // Auto-save as draft when components change
  useEffect(() => {
    if (isDirty && steps.length > 0) {
      const autoSaveTimer = setTimeout(() => {
        saveFunnel(true); // Save as draft
      }, 2000); // Auto-save after 2 seconds of inactivity

      return () => clearTimeout(autoSaveTimer);
    }
  }, [isDirty, steps, saveFunnel]);

  const handleSave = async () => {
    await saveFunnel(false); // Save as final version
  };

  const handlePreview = async () => {
    await saveFunnel(true); // Save as draft first
    if (funnel?.id) {
      window.open(`/preview/${funnel.id}`, '_blank');
    } else {
      window.open('/funnel-preview', '_blank');
    }
  };

  const handlePublish = async () => {
    await saveFunnel(false); // Save final version
    if (funnel?.id) {
      const response = await publishFunnelApi({
        funnelId: funnel.id,
        domain: funnel.settings?.domain
      });
      
      if (response.success) {
        // Copy URL to clipboard and show success message
        navigator.clipboard.writeText(response.url);
      }
    }
  };

  const currentStepData = getCurrentStepData();

  if (!currentStepData) {
    return (
      <div className="min-h-screen h-full flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Nenhuma etapa encontrada</h2>
          <button 
            onClick={() => addStep()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Criar primeira etapa
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen h-full flex flex-col bg-background">
      <BuilderHeader
        onSave={handleSave}
        onPreview={handlePreview}
        onPublish={handlePublish}
        isDirty={isDirty}
        funnelName={funnel?.name || 'Novo Funil'}
      />
      
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* Sidebar com abas */}
          <ResizablePanel defaultSize={20} minSize={15} maxSize={35}>
            <div className="h-full flex flex-col border-r">
              <Tabs defaultValue="steps" className="h-full flex flex-col">
                <div className="p-4 border-b">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="steps">Etapas</TabsTrigger>
                    <TabsTrigger value="mautic">Mautic</TabsTrigger>
                  </TabsList>
                </div>
                
                <div className="flex-1 overflow-auto">
                  <TabsContent value="steps" className="p-4 m-0 h-full">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-4">Etapas do Funil</h3>
                        <StepManager 
                          steps={steps}
                          currentStep={currentStep}
                          onAddStep={() => addStep()}
                          onSetCurrentStep={setCurrentStep}
                        />
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-2">
                          <strong>Etapa atual:</strong> {currentStepData.name}
                        </p>
                        <p className="mb-2">
                          <strong>Componentes:</strong> {currentStepData.components.length}
                        </p>
                        <div className="mt-4 p-3 bg-muted rounded-lg">
                          <h4 className="font-medium mb-2">Como usar:</h4>
                          <ul className="text-xs space-y-1">
                            <li>• Arraste componentes da barra lateral</li>
                            <li>• Clique duas vezes para adicionar</li>
                            <li>• Use as configurações à direita</li>
                            <li>• Reordene arrastando na área central</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="mautic" className="p-4 m-0 h-full">
                    <MauticConfigPanel 
                      funnelId={funnelId || 'default'}
                      onConfigChange={(config) => {
                        console.log('Configuração do Mautic atualizada:', config);
                      }}
                    />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </ResizablePanel>

          <ResizableHandle />

          {/* Área principal com Puck Editor */}
          <ResizablePanel defaultSize={80} minSize={50}>
            <div className="h-full">
              <PuckWrapper
                step={currentStepData}
                onUpdateStep={updateStep}
              />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default FunnelBuilderPuck;

