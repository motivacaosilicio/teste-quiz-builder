import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Settings } from 'lucide-react';
import { FunnelStep } from '../../types';

interface StepManagerProps {
  steps: FunnelStep[];
  currentStep: string;
  onAddStep: () => void;
  onSetCurrentStep: (stepId: string) => void;
}

const StepManager: React.FC<StepManagerProps> = ({
  steps,
  currentStep,
  onAddStep,
  onSetCurrentStep
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Etapas do Funil</h3>
        <Button size="sm" onClick={onAddStep}>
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
            onClick={() => onSetCurrentStep(step.id)}
          >
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">{index + 1}</Badge>
                  <span className="text-sm font-medium">{step.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">
                    {step.components.length} comp.
                  </Badge>
                  <Settings className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StepManager;