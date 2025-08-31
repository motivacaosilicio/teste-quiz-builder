import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import * as GamificationComponents from "@/components/gamification/GamificationComponents";
import { ChevronRight, Gift } from "lucide-react";

interface QuizOption {
  id: string;
  text: string;
  emoji: string;
}

interface QuizQuestion {
  id: number;
  title: string;
  subtitle: string;
  options: QuizOption[];
}

interface QuizComponentProps {
  questions: QuizQuestion[];
  onComplete?: (results: any) => void;
  rewardPerStep?: number;
  totalSteps?: number;
}

const QuizComponent = ({ 
  questions, 
  onComplete, 
  rewardPerStep = 8.70,
  totalSteps = 17 
}: QuizComponentProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [rewardValue, setRewardValue] = useState(0);
  const [showRewardAnimation, setShowRewardAnimation] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const currentQuestion = questions[currentStep - 1] || questions[0];

  const handleAnswer = (optionId: string) => {
    // Salvar resposta
    setAnswers(prev => ({
      ...prev,
      [currentStep]: optionId
    }));

    // Animação de recompensa
    setShowRewardAnimation(true);
    setRewardValue(prev => prev + rewardPerStep);
    
    setTimeout(() => {
      setShowRewardAnimation(false);
      if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
      } else if (onComplete) {
        onComplete({ answers, totalReward: rewardValue + rewardPerStep });
      }
    }, 1500);
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  if (!currentQuestion) {
    return (
      <div className="text-center p-8">
        <h2 className="text-2xl font-bold text-success mb-4">Quiz Completo!</h2>
        <p className="text-muted-foreground">Recompensa total: R$ {rewardValue.toFixed(2)}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Cabeçalho com Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="bg-white">
            📊 Pergunta {currentStep} de {totalSteps}
          </Badge>
          <GamificationComponents.RewardDisplay value={rewardValue} />
        </div>
        <GamificationComponents.ProgressBar 
          progress={progressPercentage} 
          step={currentStep} 
          totalSteps={totalSteps} 
        />
      </div>

      {/* Card da Pergunta */}
      <Card className="border-0 shadow-elegant bg-white/95 backdrop-blur-sm">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-xl font-bold text-foreground mb-2">
            {currentQuestion.title}
          </CardTitle>
          <p className="text-warning font-semibold text-lg">
            {currentQuestion.subtitle}
          </p>
        </CardHeader>
        
        <CardContent className="space-y-3">
          {currentQuestion.options.map((option) => (
            <Button
              key={option.id}
              variant="outline"
              className="w-full p-4 h-auto text-left justify-start hover:bg-primary/5 hover:border-primary transition-all"
              onClick={() => handleAnswer(option.id)}
            >
              <span className="mr-3 text-lg">{option.id}</span>
              <span className="mr-3">{option.emoji}</span>
              <span className="flex-1">{option.text}</span>
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Animação de Recompensa */}
      {showRewardAnimation && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20">
          <Card className="bg-white p-8 text-center shadow-reward animate-pulse-reward">
            <div className="flex items-center justify-center mb-4">
              <Gift className="w-12 h-12 text-success animate-bounce-gentle" />
            </div>
            <h3 className="text-2xl font-bold text-success mb-2">
              +R$ {rewardPerStep.toFixed(2)}
            </h3>
            <p className="text-muted-foreground">Recompensa adicionada!</p>
          </Card>
        </div>
      )}
    </div>
  );
};

export default QuizComponent;