import React, { useState, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Calendar, CalendarIcon, Check, CheckCircle, Star, Trophy, Users, Coins, Gift, Target, TrendingUp, Award, Clock } from "lucide-react";
import { ComponentInstance } from '../../types';
import { useFunnelSession } from '../../hooks/useFunnelSession';
import FunctionalHeightComponent from './FunctionalHeightComponent';
import FunctionalWeightComponent from './FunctionalWeightComponent';

interface FunctionalComponentProps {
  component: ComponentInstance;
  onValueChange?: (componentId: string, value: any) => void;
  isPreview?: boolean;
}

export const FunctionalTextField: React.FC<FunctionalComponentProps> = ({ 
  component, 
  onValueChange,
  isPreview = false 
}) => {
  const { getAnswer, recordAnswer } = useFunnelSession();
  const [value, setValue] = useState(getAnswer(component.id) || component.properties?.defaultValue || '');

  const handleChange = useCallback((newValue: string) => {
    setValue(newValue);
    if (onValueChange) {
      onValueChange(component.id, newValue);
    }
    if (!isPreview) {
      recordAnswer(component.id, newValue);
    }
  }, [component.id, onValueChange, isPreview, recordAnswer]);

  return (
    <div className="space-y-2">
      {component.properties?.label && (
        <Label htmlFor={component.id}>{component.properties.label}</Label>
      )}
      <Input
        id={component.id}
        type={component.properties?.type || 'text'}
        placeholder={component.properties?.placeholder}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        required={component.properties?.required}
        maxLength={component.properties?.maxLength}
        className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
};

export const FunctionalButton: React.FC<FunctionalComponentProps> = ({ 
  component, 
  onValueChange,
  isPreview = false 
}) => {
  const { recordEvent } = useFunnelSession();

  const handleClick = useCallback(() => {
    if (onValueChange) {
      onValueChange(component.id, 'clicked');
    }
    if (!isPreview) {
      recordEvent('component_interacted', { 
        componentId: component.id, 
        action: 'clicked' 
      });
    }
    
    // Execute action if configured
    if (component.properties?.action === 'next-step') {
      // Trigger next step
      const event = new CustomEvent('funnel:next-step');
      window.dispatchEvent(event);
    }
  }, [component.id, component.properties?.action, onValueChange, isPreview, recordEvent]);

  return (
    <Button
      onClick={handleClick}
      variant={component.properties?.variant || 'default'}
      size={component.properties?.size || 'default'}
      className="transition-all duration-200 hover:scale-105"
      disabled={component.properties?.disabled}
    >
      {component.properties?.icon && <span className="mr-2">{component.properties.icon}</span>}
      {component.properties?.text || 'Botão'}
    </Button>
  );
};

export const FunctionalQuizOptions: React.FC<FunctionalComponentProps> = ({ 
  component, 
  onValueChange,
  isPreview = false 
}) => {
  const { getAnswer, recordAnswer } = useFunnelSession();
  const [selectedValue, setSelectedValue] = useState(getAnswer(component.id) || '');

  const handleSelect = useCallback((value: string) => {
    setSelectedValue(value);
    if (onValueChange) {
      onValueChange(component.id, value);
    }
    if (!isPreview) {
      recordAnswer(component.id, value);
    }
  }, [component.id, onValueChange, isPreview, recordAnswer]);

  const options = component.properties?.options || [];

  return (
    <div className="space-y-4">
      {component.properties?.question && (
        <h3 className="text-lg font-semibold">{component.properties.question}</h3>
      )}
      <RadioGroup value={selectedValue} onValueChange={handleSelect}>
        {options.map((option: any, index: number) => (
          <div 
            key={index}
            className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
            onClick={() => handleSelect(typeof option === 'string' ? option : option.value)}
          >
            <RadioGroupItem value={typeof option === 'string' ? option : option.value} />
            <Label className="flex-1 cursor-pointer">
              {typeof option === 'string' ? option : option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export const FunctionalMultipleChoice: React.FC<FunctionalComponentProps> = ({ 
  component, 
  onValueChange,
  isPreview = false 
}) => {
  const { getAnswer, recordAnswer } = useFunnelSession();
  const [selectedValues, setSelectedValues] = useState<string[]>(getAnswer(component.id) || []);

  const handleToggle = useCallback((value: string) => {
    const newValues = selectedValues.includes(value)
      ? selectedValues.filter(v => v !== value)
      : [...selectedValues, value];
    
    setSelectedValues(newValues);
    if (onValueChange) {
      onValueChange(component.id, newValues);
    }
    if (!isPreview) {
      recordAnswer(component.id, newValues);
    }
  }, [selectedValues, component.id, onValueChange, isPreview, recordAnswer]);

  const options = component.properties?.options || [];

  return (
    <div className="space-y-4">
      {component.properties?.question && (
        <h3 className="text-lg font-semibold">{component.properties.question}</h3>
      )}
      <div className="space-y-3">
        {options.map((option: any, index: number) => {
          const optionValue = typeof option === 'string' ? option : option.value;
          const optionLabel = typeof option === 'string' ? option : option.label;
          
          return (
            <div 
              key={index}
              className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => handleToggle(optionValue)}
            >
              <Checkbox 
                checked={selectedValues.includes(optionValue)}
                onCheckedChange={() => handleToggle(optionValue)}
              />
              <Label className="flex-1 cursor-pointer">{optionLabel}</Label>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const FunctionalProgressBar: React.FC<FunctionalComponentProps> = ({ 
  component 
}) => {
  const progress = component.properties?.progress || 0;
  const showPercentage = component.properties?.showPercentage !== false;
  const title = component.properties?.title || 'Progresso';

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            {title}
          </span>
          {showPercentage && <span>{progress}%</span>}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Progress value={progress} className="w-full" />
      </CardContent>
    </Card>
  );
};

export const FunctionalScoreDisplay: React.FC<FunctionalComponentProps> = ({ 
  component 
}) => {
  const score = component.properties?.score || 0;
  const maxScore = component.properties?.maxScore || 100;
  const title = component.properties?.title || 'Pontuação';

  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle className="flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-primary">
          {score}
          <span className="text-lg text-muted-foreground">/{maxScore}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export const FunctionalRewardDisplay: React.FC<FunctionalComponentProps> = ({ 
  component 
}) => {
  const rewards = component.properties?.rewards || [];
  const title = component.properties?.title || 'Recompensas';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gift className="w-5 h-5 text-green-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {rewards.map((reward: any, index: number) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium">{reward.name}</p>
                <p className="text-sm text-muted-foreground">{reward.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export const FunctionalAchievementBadge: React.FC<FunctionalComponentProps> = ({ 
  component 
}) => {
  const badges = component.properties?.badges || [];

  return (
    <div className="space-y-4">
      <h3 className="font-semibold flex items-center gap-2">
        <Target className="w-5 h-5" />
        Conquistas
      </h3>
      <div className="flex flex-wrap gap-2">
        {badges.map((badge: any, index: number) => (
          <Badge 
            key={index} 
            variant={badge.earned ? "default" : "outline"}
            className="flex items-center gap-1 px-3 py-1"
          >
            <Star className="w-3 h-3" />
            {badge.name}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export const FunctionalOnlineUsers: React.FC<FunctionalComponentProps> = ({ 
  component 
}) => {
  const count = component.properties?.count || 42;
  const text = component.properties?.text || 'pessoas visualizando agora';

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <div className="flex items-center gap-1">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <Users className="w-4 h-4" />
      </div>
      <span>
        <strong className="text-foreground">{count}</strong> {text}
      </span>
    </div>
  );
};

export const FunctionalFloatingCoins: React.FC<FunctionalComponentProps> = ({ 
  component 
}) => {
  const value = component.properties?.value || 100;
  const showAnimation = component.properties?.showAnimation !== false;

  return (
    <div className={`flex items-center gap-2 ${showAnimation ? 'animate-bounce' : ''}`}>
      <Coins className="w-5 h-5 text-yellow-500" />
      <span className="font-semibold text-yellow-600">+{value}</span>
    </div>
  );
};

export const FunctionalTimer: React.FC<FunctionalComponentProps> = ({ 
  component 
}) => {
  const [timeLeft, setTimeLeft] = useState(component.properties?.duration || 300); // 5 minutes default
  
  React.useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg">
      <Clock className="w-5 h-5 text-orange-500" />
      <span className="font-mono text-lg font-semibold">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
};

// Export all functional components
export const functionalComponents = {
  'text': FunctionalTextField,
  'email': FunctionalTextField,
  'phone': FunctionalTextField,
  'number': FunctionalTextField,
  'textarea': FunctionalTextField,
  'button': FunctionalButton,
  'quiz-options': FunctionalQuizOptions,
  'multiple-choice': FunctionalMultipleChoice,
  'progress-bar': FunctionalProgressBar,
  'score-display': FunctionalScoreDisplay,
  'reward-display': FunctionalRewardDisplay,
  'achievement-badge': FunctionalAchievementBadge,
  'online-users': FunctionalOnlineUsers,
  'floating-coins': FunctionalFloatingCoins,
  'timer': FunctionalTimer,
  'altura': FunctionalHeightComponent,
  'height': FunctionalHeightComponent,
  'peso': FunctionalWeightComponent,
  'weight': FunctionalWeightComponent,
};

// Main component renderer for external use
export const FunctionalComponents = {
  ComponentRenderer: ({ component, onInteraction }: { 
    component: any; 
    onInteraction?: (data: any) => void 
  }) => {
    const functionalComponent = functionalComponents[component.type];
    if (functionalComponent) {
      return functionalComponent(component.properties, onInteraction);
    }
    
    // Fallback to basic rendering
    return (
      <div className="p-4 border border-dashed border-gray-300 rounded">
        <p className="text-gray-500">Componente: {component.type}</p>
      </div>
    );
  }
};