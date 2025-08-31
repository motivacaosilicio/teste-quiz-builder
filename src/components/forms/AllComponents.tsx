
import React from 'react';
import { ComponentInstance } from '@/modules/funnel-builder/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, Volume2, VolumeX, Upload } from 'lucide-react';

// Importar componentes de gamificação
import {
  RewardComponent,
  AnimatedIconsComponent,
  OnlineUsersComponent,
  ProgressBarComponent,
  BadgesComponent,
  ScoreComponent,
  BenefitCardsComponent,
  LevelComponent
} from '../gamification/GamificationComponents';

// Importar componentes funcionais
import { functionalComponents } from '@/modules/funnel-builder/components/functional/FunctionalComponents';

interface ComponentRendererProps {
  component: ComponentInstance;
  isPreview?: boolean;
}

const ComponentRenderer: React.FC<ComponentRendererProps> = ({ component, isPreview = false }) => {
  const { type, properties } = component;

  const renderComponent = () => {
    // Check if we have a functional component for this type
    const FunctionalComponent = functionalComponents[type];
    if (FunctionalComponent) {
      return <FunctionalComponent component={component} isPreview={isPreview} />;
    }
    switch (type) {
      // Form components
      case 'campo':
      case 'campo-texto':
      case 'input':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <Input
              placeholder={properties.placeholder || 'Digite aqui...'}
              required={properties.required}
              maxLength={properties.maxLength}
              className="w-full"
            />
          </div>
        );

      case 'email':
      case 'email-input':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <Input
              type="email"
              placeholder={properties.placeholder || 'seu@email.com'}
              required={properties.required}
              className="w-full"
            />
          </div>
        );

      case 'telefone':
      case 'phone':
      case 'phone-input':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <Input
              type="tel"
              placeholder={properties.placeholder || '(11) 99999-9999'}
              required={properties.required}
              className="w-full"
            />
          </div>
        );

      case 'botao':
      case 'button':
        return (
          <Button 
            variant={properties.variant || 'default'}
            size={properties.size || 'default'}
            className="w-full"
          >
            {properties.text || 'Clique aqui'}
          </Button>
        );

      case 'numero':
      case 'number':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <Input
              type="number"
              min={properties.min}
              max={properties.max}
              step={properties.step}
              placeholder={properties.placeholder || '0'}
              className="w-full"
            />
          </div>
        );

      case 'textarea':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <Textarea
              placeholder={properties.placeholder || 'Digite sua mensagem...'}
              rows={properties.rows || 4}
              className="w-full"
            />
          </div>
        );

      case 'data':
      case 'date':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <Input
              type="date"
              className="w-full"
            />
          </div>
        );

      case 'altura':
      case 'height':
        return (
          <div className="w-full">
            <label className="block text-sm font-medium mb-2">Altura</label>
            <div className="flex gap-2">
              <Input
                type="number"
                min={properties.min || 50}
                max={properties.max || 250}
                placeholder="170"
                className="flex-1"
              />
              <span className="flex items-center px-3 text-sm border border-input rounded-md bg-muted">
                {properties.unit || 'cm'}
              </span>
            </div>
          </div>
        );

      case 'peso':
      case 'weight':
        return (
          <div className="w-full">
            <label className="block text-sm font-medium mb-2">Peso</label>
            <div className="flex gap-2">
              <Input
                type="number"
                min={properties.min || 20}
                max={properties.max || 300}
                placeholder="70"
                className="flex-1"
              />
              <span className="flex items-center px-3 text-sm border border-input rounded-md bg-muted">
                {properties.unit || 'kg'}
              </span>
            </div>
          </div>
        );

      case 'select':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecione uma opção" />
              </SelectTrigger>
              <SelectContent>
                {(properties.options || ['Opção 1', 'Opção 2', 'Opção 3']).map((option: string, index: number) => (
                  <SelectItem key={index} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );

      case 'file-upload':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-2">{properties.label}</label>
            )}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">
                Clique para fazer upload ou arraste arquivos aqui
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {properties.acceptedTypes || 'PDF, DOC, JPG, PNG até 10MB'}
              </p>
            </div>
          </div>
        );

      // Interactive components
      case 'opcoes':
      case 'options':
        return (
          <div className="w-full space-y-2">
            {properties.label && (
              <label className="block text-sm font-medium mb-3">{properties.label}</label>
            )}
            <div className="grid gap-2">
              {(properties.options || ['Opção 1', 'Opção 2', 'Opção 3']).map((option: string, index: number) => (
                <Button key={index} variant="outline" className="justify-start h-auto p-4 text-left">
                  {option}
                </Button>
              ))}
            </div>
          </div>
        );

      case 'multipla-escolha':
      case 'checkbox':
        return (
          <div className="w-full space-y-2">
            {properties.label && (
              <label className="block text-sm font-medium mb-3">{properties.label}</label>
            )}
            <div className="space-y-3">
              {(properties.options || ['Opção 1', 'Opção 2']).map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <Checkbox id={`checkbox-${index}`} />
                  <label htmlFor={`checkbox-${index}`} className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {option}
                  </label>
                </div>
              ))}
            </div>
          </div>
        );

      case 'escolha-unica':
      case 'radio':
        return (
          <div className="w-full space-y-2">
            {properties.label && (
              <label className="block text-sm font-medium mb-3">{properties.label}</label>
            )}
            <RadioGroup>
              {(properties.options || ['Sim', 'Não', 'Talvez']).map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`radio-${index}`} />
                  <label htmlFor={`radio-${index}`} className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {option}
                  </label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 'sim-nao':
      case 'yes-no':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-3">{properties.label}</label>
            )}
            <div className="flex gap-4">
              <Button variant="outline" className="flex-1 bg-green-50 hover:bg-green-100 border-green-200">
                {properties.yesText || 'Sim'}
              </Button>
              <Button variant="outline" className="flex-1 bg-red-50 hover:bg-red-100 border-red-200">
                {properties.noText || 'Não'}
              </Button>
            </div>
          </div>
        );

      case 'video-resposta':
      case 'video-response':
        return (
          <div className="w-full">
            {properties.label && (
              <label className="block text-sm font-medium mb-3">{properties.label}</label>
            )}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-red-600" />
              </div>
              <p className="text-sm text-gray-600 mb-2">Gravar Resposta em Vídeo</p>
              <Button variant="outline" size="sm">
                Iniciar Gravação
              </Button>
              {properties.videoUrl && (
                <p className="text-xs text-gray-500 mt-2">{properties.videoUrl}</p>
              )}
            </div>
          </div>
        );

      case 'quiz-question':
        return (
          <div className="w-full">
            <h3 className="text-lg font-semibold mb-4">{properties.question || 'Pergunta do Quiz'}</h3>
            <div className="space-y-2">
              {(properties.answers || ['Resposta A', 'Resposta B', 'Resposta C']).map((answer: string, index: number) => (
                <Button key={index} variant="outline" className="w-full justify-start p-4">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center mr-3">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {answer}
                </Button>
              ))}
            </div>
          </div>
        );

      // Media components
      case 'texto':
      case 'text':
        return (
          <div className="w-full">
            <div 
              style={{ 
                fontSize: properties.fontSize || 16,
                fontWeight: properties.fontWeight || 'normal',
                textAlign: properties.textAlign || 'left',
                color: properties.color
              }}
              dangerouslySetInnerHTML={{ 
                __html: properties.content || 'Digite seu texto aqui' 
              }}
            />
          </div>
        );

      case 'heading':
        const HeadingTag = (properties.level || 'h2') as keyof JSX.IntrinsicElements;
        return (
          <div className="w-full">
            <HeadingTag 
              style={{
                fontSize: properties.fontSize,
                fontWeight: properties.fontWeight || 'bold',
                textAlign: properties.textAlign || 'left',
                color: properties.color
              }}
            >
              {properties.content || 'Título'}
            </HeadingTag>
          </div>
        );

      case 'imagem':
      case 'image':
        return (
          <div className="w-full">
            {properties.src ? (
              <img 
                src={properties.src} 
                alt={properties.alt || 'Imagem'} 
                className="w-full h-auto rounded-lg"
                style={{
                  width: properties.width || 'auto',
                  height: properties.height || 'auto'
                }}
              />
            ) : (
              <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
                <div className="w-12 h-12 mx-auto bg-gray-300 rounded mb-2"></div>
                <p className="text-sm text-gray-600">Clique para adicionar imagem</p>
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div className="w-full">
            {properties.src ? (
              <video 
                src={properties.src} 
                controls={properties.controls !== false}
                autoPlay={properties.autoplay}
                loop={properties.loop}
                className="w-full rounded-lg"
                style={{
                  width: properties.width || '100%',
                  height: properties.height || 'auto'
                }}
              />
            ) : (
              <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
                <Play className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">Adicionar vídeo</p>
              </div>
            )}
          </div>
        );

      case 'audio':
        return (
          <div className="w-full">
            {properties.src ? (
              <div className="bg-gray-50 rounded-lg p-4">
                <audio 
                  src={properties.src} 
                  controls={properties.controls !== false}
                  autoPlay={properties.autoplay}
                  className="w-full"
                />
              </div>
            ) : (
              <div className="bg-gray-100 rounded-lg p-6 text-center border-2 border-dashed border-gray-300">
                <Volume2 className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">Adicionar áudio</p>
              </div>
            )}
          </div>
        );

      // Gamification components
      case 'reward':
      case 'recompensa':
        return (
          <RewardComponent
            value={properties.value || 0}
            currency={properties.currency || 'R$'}
            showAnimation={properties.showAnimation}
            title={properties.title || 'Valor Acumulado'}
          />
        );

      case 'animated-icons':
      case 'icones-animados':
        return (
          <AnimatedIconsComponent
            icons={properties.icons}
            bottomText={properties.bottomText}
          />
        );

      case 'online-users':
      case 'pessoas-online':
        return (
          <OnlineUsersComponent
            count={properties.count || 45}
            minCount={properties.minCount || 30}
            maxCount={properties.maxCount || 60}
            updateInterval={properties.updateInterval || 3000}
            text={properties.text || 'pessoas online agora'}
          />
        );

      case 'progress-bar':
        return (
          <ProgressBarComponent
            progress={properties.progress}
            step={properties.step || 1}
            totalSteps={properties.totalSteps || 17}
            showPercentage={properties.showPercentage !== false}
            label={properties.label || 'Progresso'}
          />
        );

      case 'badges':
      case 'medalhas':
        return (
          <BadgesComponent
            badges={properties.badges}
          />
        );

      case 'score':
      case 'pontuacao':
        return (
          <ScoreComponent
            score={properties.score || 0}
            maxScore={properties.maxScore || 100}
            label={properties.label || 'Pontuação Total'}
          />
        );

      case 'benefit-cards':
      case 'cartoes-beneficios':
        return (
          <BenefitCardsComponent
            cards={properties.cards}
          />
        );

      case 'level':
      case 'nivel':
        return (
          <LevelComponent
            currentLevel={properties.currentLevel || 1}
            maxLevel={properties.maxLevel || 10}
            xp={properties.xp || 150}
            xpToNextLevel={properties.xpToNextLevel || 200}
            title={properties.title || 'Seu Nível'}
          />
        );

      // Feedback components
      case 'alerta':
      case 'alert':
        return (
          <Alert className={`w-full ${
            properties.type === 'error' ? 'border-red-200 bg-red-50' :
            properties.type === 'success' ? 'border-green-200 bg-green-50' :
            properties.type === 'warning' ? 'border-yellow-200 bg-yellow-50' :
            'border-blue-200 bg-blue-50'
          }`}>
            <AlertDescription>
              {properties.message || 'Mensagem de alerta'}
            </AlertDescription>
          </Alert>
        );

      case 'notificacao':
      case 'notification':
        return (
          <div className="w-full p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <p className="text-sm text-blue-800">{properties.message || 'Nova notificação'}</p>
            </div>
          </div>
        );

      case 'timer':
      case 'countdown':
        const minutes = Math.floor((properties.duration || 300) / 60);
        const seconds = (properties.duration || 300) % 60;
        return (
          <div className="w-full text-center">
            <div className="bg-red-100 border border-red-300 rounded-lg p-6">
              <div className="text-3xl font-bold text-red-600 mb-2 font-mono">
                {minutes.toString().padStart(2, '0')}:
                {seconds.toString().padStart(2, '0')}
              </div>
              <p className="text-sm text-red-700">{properties.label || 'Tempo restante'}</p>
            </div>
          </div>
        );

      case 'loading':
        return (
          <div className="w-full text-center py-8">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="text-sm text-muted-foreground">{properties.message || 'Carregando...'}</p>
          </div>
        );

      // Content components
      case 'argumentos':
      case 'arguments':
        return (
          <div className="w-full">
            <h3 className="font-semibold mb-4">{properties.title || 'Argumentos'}</h3>
            <div className="space-y-3">
              {(properties.points || ['Ponto 1', 'Ponto 2']).map((point: string, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                  <p className="text-sm leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'depoimentos':
      case 'testimonial':
        return (
          <div className="w-full space-y-4">
            {(properties.testimonials || [{ name: 'Cliente', text: 'Excelente!', avatar: '' }]).map((testimonial: any, index: number) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <p className="text-sm mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      {testimonial.avatar ? (
                        <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full rounded-full" />
                      ) : (
                        <span className="text-sm font-medium">{testimonial.name?.charAt(0)}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-sm font-medium">{testimonial.name}</span>
                      {testimonial.role && (
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 'faq':
        return (
          <div className="w-full space-y-3">
            {(properties.questions || [{ question: 'Pergunta?', answer: 'Resposta.' }]).map((item: any, index: number) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <h4 className="font-medium mb-2">{item.question}</h4>
                  <p className="text-sm text-muted-foreground">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 'preco':
      case 'pricing':
        return (
          <Card className="w-full text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {properties.price || 'R$ 99,90'}
              </div>
              <p className="text-sm text-muted-foreground">{properties.period || 'mensal'}</p>
              {properties.features && (
                <ul className="text-sm mt-4 space-y-1">
                  {properties.features.map((feature: string, index: number) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        );

      case 'antes-depois':
      case 'before-after':
        return (
          <div className="w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="bg-gray-100 rounded-lg p-8 mb-2 min-h-[120px] flex items-center justify-center">
                  {properties.beforeImage ? (
                    <img src={properties.beforeImage} alt="Antes" className="max-w-full h-auto rounded" />
                  ) : (
                    <p className="text-sm text-gray-600">Antes</p>
                  )}
                </div>
                <span className="text-sm font-medium">Antes</span>
              </div>
              <div className="text-center">
                <div className="bg-gray-100 rounded-lg p-8 mb-2 min-h-[120px] flex items-center justify-center">
                  {properties.afterImage ? (
                    <img src={properties.afterImage} alt="Depois" className="max-w-full h-auto rounded" />
                  ) : (
                    <p className="text-sm text-gray-600">Depois</p>
                  )}
                </div>
                <span className="text-sm font-medium">Depois</span>
              </div>
            </div>
            {properties.description && (
              <p className="text-sm text-center mt-4">{properties.description}</p>
            )}
          </div>
        );

      case 'carrossel':
      case 'carousel':
        return (
          <div className="w-full">
            <div className="bg-gray-100 rounded-lg p-8 text-center min-h-[200px] flex flex-col items-center justify-center">
              <div className="flex justify-center gap-2 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              </div>
              <p className="text-sm text-gray-600">Carrossel de imagens</p>
              <p className="text-xs text-gray-500 mt-1">
                {properties.autoplay ? 'Reprodução automática' : 'Controle manual'}
              </p>
            </div>
          </div>
        );

      case 'metricas':
      case 'metrics':
        return (
          <div className="w-full grid grid-cols-2 gap-4">
            {(properties.metrics || [{ label: 'Clientes', value: '1000+' }]).map((metric: any, index: number) => (
              <Card key={index} className="text-center p-4">
                <div className="text-2xl font-bold text-primary">{metric.value}</div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
              </Card>
            ))}
          </div>
        );

      case 'graficos':
      case 'chart':
        return (
          <div className="w-full">
            <h3 className="font-semibold mb-4">{properties.title || 'Gráfico'}</h3>
            <Card className="p-6">
              <div className="bg-gray-50 rounded-lg p-8 text-center min-h-[200px] flex flex-col items-center justify-center">
                <div className="flex justify-center items-end gap-2 mb-4">
                  <div className="w-4 bg-primary h-12 rounded-t"></div>
                  <div className="w-4 bg-primary h-16 rounded-t"></div>
                  <div className="w-4 bg-primary h-8 rounded-t"></div>
                  <div className="w-4 bg-primary h-14 rounded-t"></div>
                </div>
                <p className="text-sm text-gray-600">Gráfico {properties.type || 'bar'}</p>
              </div>
            </Card>
          </div>
        );

      // Layout components
      case 'espaco':
      case 'spacer':
        return (
          <div 
            className="w-full bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center rounded"
            style={{ height: properties.height || 40 }}
          >
            <span className="text-xs text-gray-500">Espaço ({properties.height || 40}px)</span>
          </div>
        );

      case 'divider':
        return (
          <div className="w-full">
            <hr className="border-t border-gray-300" style={{ borderColor: properties.color || '#e5e7eb' }} />
          </div>
        );

      case 'script':
        return (
          <div className="w-full p-4 bg-gray-100 border border-gray-300 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-xs text-gray-600 ml-2">Script</span>
            </div>
            <div className="bg-black text-green-400 p-3 rounded text-xs font-mono">
              {properties.code ? (
                <pre>{properties.code.substring(0, 100)}...</pre>
              ) : (
                <span>// Código personalizado aqui</span>
              )}
            </div>
          </div>
        );

      case 'card':
        return (
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="font-semibold mb-2">{properties.title || 'Título do Card'}</h3>
                <p className="text-sm text-muted-foreground">
                  {properties.content || 'Conteúdo do card'}
                </p>
              </div>
            </CardContent>
          </Card>
        );

      case 'container':
        return (
          <div 
            className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 min-h-[100px] flex items-center justify-center"
            style={{ 
              backgroundColor: properties.backgroundColor || 'transparent',
              padding: properties.padding || '24px'
            }}
          >
            <p className="text-sm text-gray-600">Container - Arraste componentes aqui</p>
          </div>
        );

      default:
        return (
          <div className="w-full p-4 bg-gray-100 border border-gray-300 rounded-lg text-center">
            <p className="text-sm text-gray-600">Componente: {type}</p>
            <p className="text-xs text-gray-500 mt-1">Não implementado ainda</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full">
      {renderComponent()}
    </div>
  );
};

export default ComponentRenderer;
