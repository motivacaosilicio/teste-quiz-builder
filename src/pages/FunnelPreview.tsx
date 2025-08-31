import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFunnelBuilder, ComponentInstance } from "@/modules/funnel-builder";
import * as GamificationComponents from "@/components/gamification/GamificationComponents";
import { FormField, FormTextarea, HeightWeightSelector } from "@/components/forms/FormComponents";
import * as AdvancedComponents from "@/components/forms/AdvancedFormComponents";

const FunnelPreview = () => {
  const { funnel } = useFunnelBuilder();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const steps = funnel?.steps || [];
  
  const currentStep = steps[currentStepIndex];

  const goToStep = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < steps.length) {
      setCurrentStepIndex(stepIndex);
    }
  };

  const renderComponent = (component: ComponentInstance) => {
    const style = {
      margin: component.properties.margin || '0px',
      padding: component.properties.padding || '0px',
      borderRadius: component.properties.borderRadius || '0px'
    };

    const componentElement = (() => {
      switch (component.type) {
        case 'recompensa':
          return (
            <GamificationComponents.RewardDisplay
              value={component.properties.value || 50}
              currency={component.properties.currency || 'R$'}
            />
          );
        case 'icones-animados':
          return (
            <GamificationComponents.AnimatedIcons
              icons={component.properties.icons || [
                { icon: '🎯', text: 'Foco', color: '#3B82F6' },
                { icon: '⚡', text: 'Energia', color: '#F59E0B' },
                { icon: '🏆', text: 'Vitória', color: '#10B981' },
              ]}
            />
          );
        case 'pessoas-online':
          return (
            <GamificationComponents.OnlineUsers
              count={component.properties.count || 45}
              minCount={component.properties.minCount || 30}
              maxCount={component.properties.maxCount || 60}
              updateInterval={component.properties.updateInterval || 3000}
            />
          );
        case 'progress-bar':
          return (
            <GamificationComponents.ProgressBar
              progress={component.properties.progress || 25}
              step={component.properties.step || 1}
              totalSteps={component.properties.totalSteps || 4}
              showPercentage={component.properties.showPercentage || true}
            />
          );
        case 'medalhas':
          return (
            <GamificationComponents.AchievementBadge
              badges={[{
                title: component.properties.title || 'Conquista',
                description: component.properties.description || 'Descrição da conquista',
                unlocked: component.properties.unlocked || false,
                icon: component.properties.icon || '🏆'
              }]}
            />
          );
        case 'pontuacao':
          return (
            <GamificationComponents.ScoreDisplay
              score={component.properties.score || 0}
              maxScore={component.properties.maxScore || 1000}
              label={component.properties.label || 'Pontuação'}
            />
          );
        case 'cartoes-beneficios':
          return (
            <GamificationComponents.BenefitCards
              cards={component.properties.cards || []}
            />
          );
        case 'botao':
          return (
            <Button 
              className="w-full" 
              variant={component.properties.variant || 'default'}
              size={component.properties.size || 'lg'}
            >
              {component.properties.text || 'Botão'}
            </Button>
          );
        case 'texto':
          return (
            <div 
              style={{
                fontSize: component.properties.fontSize || '16px',
                textAlign: component.properties.textAlign || 'left',
                fontWeight: component.properties.fontWeight || 'normal'
              }}
            >
              {component.properties.content || 'Texto'}
            </div>
          );
        case 'campo-texto':
        case 'email':
        case 'telefone':
        case 'numero':
          return (
            <FormField
              label={component.properties.label || 'Campo'}
              placeholder={component.properties.placeholder || 'Digite aqui...'}
              required={component.properties.required || false}
              type={component.properties.type || 'text'}
            />
          );
        case 'textarea':
          return (
            <FormTextarea
              label={component.properties.label || 'Mensagem'}
              placeholder={component.properties.placeholder || 'Digite sua mensagem...'}
              required={component.properties.required || false}
              rows={component.properties.rows || 4}
              maxLength={component.properties.maxLength || 200}
            />
          );
        case 'data':
          return (
            <FormField
              label={component.properties.label || 'Data'}
              placeholder={component.properties.placeholder || 'Insira uma data...'}
              required={component.properties.required || false}
              type="date"
            />
          );
        case 'altura':
        case 'peso':
          return (
            <HeightWeightSelector
              unit={component.properties.unit || (component.type === 'altura' ? 'cm' : 'kg')}
              value={component.properties.value || (component.type === 'altura' ? 180 : 70)}
              min={component.properties.min || (component.type === 'altura' ? 140 : 40)}
              max={component.properties.max || (component.type === 'altura' ? 220 : 150)}
              alternativeUnit={component.type === 'altura' ? 'pol' : 'lb'}
            />
          );
        case 'imagem':
          return (
            <div className="w-full">
              {component.properties.src ? (
                <img
                  src={component.properties.src}
                  alt={component.properties.alt || 'Imagem'}
                  style={{
                    width: component.properties.width || '100%',
                    height: component.properties.height || 'auto'
                  }}
                  className="rounded"
                />
              ) : (
                <div className="w-full h-32 bg-gray-200 rounded flex items-center justify-center text-gray-500">
                  Imagem não configurada
                </div>
              )}
            </div>
          );
        case 'video':
          return (
            <div className="w-full">
              {component.properties.src ? (
                <video
                  src={component.properties.src}
                  controls={component.properties.controls || true}
                  autoPlay={component.properties.autoplay || false}
                  style={{ width: component.properties.width || '100%' }}
                  className="rounded"
                />
              ) : (
                <div className="w-full h-32 bg-gray-200 rounded flex items-center justify-center text-gray-500">
                  Vídeo não configurado
                </div>
              )}
            </div>
          );
        case 'audio':
          return (
            <AdvancedComponents.Audio
              src={component.properties.src || ''}
              title={component.properties.title || 'Áudio'}
            />
          );
        case 'opcoes':
          return (
            <Card key={component.id} className="mb-4">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{component.properties.question || 'Opções'}</h3>
                <div className="space-y-2">
                  {component.properties.options?.map((option: string, index: number) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => {
                        setFormData({...formData, [component.id]: option});
                        const targetStep = component.properties.targetSteps?.[index] || currentStepIndex + 1;
                        goToStep(targetStep);
                      }}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        case 'multipla-escolha':
          return (
            <Card key={component.id} className="mb-4">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{component.properties.question || 'Múltipla escolha'}</h3>
                <div className="space-y-2 mb-4">
                  {component.properties.options?.map((option: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`${component.id}-${index}`}
                        onChange={(e) => {
                          const current = formData[component.id] || [];
                          const updated = e.target.checked 
                            ? [...current, option]
                            : current.filter((item: string) => item !== option);
                          setFormData({...formData, [component.id]: updated});
                        }}
                      />
                      <label htmlFor={`${component.id}-${index}`} className="text-sm">
                        {option}
                      </label>
                    </div>
                  ))}
                </div>
                <Button
                  onClick={() => {
                    const targetStep = component.properties.targetStep || currentStepIndex + 1;
                    goToStep(targetStep);
                  }}
                  disabled={!formData[component.id]?.length}
                  className="w-full"
                >
                  Continuar
                </Button>
              </CardContent>
            </Card>
          );
        case 'escolha-unica':
          return (
            <Card key={component.id} className="mb-4">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{component.properties.question || 'Escolha única'}</h3>
                <div className="space-y-2">
                  {component.properties.options?.map((option: string, index: number) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => {
                        setFormData({...formData, [component.id]: option});
                        const targetStep = component.properties.targetSteps?.[index] || currentStepIndex + 1;
                        goToStep(targetStep);
                      }}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        case 'sim-nao':
          return (
            <Card key={component.id} className="mb-4">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{component.properties.question || 'Pergunta Sim/Não'}</h3>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setFormData({...formData, [component.id]: 'sim'});
                      const targetStep = component.properties.yesTargetStep || currentStepIndex + 1;
                      goToStep(targetStep);
                    }}
                  >
                    Sim
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setFormData({...formData, [component.id]: 'não'});
                      const targetStep = component.properties.noTargetStep || currentStepIndex + 1;
                      goToStep(targetStep);
                    }}
                  >
                    Não
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        case 'video-resposta':
          return (
            <AdvancedComponents.VideoResponse
              placeholder={component.properties.placeholder || 'Grave sua resposta em vídeo'}
            />
          );
        case 'alerta':
          return (
            <AdvancedComponents.Alert
              title={component.properties.title || 'Alerta'}
              message={component.properties.message || 'Esta é uma mensagem de alerta importante!'}
              type={component.properties.type || 'warning'}
            />
          );
        case 'notificacao':
          return (
            <AdvancedComponents.Notification
              title={component.properties.title || 'Notificação'}
              message={component.properties.message || 'Você tem uma nova notificação'}
              time={component.properties.time || 'Agora'}
            />
          );
        case 'timer':
          return (
            <AdvancedComponents.Timer
              time={component.properties.time || 300}
              label={component.properties.label || 'Tempo restante'}
            />
          );
        case 'loading':
          return (
            <AdvancedComponents.Loading
              message={component.properties.message || 'Carregando...'}
            />
          );
        case 'nivel':
          return (
            <AdvancedComponents.Level
              currentLevel={component.properties.currentLevel || 1}
              maxLevel={component.properties.maxLevel || 10}
              experience={component.properties.experience || 75}
              title={component.properties.title || 'Nível Atual'}
            />
          );
        case 'argumentos':
          return (
            <AdvancedComponents.Arguments
              title={component.properties.title || 'Argumentos'}
              points={component.properties.points || ['Ponto 1', 'Ponto 2', 'Ponto 3']}
            />
          );
        case 'depoimentos':
          return (
            <AdvancedComponents.Testimonial
              name={component.properties.name || 'Rafael Nascimento'}
              role={component.properties.role || '@rafael.nascimento'}
              content={component.properties.content || 'A experiência foi excelente do início ao fim.'}
              rating={component.properties.rating || 5}
              avatar={component.properties.avatar || ''}
            />
          );
        case 'faq':
          return (
            <AdvancedComponents.FAQ
              question={component.properties.question || 'Qual a primeira dúvida a ser resolvida?'}
              answer={component.properties.answer || 'Esta é uma resposta de exemplo.'}
            />
          );
        case 'preco':
          return (
            <AdvancedComponents.PriceCard
              title={component.properties.title || 'Plano PRO'}
              price={component.properties.price || '89,90'}
              currency={component.properties.currency || 'R$'}
              period={component.properties.period || 'à vista'}
              discount={component.properties.discount || '10% off'}
            />
          );
        case 'antes-depois':
          return (
            <AdvancedComponents.BeforeAfter
              beforeText={component.properties.beforeText || 'Antes'}
              afterText={component.properties.afterText || 'Depois'}
              beforeImage={component.properties.beforeImage || ''}
              afterImage={component.properties.afterImage || ''}
            />
          );
        case 'carrossel':
          return (
            <AdvancedComponents.Carousel
              items={component.properties.items || ['Item 1', 'Item 2', 'Item 3']}
            />
          );
        case 'metricas':
          return (
            <AdvancedComponents.Metrics
              title={component.properties.title || 'Métricas'}
              value={component.properties.value || '1,234'}
              label={component.properties.label || 'Total de Visualizações'}
              change={component.properties.change || '+12%'}
            />
          );
        case 'graficos':
          return (
            <AdvancedComponents.Chart
              title={component.properties.title || 'Gráfico'}
              type={component.properties.type || 'bar'}
              data={component.properties.data || [30, 45, 60, 75]}
            />
          );
        case 'espaco':
          return (
            <AdvancedComponents.Spacer
              height={component.properties.height || 40}
            />
          );
        case 'script':
          return (
            <AdvancedComponents.ScriptEmbed
              code={component.properties.code || '// Seu código JavaScript aqui'}
            />
          );
        default:
          return (
            <div className="p-4 text-center text-gray-500 border border-dashed border-gray-300 rounded">
              Componente: {component.type}
            </div>
          );
      }
    })();

    return (
      <div style={style}>
        {componentElement}
      </div>
    );
  };

  if (!funnel || steps.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-primary/10 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Nenhum Funil Salvo</h2>
            <p className="text-muted-foreground mb-6">
              Não há funil salvo para visualizar. 
              Vá ao construtor, adicione componentes e clique em "Salvar" para depois visualizar.
            </p>
            <Button onClick={() => window.location.href = '/builder'}>
              Ir para o Construtor
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg border p-8">
          {/* Components */}
          <div className="space-y-6">
            {currentStep?.components?.map((component) => 
              renderComponent(component)
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FunnelPreview;