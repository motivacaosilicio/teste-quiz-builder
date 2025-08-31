import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Users, 
  TrendingUp,
  FileText,
  Play,
  Settings,
  Copy,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { quizApi } from '@/modules/quiz/api/quizApi';
import { getAllTemplates } from '@/modules/quiz/templates';

const QuizDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [funnels, setFunnels] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const templates = getAllTemplates();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [funnelsData] = await Promise.all([
          quizApi.getAllFunnels()
        ]);
        
        setFunnels(funnelsData);
        
        // Load analytics for first funnel if exists
        if (funnelsData.length > 0) {
          const analyticsData = await quizApi.getQuizAnalytics(funnelsData[0].id);
          setAnalytics(analyticsData);
        }
      } catch (error) {
        console.error('Error loading quiz data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const stats = [
    {
      title: "Total de Sessões",
      value: analytics?.total_sessions || "0",
      change: "+12%",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Taxa de Conclusão",
      value: analytics ? `${analytics.completion_rate.toFixed(1)}%` : "0%",
      change: "+2.1%",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      title: "Tempo Médio",
      value: analytics ? `${Math.round(analytics.average_time / 60)}min` : "0min",
      change: "-5%",
      icon: BarChart3,
      color: "text-purple-600"
    },
    {
      title: "Quizzes Ativos",
      value: funnels.filter(f => f.published).length.toString(),
      change: "+1",
      icon: FileText,
      color: "text-orange-600"
    }
  ];

  const handleCreateQuiz = () => {
    navigate('/builder');
  };

  const handlePreviewQuiz = (quiz: any) => {
    if (quiz.slug) {
      window.open(`/quiz/${quiz.slug}`, '_blank');
    }
  };

  const handleEditQuiz = (quiz: any) => {
    navigate(`/builder/${quiz.id}`);
  };

  const handleCopyLink = (quiz: any) => {
    if (quiz.slug) {
      const url = `${window.location.origin}/quiz/${quiz.slug}`;
      navigator.clipboard.writeText(url);
      // You could show a toast here
    }
  };

  const getStatusBadge = (published: boolean) => {
    return published ? (
      <Badge className="bg-success text-success-foreground">Publicado</Badge>
    ) : (
      <Badge className="bg-warning text-warning-foreground">Rascunho</Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Quiz Dashboard</h1>
              <p className="text-muted-foreground">Gerencie seus quizzes e monitore resultados</p>
            </div>
            <Button 
              onClick={handleCreateQuiz}
              className="bg-gradient-primary hover:opacity-90 shadow-glow"
            >
              <FileText className="w-4 h-4 mr-2" />
              Criar Novo Quiz
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-elegant hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-success font-medium">{stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Templates Section */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-elegant">
              <CardHeader>
                <CardTitle>Templates de Quiz</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {templates.map((template) => (
                    <div 
                      key={template.id}
                      className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/quiz/${template.id}`)}
                    >
                      <h4 className="font-semibold text-sm">{template.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{template.description}</p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {template.category}
                      </Badge>
                    </div>
                  ))}
                  {templates.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      Nenhum template disponível
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quizzes Section */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-elegant">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Seus Quizzes</CardTitle>
                  <Button variant="outline" size="sm" onClick={handleCreateQuiz}>
                    <FileText className="w-4 h-4 mr-2" />
                    Novo Quiz
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {isLoading ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Carregando quizzes...</p>
                    </div>
                  ) : funnels.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Nenhum quiz encontrado.</p>
                      <Button 
                        onClick={handleCreateQuiz}
                        className="mt-4"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Criar seu primeiro quiz
                      </Button>
                    </div>
                  ) : (
                    funnels.map((quiz) => (
                      <div 
                        key={quiz.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{quiz.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {quiz.description || 'Sem descrição'}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          {getStatusBadge(quiz.published)}
                          <div className="flex items-center space-x-1">
                            {quiz.published && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handlePreviewQuiz(quiz)}
                                title="Visualizar"
                              >
                                <Play className="w-4 h-4" />
                              </Button>
                            )}
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleEditQuiz(quiz)}
                              title="Editar"
                            >
                              <Settings className="w-4 h-4" />
                            </Button>
                            {quiz.published && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleCopyLink(quiz)}
                                title="Copiar link"
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                            )}
                            {quiz.published && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handlePreviewQuiz(quiz)}
                                title="Abrir em nova aba"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizDashboard;