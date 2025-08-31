import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Users, Mail, Database, Settings, Download, Plus } from "lucide-react";

const Leads = () => {
  const [leads] = useState([
    { id: 1, name: "João Silva", email: "joao@email.com", phone: "(11) 99999-9999", status: "Novo", step: "Quiz", date: "2024-01-15" },
    { id: 2, name: "Maria Santos", email: "maria@email.com", phone: "(11) 88888-8888", status: "Qualificado", step: "Formulário", date: "2024-01-14" },
    { id: 3, name: "Pedro Costa", email: "pedro@email.com", phone: "(11) 77777-7777", status: "Convertido", step: "Resultado", date: "2024-01-13" },
  ]);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Gerenciamento de Leads</h1>
          <p className="text-muted-foreground mt-2">
            Configure e gerencie a captura e integração de leads
          </p>
        </div>

        <Tabs defaultValue="leads" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="leads">
              <Users className="w-4 h-4 mr-2" />
              Leads
            </TabsTrigger>
            <TabsTrigger value="capture">
              <Mail className="w-4 h-4 mr-2" />
              Captura
            </TabsTrigger>
            <TabsTrigger value="integrations">
              <Database className="w-4 h-4 mr-2" />
              Integrações
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </TabsTrigger>
          </TabsList>

          <TabsContent value="leads">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-semibold">Lista de Leads</h2>
                  <p className="text-muted-foreground">Gerencie todos os leads capturados pelo seu funil</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar
                  </Button>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Lead
                  </Button>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Leads Recentes</CardTitle>
                    <div className="flex gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Todos</SelectItem>
                          <SelectItem value="new">Novos</SelectItem>
                          <SelectItem value="qualified">Qualificados</SelectItem>
                          <SelectItem value="converted">Convertidos</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Nome</th>
                          <th className="text-left p-2">Email</th>
                          <th className="text-left p-2">Telefone</th>
                          <th className="text-left p-2">Status</th>
                          <th className="text-left p-2">Etapa</th>
                          <th className="text-left p-2">Data</th>
                          <th className="text-left p-2">Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leads.map((lead) => (
                          <tr key={lead.id} className="border-b">
                            <td className="p-2 font-medium">{lead.name}</td>
                            <td className="p-2">{lead.email}</td>
                            <td className="p-2">{lead.phone}</td>
                            <td className="p-2">
                              <Badge variant={
                                lead.status === 'Convertido' ? 'default' :
                                lead.status === 'Qualificado' ? 'secondary' : 'outline'
                              }>
                                {lead.status}
                              </Badge>
                            </td>
                            <td className="p-2">{lead.step}</td>
                            <td className="p-2">{lead.date}</td>
                            <td className="p-2">
                              <Button variant="ghost" size="sm">Ver</Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="capture">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações de Captura</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Captura automática de email</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Validação de email em tempo real</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Captura de telefone obrigatória</Label>
                    <Switch />
                  </div>

                  <div>
                    <Label>Campos personalizados</Label>
                    <div className="mt-2 space-y-2">
                      <Input placeholder="Nome do campo personalizado" />
                      <Button variant="outline" size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar Campo
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Opt-in e Conformidade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Double opt-in</Label>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Checkbox LGPD obrigatório</Label>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label>Texto do opt-in</Label>
                    <Input 
                      defaultValue="Aceito receber comunicações por email"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Link da política de privacidade</Label>
                    <Input 
                      placeholder="https://seusite.com/privacidade"
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="integrations">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Integrações Ativas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                        <Mail className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">MailChimp</p>
                        <p className="text-sm text-muted-foreground">Email Marketing</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-green-600">Conectado</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                        <Database className="w-4 h-4 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium">HubSpot</p>
                        <p className="text-sm text-muted-foreground">CRM</p>
                      </div>
                    </div>
                    <Badge variant="outline">Desconectado</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Adicionar Integração</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Tipo de integração</Label>
                    <Select>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Selecione uma integração" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mailchimp">MailChimp</SelectItem>
                        <SelectItem value="hubspot">HubSpot</SelectItem>
                        <SelectItem value="rdstation">RD Station</SelectItem>
                        <SelectItem value="activecompaign">ActiveCampaign</SelectItem>
                        <SelectItem value="webhook">Webhook</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>API Key / Token</Label>
                    <Input 
                      type="password"
                      placeholder="Cole sua API key aqui"
                      className="mt-2"
                    />
                  </div>

                  <Button className="w-full">
                    Conectar Integração
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações Gerais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Email de notificação</Label>
                    <Input 
                      type="email"
                      placeholder="admin@seudominio.com"
                      className="mt-2"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Notificar novos leads por email</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Backup automático dos dados</Label>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label>Retenção de dados (dias)</Label>
                    <Input 
                      type="number"
                      defaultValue="365"
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Automações</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Email de boas-vindas automático</Label>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Segmentação automática</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Score de leads automático</Label>
                    <Switch />
                  </div>

                  <Button variant="outline" className="w-full">
                    Configurar Automações
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Leads;