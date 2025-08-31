import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  BarChart3, 
  Users, 
  Zap,
  FolderOpen,
  Calendar,
  TrendingUp,
  Copy,
  MoreVertical,
  Eye,
  Settings
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAllFunnelsApi } from "@/modules/funnel-builder/api/funnelApi";
import { FunnelTemplate } from "@/modules/funnel-builder/types";

interface DashboardFunnel extends FunnelTemplate {
  status: "published" | "draft" | "paused";
  leads: number;
  conversion: number;
  revenue: number;
  lastUpdated: string;
}

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [funnels, setFunnels] = useState<DashboardFunnel[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFunnels = async () => {
      try {
        const funnelsData = await getAllFunnelsApi();
        const mappedFunnels: DashboardFunnel[] = funnelsData.map(funnel => ({
          ...funnel,
          status: "draft" as const, // For now, all are drafts unless published
          leads: 0,
          conversion: 0,
          revenue: 0,
          lastUpdated: "Agora"
        }));
        setFunnels(mappedFunnels);
      } catch (error) {
        console.error('Error loading funnels:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFunnels();
  }, []);

  const stats = [
    {
      title: "Total de Leads",
      value: "1,247",
      change: "+12%",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Taxa de Conversão",
      value: "23.5%",
      change: "+2.1%",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      title: "Receita Total",
      value: "R$ 15.420",
      change: "+8%",
      icon: BarChart3,
      color: "text-purple-600"
    },
    {
      title: "Funis Ativos",
      value: "3",
      change: "+1",
      icon: Zap,
      color: "text-orange-600"
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      published: "bg-success text-success-foreground",
      draft: "bg-warning text-warning-foreground", 
      paused: "bg-muted text-muted-foreground"
    };
    
    const labels = {
      published: "Publicado",
      draft: "Rascunho",
      paused: "Pausado"
    };

    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">Gerencie seus funis e acompanhe resultados</p>
            </div>
            <Button 
              onClick={() => navigate("/builder")}
              className="bg-gradient-primary hover:opacity-90 shadow-glow"
            >
              <Plus className="w-4 h-4 mr-2" />
              Criar Novo Funil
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

        {/* Funnels Section */}
        <Card className="border-0 shadow-elegant">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Seus Funis</CardTitle>
                <CardDescription>Gerencie e monitore todos os seus funis</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <FolderOpen className="w-4 h-4 mr-2" />
                Ver Todos
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Carregando funis...</p>
                </div>
              ) : funnels.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Nenhum funil encontrado.</p>
                  <Button 
                    onClick={() => navigate("/builder")}
                    className="mt-4"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Criar seu primeiro funil
                  </Button>
                </div>
              ) : (
                funnels.map((funnel) => (
                  <div 
                    key={funnel.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{funnel.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{funnel.leads} leads</span>
                          <span>•</span>
                          <span>{funnel.conversion}% conversão</span>
                          <span>•</span>
                          <span>R$ {funnel.revenue.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      {getStatusBadge(funnel.status)}
                      <div className="flex items-center space-x-1">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => navigate(`/preview/${funnel.id}`)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => navigate(`/builder/${funnel.id}`)}
                        >
                          <Settings className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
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
  );
};

export default DashboardLayout;