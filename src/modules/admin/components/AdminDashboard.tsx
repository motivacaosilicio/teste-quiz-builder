import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  FolderOpen, 
  BarChart3, 
  Settings,
  Plus,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { useAdminBuilder } from '../hooks/useAdminBuilder';

interface DashboardStats {
  totalLeads: number;
  totalSessions: number;
  conversionRate: number;
  quizCompletions: number;
  dailyLeads: { date: string; count: number }[];
}

interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  funnel_id: string;
  created_at: string;
  additional_data?: Record<string, any>;
}

interface AdminFunnel {
  id: string;
  slug: string;
  title: string;
  description: string;
  created_at: string;
  updated_at: string;
  published: boolean;
  sessions_count?: number;
  leads_count?: number;
}

const AdminDashboard: React.FC = () => {
  const { isLoading } = useAdminBuilder();
  const [stats, setStats] = useState<DashboardStats>({
    totalLeads: 0,
    totalSessions: 0,
    conversionRate: 0,
    quizCompletions: 0,
    dailyLeads: []
  });
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [funnels, setFunnels] = useState<AdminFunnel[]>([]);

  useEffect(() => {
    // Simular carregamento de dados - aqui conectaria com a API real
    setStats({
      totalLeads: 1247,
      totalSessions: 3456,
      conversionRate: 36.1,
      quizCompletions: 892,
      dailyLeads: [
        { date: '2024-01-01', count: 45 },
        { date: '2024-01-02', count: 52 },
        { date: '2024-01-03', count: 38 },
        { date: '2024-01-04', count: 61 },
        { date: '2024-01-05', count: 47 }
      ]
    });

    setRecentLeads([
      {
        id: '1',
        name: 'João Silva',
        email: 'joao@email.com',
        phone: '+55 11 99999-9999',
        funnel_id: 'funnel1',
        created_at: '2024-01-05T10:30:00Z'
      },
      {
        id: '2',
        name: 'Maria Santos',
        email: 'maria@email.com',
        funnel_id: 'funnel2',
        created_at: '2024-01-05T09:15:00Z'
      }
    ]);

    setFunnels([
      {
        id: '1',
        slug: 'quiz-marketing',
        title: 'Quiz de Marketing Digital',
        description: 'Descubra seu perfil de marketing',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-05T12:00:00Z',
        published: true,
        sessions_count: 156,
        leads_count: 89
      },
      {
        id: '2',
        slug: 'quiz-vendas',
        title: 'Quiz de Vendas',
        description: 'Teste seus conhecimentos em vendas',
        created_at: '2024-01-02T00:00:00Z',
        updated_at: '2024-01-04T15:30:00Z',
        published: false,
        sessions_count: 23,
        leads_count: 12
      }
    ]);
  }, []);

  const statCards = [
    {
      title: "Total de Leads",
      value: stats.totalLeads,
      icon: Users,
      trend: "+12%",
      trendType: "up" as const
    },
    {
      title: "Total de Sessões",
      value: stats.totalSessions,
      icon: BarChart3,
      trend: "+8%",
      trendType: "up" as const
    },
    {
      title: "Taxa de Conversão",
      value: `${stats.conversionRate}%`,
      icon: TrendingUp,
      trend: "-2%",
      trendType: "down" as const
    },
    {
      title: "Funnels Completados",
      value: stats.quizCompletions,
      icon: FolderOpen,
      trend: "+15%",
      trendType: "up" as const
    }
  ];

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
          <p className="text-muted-foreground mt-2">
            Visão geral das métricas e atividades dos funnels
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <stat.icon className="h-8 w-8 text-muted-foreground" />
                    <div className={`flex items-center text-xs ${
                      stat.trendType === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.trendType === 'up' ? (
                        <TrendingUp className="h-3 w-3 mr-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 mr-1" />
                      )}
                      {stat.trend}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Leads */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Leads Recentes</CardTitle>
                <Button variant="outline" size="sm">
                  Ver Todos
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{lead.name}</p>
                      <p className="text-sm text-muted-foreground">{lead.email}</p>
                      {lead.phone && (
                        <p className="text-sm text-muted-foreground">{lead.phone}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {new Date(lead.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Funnels */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Funnels Ativos</CardTitle>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Funnel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {funnels.map((funnel) => (
                  <div key={funnel.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-medium">{funnel.title}</p>
                        <Badge variant={funnel.published ? "default" : "secondary"}>
                          {funnel.published ? "Publicado" : "Rascunho"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {funnel.description}
                      </p>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{funnel.sessions_count} sessões</span>
                        <span>{funnel.leads_count} leads</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;