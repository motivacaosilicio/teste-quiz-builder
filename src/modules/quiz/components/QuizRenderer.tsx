import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { QuizTemplate, QuizStep, QuizAnswer, FormField } from '../types';

interface QuizRendererProps {
  template: QuizTemplate;
  onStepComplete: (stepId: string, answers: Record<string, any>) => void;
  onQuizComplete: (allAnswers: Record<string, any>) => void;
  initialStep?: number;
  sessionData?: Record<string, any>;
}

export const QuizRenderer: React.FC<QuizRendererProps> = ({
  template,
  onStepComplete,
  onQuizComplete,
  initialStep = 0,
  sessionData = {}
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(initialStep);
  const [answers, setAnswers] = useState<Record<string, any>>(sessionData);
  const [currentAnswers, setCurrentAnswers] = useState<Record<string, any>>({});

  const currentStep = template.steps[currentStepIndex];
  const isLastStep = currentStepIndex === template.steps.length - 1;
  const progress = ((currentStepIndex + 1) / template.steps.length) * 100;

  useEffect(() => {
    // Track step view
    trackEvent('step_viewed', {
      stepId: currentStep.id,
      stepIndex: currentStepIndex,
      stepType: currentStep.type
    });
  }, [currentStepIndex, currentStep]);

  const trackEvent = (eventType: string, data: any) => {
    // This would integrate with your analytics system
    console.log('Quiz Event:', { eventType, data, timestamp: new Date() });
  };

  const handleAnswerChange = (fieldId: string, value: any) => {
    setCurrentAnswers(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleNextStep = () => {
    // Validate current step
    if (!validateCurrentStep()) return;

    // Save answers
    const stepAnswers = { ...currentAnswers };
    const allAnswers = { ...answers, ...stepAnswers };
    setAnswers(allAnswers);

    // Track step completion
    onStepComplete(currentStep.id, stepAnswers);
    trackEvent('step_completed', {
      stepId: currentStep.id,
      stepIndex: currentStepIndex,
      answers: stepAnswers
    });

    // Check for step logic/branching
    const nextStepIndex = getNextStepIndex(stepAnswers);
    
    if (isLastStep || nextStepIndex === -1) {
      // Quiz completed
      trackEvent('quiz_completed', { allAnswers });
      onQuizComplete(allAnswers);
    } else {
      setCurrentStepIndex(nextStepIndex);
      setCurrentAnswers({});
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      setCurrentAnswers({});
    }
  };

  const getNextStepIndex = (stepAnswers: Record<string, any>): number => {
    // Check for step logic
    if (currentStep.logic?.nextStepId) {
      const nextStepIndex = template.steps.findIndex(step => step.id === currentStep.logic?.nextStepId);
      if (nextStepIndex !== -1) return nextStepIndex;
    }

    // Check for option-based logic
    if (currentStep.question?.options) {
      for (const option of currentStep.question.options) {
        if (option.logic?.nextStepId && stepAnswers[currentStep.question.id] === option.id) {
          const nextStepIndex = template.steps.findIndex(step => step.id === option.logic?.nextStepId);
          if (nextStepIndex !== -1) return nextStepIndex;
        }
      }
    }

    // Default: next step
    return currentStepIndex + 1;
  };

  const validateCurrentStep = (): boolean => {
    if (currentStep.type === 'question' && currentStep.question) {
      const question = currentStep.question;
      const answer = currentAnswers[question.id];

      if (question.required && (!answer || answer === '')) {
        return false;
      }

      // Additional validation based on question type
      if (question.validation) {
        const validation = question.validation;
        
        if (typeof answer === 'string') {
          if (validation.minLength && answer.length < validation.minLength) return false;
          if (validation.maxLength && answer.length > validation.maxLength) return false;
          if (validation.pattern && !new RegExp(validation.pattern).test(answer)) return false;
        }
        
        if (typeof answer === 'number') {
          if (validation.min !== undefined && answer < validation.min) return false;
          if (validation.max !== undefined && answer > validation.max) return false;
        }
      }
    }

    if (currentStep.type === 'form' && currentStep.formFields) {
      for (const field of currentStep.formFields) {
        const answer = currentAnswers[field.id];
        
        if (field.required && (!answer || answer === '')) {
          return false;
        }
      }
    }

    return true;
  };

  const renderQuestion = () => {
    if (!currentStep.question) return null;

    const question = currentStep.question;
    const answer = currentAnswers[question.id];

    switch (question.type) {
      case 'single_choice':
        return (
          <RadioGroup
            value={answer || ''}
            onValueChange={(value) => handleAnswerChange(question.id, value)}
            className="space-y-3"
          >
            {question.options?.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <RadioGroupItem value={option.id} id={option.id} />
                <Label htmlFor={option.id} className="cursor-pointer">
                  {option.text}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );

      case 'multiple_choice':
        return (
          <div className="space-y-3">
            {question.options?.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <Checkbox
                  id={option.id}
                  checked={Array.isArray(answer) ? answer.includes(option.id) : false}
                  onCheckedChange={(checked) => {
                    const currentArray = Array.isArray(answer) ? answer : [];
                    if (checked) {
                      handleAnswerChange(question.id, [...currentArray, option.id]);
                    } else {
                      handleAnswerChange(question.id, currentArray.filter((id: string) => id !== option.id));
                    }
                  }}
                />
                <Label htmlFor={option.id} className="cursor-pointer">
                  {option.text}
                </Label>
              </div>
            ))}
          </div>
        );

      case 'text':
      case 'email':
      case 'phone':
        return (
          <Input
            type={question.type === 'email' ? 'email' : question.type === 'phone' ? 'tel' : 'text'}
            value={answer || ''}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            placeholder="Digite sua resposta..."
            className="w-full"
          />
        );

      case 'number':
        return (
          <Input
            type="number"
            value={answer || ''}
            onChange={(e) => handleAnswerChange(question.id, Number(e.target.value))}
            placeholder="Digite um número..."
            className="w-full"
            min={question.validation?.min}
            max={question.validation?.max}
          />
        );

      case 'yes_no':
        return (
          <RadioGroup
            value={answer || ''}
            onValueChange={(value) => handleAnswerChange(question.id, value)}
            className="flex space-x-6"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="yes" />
              <Label htmlFor="yes" className="cursor-pointer">Sim</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="no" />
              <Label htmlFor="no" className="cursor-pointer">Não</Label>
            </div>
          </RadioGroup>
        );

      default:
        return <div>Tipo de pergunta não suportado: {question.type}</div>;
    }
  };

  const renderFormFields = () => {
    if (!currentStep.formFields) return null;

    return (
      <div className="space-y-4">
        {currentStep.formFields.map((field) => (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id}>
              {field.label}
              {field.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            
            {field.type === 'select' ? (
              <select
                id={field.id}
                value={currentAnswers[field.id] || ''}
                onChange={(e) => handleAnswerChange(field.id, e.target.value)}
                className="w-full p-2 border border-border rounded-md"
                required={field.required}
              >
                <option value="">Selecione uma opção</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <Input
                id={field.id}
                type={field.type}
                value={currentAnswers[field.id] || ''}
                onChange={(e) => handleAnswerChange(field.id, e.target.value)}
                placeholder={field.placeholder}
                required={field.required}
                min={field.validation?.min}
                max={field.validation?.max}
                minLength={field.validation?.minLength}
                maxLength={field.validation?.maxLength}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderContent = () => {
    if (!currentStep.content) return null;

    return (
      <div 
        className="prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: currentStep.content }}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        {template.settings?.showProgress !== false && (
          <div className="mb-6">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Progresso</span>
              <span>{currentStepIndex + 1} de {template.steps.length}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Quiz Step */}
        <Card className="border-0 shadow-elegant">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-center">
              {currentStep.title}
            </CardTitle>
            {currentStep.subtitle && (
              <p className="text-muted-foreground text-center">
                {currentStep.subtitle}
              </p>
            )}
          </CardHeader>
          
          <CardContent className="space-y-6">
            {currentStep.type === 'question' && renderQuestion()}
            {currentStep.type === 'form' && renderFormFields()}
            {currentStep.type === 'content' && renderContent()}
            
            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={handlePreviousStep}
                disabled={currentStepIndex === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Anterior
              </Button>
              
              <Button
                onClick={handleNextStep}
                disabled={!validateCurrentStep()}
                className="bg-gradient-primary hover:opacity-90"
              >
                {isLastStep ? 'Finalizar' : 'Próximo'}
                {!isLastStep && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QuizRenderer;