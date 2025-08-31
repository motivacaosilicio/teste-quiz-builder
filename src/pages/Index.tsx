import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Zap, 
  Users, 
  BarChart3, 
  Sparkles, 
  ArrowRight,
  CheckCircle,
  Target,
  Gamepad2
} from "lucide-react";
import * as GamificationComponents from "@/components/gamification/GamificationComponents";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Zap,
      title: "Construtor Intuitivo",
      description: "Crie funis profissionais sem código, com drag & drop"
    },
    {
      icon: Gamepad2,
      title: "Gamificação Avançada",
      description: "Recompensas, progressão e elementos interativos"
    },
    {
      icon: BarChart3,
      title: "Analytics Detalhado",
      description: "Acompanhe conversões e otimize resultados"
    },
    {
      icon: Users,
      title: "Multi-usuário",
      description: "Gerencie equipes e permissões"
    }
  ];

  const benefits = [
    "Funis com sistema de recompensas",
    "Componentes de gamificação prontos",
    "Design responsivo e moderno",
    "Integração com webhooks",
    "SEO otimizado",
    "Preview em tempo real"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/50 to-purple-50/50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">FunnelMaster</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
              <Button className="bg-gradient-primary" onClick={() => navigate("/builder")}>
                Começar Agora
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <Badge className="mb-6 bg-gradient-primary text-white">
          <Sparkles className="w-4 h-4 mr-2" />
          Sistema de Funil com Gamificação
        </Badge>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          Crie Funis que<br />
          <span className="text-success">Recompensam</span> seus Leads
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Construa funis de vendas com sistema de gamificação, recompensas progressivas 
          e componentes interativos que aumentam o engajamento e conversão.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            className="bg-gradient-primary text-lg px-8"
            onClick={() => navigate("/builder")}
          >
            Criar Meu Primeiro Funil
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => navigate("/preview/demo")}
          >
            Ver Demo Interativo
          </Button>
        </div>

        {/* Demonstração de Gamificação */}
        <div className="max-w-md mx-auto">
          <GamificationComponents.AnimatedIcons />
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Recursos Poderosos</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tudo que você precisa para criar funis de alta conversão
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-elegant hover:shadow-glow transition-all">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white/50 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Por que escolher nosso sistema?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              <Button 
                className="mt-8 bg-gradient-primary" 
                size="lg"
                onClick={() => navigate("/dashboard")}
              >
                Acessar Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            
            <div className="space-y-6">
              <Card className="border-0 shadow-elegant">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge>Pergunta 1 de 17</Badge>
                    <GamificationComponents.RewardDisplay value={87.50} />
                  </div>
                  <h3 className="font-semibold mb-4">
                    Seus recheios ficam com a qualidade que você deseja?
                  </h3>
                  <GamificationComponents.ProgressBar progress={30} />
                </CardContent>
              </Card>
              
              <div className="relative">
                <GamificationComponents.OnlineUsers count={42} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-6 py-20 text-center">
        <Card className="border-0 shadow-elegant bg-gradient-primary text-white max-w-2xl mx-auto">
          <CardContent className="p-12">
            <Target className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-2xl font-bold mb-4">
              Pronto para Revolucionar seus Funis?
            </h2>
            <p className="text-white/90 mb-8">
              Comece agora e crie funis que realmente convertem com nosso sistema de gamificação.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90"
              onClick={() => navigate("/builder")}
            >
              Começar Gratuitamente
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 FunnelMaster. Construindo funis que recompensam.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
