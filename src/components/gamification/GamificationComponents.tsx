
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Coins, Sparkles, TrendingUp, Home, Zap, BarChart3, Trophy, Star, Gift, Clock, Users, Target, Award } from "lucide-react";

// Componente de Recompensa
export const RewardComponent = ({ 
  value = 0, 
  currency = "R$", 
  showAnimation = false,
  title = "Valor Acumulado"
}: { 
  value?: number; 
  currency?: string; 
  showAnimation?: boolean;
  title?: string;
}) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (showAnimation && value > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [value, showAnimation]);

  return (
    <div className="flex justify-center mb-6">
      <Card className={`bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg ${animate ? 'animate-pulse' : ''}`}>
        <div className="px-6 py-3 text-center">
          <div className="flex items-center justify-center gap-2">
            <Gift className="w-6 h-6 text-yellow-300" />
            <span className="text-2xl font-bold">
              {currency} {value.toFixed(2).replace('.', ',')}
            </span>
            <Star className="w-6 h-6 text-yellow-300" />
          </div>
          <p className="text-sm opacity-90 mt-1">{title}</p>
        </div>
      </Card>
    </div>
  );
};

// Componente de Ícones Animados
export const AnimatedIconsComponent = ({ 
  icons = [
    { emoji: "💰", text: "Renda Extra", color: "text-green-600" },
    { emoji: "🏠", text: "De Casa", color: "text-blue-600" },
    { emoji: "⚡", text: "Sem Fogo", color: "text-purple-600" },
    { emoji: "📈", text: "Lucrativo", color: "text-orange-600" }
  ],
  bottomText = "Método testado e aprovado por centenas de pessoas!"
}: { 
  icons?: Array<{ emoji: string; text: string; color: string }>;
  bottomText?: string;
}) => {
  return (
    <div className="my-8">
      <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-6 rounded-lg border-2 border-green-300 mb-6">
        <div className="flex items-center justify-center gap-4 mb-4">
          {icons.map((item, index) => (
            <div key={index} className="text-center transform transition-all duration-300 hover:scale-110">
              <div className={`text-2xl font-bold ${item.color}`}>
                {item.emoji}
              </div>
              <p className={`text-sm ${item.color.replace('600', '700')}`}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
        <p className="text-green-800 font-semibold flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-500" />
          {bottomText}
        </p>
      </div>
    </div>
  );
};

// Componente de Pessoas Online
export const OnlineUsersComponent = ({ 
  count = 45, 
  minCount = 30, 
  maxCount = 60, 
  updateInterval = 3000,
  text = "pessoas online agora"
}: { 
  count?: number; 
  minCount?: number; 
  maxCount?: number; 
  updateInterval?: number;
  text?: string;
}) => {
  const [currentCount, setCurrentCount] = useState(count);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.3) return;
      
      const variation = Math.floor(Math.random() * 5) - 2;
      const newCount = Math.max(minCount, Math.min(maxCount, currentCount + variation));
      setCurrentCount(newCount);
    }, updateInterval);

    return () => clearInterval(interval);
  }, [currentCount, minCount, maxCount, updateInterval]);

  return (
    <div className="fixed top-4 right-4 z-40">
      <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-green-200">
        <div className="p-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-green-700">
              {currentCount} {text}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};

// Componente de Barra de Progresso
export const ProgressBarComponent = ({ 
  progress = 0, 
  step = 1, 
  totalSteps = 17, 
  showPercentage = true,
  label = "Progresso",
  color = "bg-primary"
}: { 
  progress?: number; 
  step?: number; 
  totalSteps?: number; 
  showPercentage?: boolean;
  label?: string;
  color?: string;
}) => {
  const percentage = Math.min(100, Math.max(0, (step / totalSteps) * 100));

  return (
    <div className="w-full mb-6">
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium">{label}</span>
        {showPercentage && (
          <span className="text-muted-foreground">{Math.round(percentage)}%</span>
        )}
      </div>
      <Progress value={percentage} className="w-full h-3" />
      <div className="text-xs text-muted-foreground mt-1">
        Etapa {step} de {totalSteps}
      </div>
    </div>
  );
};

// Componente de Medalhas
export const BadgesComponent = ({ 
  badges = [
    { title: "Primeira Conquista", description: "Complete sua primeira etapa", unlocked: true, icon: "🏆" },
    { title: "Explorador", description: "Complete 5 etapas", unlocked: false, icon: "🎯" },
    { title: "Especialista", description: "Complete 10 etapas", unlocked: false, icon: "⭐" }
  ]
}: {
  badges?: Array<{
    title: string;
    description: string;
    unlocked: boolean;
    icon: string;
  }>;
}) => {
  return (
    <div className="space-y-3">
      {badges.map((badge, index) => (
        <Card key={index} className={`p-4 transition-all ${
          badge.unlocked ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`text-2xl ${badge.unlocked ? 'opacity-100' : 'opacity-30'}`}>
              {badge.icon}
            </div>
            <div className="flex-1">
              <h4 className={`font-medium ${badge.unlocked ? 'text-green-700' : 'text-gray-500'}`}>
                {badge.title}
              </h4>
              <p className="text-sm text-gray-600">{badge.description}</p>
            </div>
            {badge.unlocked && (
              <Badge className="bg-green-500 text-white">
                Desbloqueado!
              </Badge>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

// Componente de Pontuação
export const ScoreComponent = ({ 
  score = 0, 
  maxScore = 100,
  label = "Pontuação Total"
}: {
  score?: number;
  maxScore?: number;
  label?: string;
}) => {
  return (
    <Card className="p-6 text-center">
      <div className="text-4xl font-bold text-primary mb-2">
        {score}
        <span className="text-xl text-muted-foreground">/{maxScore}</span>
      </div>
      <p className="text-sm text-muted-foreground mb-4">{label}</p>
      <Progress value={(score / maxScore) * 100} className="w-full" />
    </Card>
  );
};

// Componente de Cartões de Benefícios
export const BenefitCardsComponent = ({
  cards = [
    { 
      icon: Clock, 
      title: "Apenas 2 minutos", 
      subtitle: "Quiz completo",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    { 
      icon: Coins, 
      title: "Ganhe dinheiro", 
      subtitle: "A cada resposta",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    { 
      icon: Gift, 
      title: "Plano personalizado", 
      subtitle: "Feito para você",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    }
  ]
}: {
  cards?: Array<{
    icon: any;
    title: string;
    subtitle: string;
    bgColor: string;
    borderColor: string;
  }>
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <Card
            key={index}
            className={`p-4 text-center ${card.bgColor} ${card.borderColor} border-2 transition-all hover:shadow-md`}
          >
            <IconComponent className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm font-semibold">
              {card.title}
            </p>
            <p className="text-xs text-muted-foreground">
              {card.subtitle}
            </p>
          </Card>
        );
      })}
    </div>
  );
};

// Componente de Nível
export const LevelComponent = ({ 
  currentLevel = 1, 
  maxLevel = 10,
  xp = 150,
  xpToNextLevel = 200,
  title = "Seu Nível"
}: {
  currentLevel?: number;
  maxLevel?: number;
  xp?: number;
  xpToNextLevel?: number;
  title?: string;
}) => {
  return (
    <Card className="p-6">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <div className="text-3xl font-bold text-primary">
          {currentLevel}
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>XP: {xp}/{xpToNextLevel}</span>
          <span>Próximo: Nível {currentLevel + 1}</span>
        </div>
        <Progress value={(xp / xpToNextLevel) * 100} className="w-full" />
      </div>
    </Card>
  );
};

// Export components with expected names for compatibility
export const RewardDisplay = RewardComponent;
export const AnimatedIcons = AnimatedIconsComponent;
export const OnlineUsers = OnlineUsersComponent;
export const ProgressBar = ProgressBarComponent;
export const AchievementBadge = BadgesComponent;
export const ScoreDisplay = ScoreComponent;
export const BenefitCards = BenefitCardsComponent;
export const FloatingCoins = RewardComponent; // Alias for floating coins effect

export default {
  RewardComponent,
  AnimatedIconsComponent,
  OnlineUsersComponent,
  ProgressBarComponent,
  BadgesComponent,
  ScoreComponent,
  BenefitCardsComponent,
  LevelComponent,
  // Aliases for backward compatibility
  RewardDisplay,
  AnimatedIcons,
  OnlineUsers,
  ProgressBar,
  AchievementBadge,
  ScoreDisplay,
  BenefitCards,
  FloatingCoins
};
