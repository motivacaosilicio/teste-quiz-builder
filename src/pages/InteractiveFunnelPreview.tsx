import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FunnelSessionProvider, useFunnelSessionContext } from "@/modules/funnel-builder/providers/FunnelSessionProvider";
import { getFunnelApi } from "@/modules/funnel-builder/api/funnelApi";
import { FunnelTemplate, ComponentInstance } from "@/modules/funnel-builder/types";
import { FunctionalComponents } from "@/modules/funnel-builder/components/functional/FunctionalComponents";

const InteractiveFunnelPreviewContent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [funnel, setFunnel] = useState<FunnelTemplate | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const {
    session,
    currentStepIndex,
    answers,
    goToStep,
    nextStep,
    previousStep,
    recordAnswer,
    recordEvent
  } = useFunnelSessionContext();

  useEffect(() => {
    const loadFunnel = async () => {
      try {
        setIsLoading(true);
        let funnelData;
        
        if (id) {
          funnelData = await getFunnelApi(id);
        } else {
          // Try to load from current session or draft
          const draft = localStorage.getItem('funnel-draft');
          if (draft) {
            funnelData = JSON.parse(draft);
          } else {
            throw new Error('Nenhum funil encontrado para preview');
          }
        }
        
        setFunnel(funnelData);
        recordEvent('step_viewed', { action: 'preview_started', funnelId: funnelData.id, stepIndex: 0 });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar funil');
      } finally {
        setIsLoading(false);
      }
    };

    loadFunnel();
  }, [id, recordEvent]);

  const steps = funnel?.steps || [];
  const currentStep = steps[currentStepIndex];

  const renderComponent = (component: ComponentInstance) => {
    // Use functional components that handle interactions
    return (
      <div key={component.id} className="mb-4">
        <FunctionalComponents.ComponentRenderer 
          component={component}
          onInteraction={(data) => {
            recordAnswer(component.id, data);
            recordEvent('component_interacted', {
              componentId: component.id,
              componentType: component.type,
              data
            });
          }}
        />
      </div>
    );
  };

  const handleNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      nextStep();
      recordEvent('step_completed', { 
        stepIndex: currentStepIndex,
        stepId: currentStep?.id 
      });
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      previousStep();
      recordEvent('step_viewed', { 
        stepIndex: currentStepIndex,
        stepId: currentStep?.id 
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Carregando preview...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-2">Erro ao carregar</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={() => navigate('/dashboard')}>
              Voltar ao Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!funnel || !currentStep) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-2">Funil vazio</h2>
            <p className="text-muted-foreground mb-4">
              Este funil não possui etapas ou componentes configurados.
            </p>
            <Button onClick={() => navigate('/dashboard')}>
              Voltar ao Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-lg font-semibold">{funnel.name}</h1>
              <p className="text-sm text-muted-foreground">
                Etapa {currentStepIndex + 1} de {steps.length}: {currentStep.name}
              </p>
            </div>
          </div>
          
          {/* Progress indicator */}
          <div className="flex items-center gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-8 rounded-full transition-colors ${
                  index <= currentStepIndex ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {currentStep.components.map(renderComponent)}
        </div>
        
        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePreviousStep}
            disabled={currentStepIndex === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Anterior
          </Button>
          
          <Button
            onClick={handleNextStep}
            disabled={currentStepIndex === steps.length - 1}
          >
            Próximo
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Debug info in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-black/80 text-white p-4 rounded-lg text-xs max-w-xs">
          <p><strong>Respostas:</strong> {Object.keys(answers).length}</p>
          <p><strong>Eventos:</strong> {session?.events.length ?? 0}</p>
          <p><strong>Etapa atual:</strong> {currentStepIndex + 1}/{steps.length}</p>
        </div>
      )}
    </div>
  );
};

const InteractiveFunnelPreview = () => {
  return (
    <FunnelSessionProvider>
      <InteractiveFunnelPreviewContent />
    </FunnelSessionProvider>
  );
};

export default InteractiveFunnelPreview;