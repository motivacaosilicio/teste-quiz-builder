import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { 
  AdminDashboard, 
  ComponentEditor, 
  PropertyEditor, 
  TemplateManager,
  useAdminBuilder 
} from '@/modules/admin';
import UserManagement from '@/modules/admin/components/UserManagement';

const Admin: React.FC = () => {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { selectedComponent } = useAdminBuilder();

  useEffect(() => {
    checkUserRole();
  }, []);

  const checkUserRole = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setIsLoading(false);
        return;
      }

      // Check user role
      const { data: userRoles, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1);

      if (error) {
        console.error('Error checking user role:', error);
        setUserRole('user'); // Default to user if error
      } else {
        setUserRole(userRoles?.[0]?.role || 'user');
      }
    } catch (error) {
      console.error('Error in checkUserRole:', error);
      setUserRole('user');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Verificando permissões...</p>
        </div>
      </div>
    );
  }

  // Redirect if user is not admin or superadmin
  if (!userRole || (userRole !== 'admin' && userRole !== 'superadmin')) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Tabs defaultValue="dashboard" className="w-full">
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-6">
            <TabsList className="grid w-full grid-cols-6 h-16">
              <TabsTrigger value="dashboard" className="text-sm">
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="components" className="text-sm">
                Componentes
              </TabsTrigger>
              <TabsTrigger value="templates" className="text-sm">
                Templates
              </TabsTrigger>
              <TabsTrigger value="properties" className="text-sm">
                Propriedades
              </TabsTrigger>
              <TabsTrigger value="users" className="text-sm">
                Usuários
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-sm">
                Configurações
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <div className="container mx-auto">
          <TabsContent value="dashboard" className="mt-0">
            <AdminDashboard />
          </TabsContent>

          <TabsContent value="components" className="mt-0">
            <ComponentEditor />
          </TabsContent>

          <TabsContent value="templates" className="mt-0">
            <TemplateManager />
          </TabsContent>

          <TabsContent value="properties" className="mt-0">
            <div className="p-6">
              <PropertyEditor component={selectedComponent} />
            </div>
          </TabsContent>

          <TabsContent value="users" className="mt-0">
            <UserManagement />
          </TabsContent>

          <TabsContent value="settings" className="mt-0">
            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Configurações do Sistema</h1>
                
                <div className="space-y-6">
                  <div className="p-6 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">Configurações Gerais</h2>
                    <p className="text-muted-foreground">
                      Configure as opções globais do sistema de funnels.
                    </p>
                  </div>
                  
                  <div className="p-6 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">Integrações</h2>
                    <p className="text-muted-foreground">
                      Gerencie as integrações com ferramentas externas.
                    </p>
                  </div>
                  
                  <div className="p-6 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">Backup e Segurança</h2>
                    <p className="text-muted-foreground">
                      Configure opções de backup e segurança do sistema.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Admin;