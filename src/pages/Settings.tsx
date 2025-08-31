import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Globe, Shield, Zap, BarChart3, User, Save } from "lucide-react";

const Settings = () => {
  const [domain, setDomain] = useState('meu-funil.com');
  const [customDomain, setCustomDomain] = useState('');

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Configurações</h1>
          <p className="text-muted-foreground mt-2">
            Configure aspectos gerais e avançados do seu funil
          </p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="general">
              <Globe className="w-4 h-4 mr-2" />
              Geral
            </TabsTrigger>
            <TabsTrigger value="seo">
              <BarChart3 className="w-4 h-4 mr-2" />
              SEO
            </TabsTrigger>
            <TabsTrigger value="security">
              <Shield className="w-4 h-4 mr-2" />
              Segurança
            </TabsTrigger>
            <TabsTrigger value="performance">
              <Zap className="w-4 h-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="account">
              <User className="w-4 h-4 mr-2" />
              Conta
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informações Básicas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Nome do Funil</Label>
                    <Input 
                      defaultValue="Meu Funil Incrível"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Descrição</Label>
                    <Textarea 
                      defaultValue="Funil de conversão para captura de leads"
                      className="mt-2"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Categoria</Label>
                    <Select defaultValue="marketing">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="sales">Vendas</SelectItem>
                        <SelectItem value="education">Educação</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="services">Serviços</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Idioma padrão</Label>
                    <Select defaultValue="pt-br">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pt-br">Português (Brasil)</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Domínio e URL</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Domínio atual</Label>
                    <div className="flex items-center gap-2 mt-2">
                      <Input value={domain} disabled />
                      <Badge variant="outline" className="text-green-600">Ativo</Badge>
                    </div>
                  </div>

                  <div>
                    <Label>Domínio personalizado</Label>
                    <Input 
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      placeholder="meudominio.com"
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Configure um domínio próprio para seu funil
                    </p>
                  </div>

                  <Button variant="outline" className="w-full">
                    Configurar DNS
                  </Button>

                  <div className="flex items-center justify-between">
                    <Label>SSL/HTTPS</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Redirect WWW</Label>
                    <Switch />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="seo">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Meta Tags</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Título da página (Title)</Label>
                    <Input 
                      defaultValue="Meu Funil Incrível - Transforme Visitantes em Clientes"
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Máximo 60 caracteres
                    </p>
                  </div>

                  <div>
                    <Label>Descrição (Meta Description)</Label>
                    <Textarea 
                      defaultValue="Descubra como nosso funil pode transformar seus visitantes em clientes qualificados. Comece agora mesmo!"
                      className="mt-2"
                      rows={3}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Máximo 160 caracteres
                    </p>
                  </div>

                  <div>
                    <Label>Palavras-chave</Label>
                    <Input 
                      defaultValue="funil de vendas, conversão, leads, marketing digital"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>URL canônica</Label>
                    <Input 
                      defaultValue="https://meu-funil.com"
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Open Graph & Social</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Título OG</Label>
                    <Input 
                      defaultValue="Meu Funil Incrível"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Descrição OG</Label>
                    <Textarea 
                      defaultValue="Transforme visitantes em clientes com nosso funil de alta conversão"
                      className="mt-2"
                      rows={2}
                    />
                  </div>

                  <div>
                    <Label>Imagem OG</Label>
                    <Input 
                      placeholder="URL da imagem (1200x630px recomendado)"
                      className="mt-2"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Twitter Cards</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Facebook Pixel</Label>
                    <Switch />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Proteção e Privacidade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Proteção anti-spam</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>reCAPTCHA</Label>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Rate limiting</Label>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label>Chave do site reCAPTCHA</Label>
                    <Input 
                      type="password"
                      placeholder="Cole sua chave aqui"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>IP's bloqueados</Label>
                    <Textarea 
                      placeholder="Lista de IPs bloqueados (um por linha)"
                      className="mt-2"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Conformidade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Compliance LGPD</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Cookie consent</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Termo de uso obrigatório</Label>
                    <Switch />
                  </div>

                  <div>
                    <Label>Link da política de privacidade</Label>
                    <Input 
                      placeholder="https://seusite.com/privacidade"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Link dos termos de uso</Label>
                    <Input 
                      placeholder="https://seusite.com/termos"
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Otimizações</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Compressão de imagens</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Lazy loading</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Cache do navegador</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Minificação CSS/JS</Label>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label>CDN</Label>
                    <Select defaultValue="auto">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">Automático</SelectItem>
                        <SelectItem value="cloudflare">Cloudflare</SelectItem>
                        <SelectItem value="aws">AWS CloudFront</SelectItem>
                        <SelectItem value="disable">Desabilitado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Google Analytics ID</Label>
                    <Input 
                      placeholder="GA-XXXXXXXXX-X"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Google Tag Manager</Label>
                    <Input 
                      placeholder="GTM-XXXXXXX"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Facebook Pixel ID</Label>
                    <Input 
                      placeholder="123456789012345"
                      className="mt-2"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Hotjar</Label>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Analytics interno</Label>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="account">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informações da Conta</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Nome completo</Label>
                    <Input 
                      defaultValue="João da Silva"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Email</Label>
                    <Input 
                      type="email"
                      defaultValue="joao@email.com"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Empresa</Label>
                    <Input 
                      defaultValue="Minha Empresa LTDA"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Telefone</Label>
                    <Input 
                      defaultValue="(11) 99999-9999"
                      className="mt-2"
                    />
                  </div>

                  <Button variant="outline" className="w-full">
                    Alterar Senha
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Plano e Cobrança</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Plano Pro</p>
                      <p className="text-sm text-muted-foreground">R$ 97/mês</p>
                    </div>
                    <Badge>Ativo</Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Funnels criados</span>
                      <span>3/10</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Leads capturados</span>
                      <span>234/5000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Próxima cobrança</span>
                      <span>15/02/2024</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    Gerenciar Plano
                  </Button>

                  <Button variant="outline" className="w-full">
                    Histórico de Pagamentos
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-8 flex justify-end gap-4">
          <Button variant="outline">Cancelar</Button>
          <Button>
            <Save className="w-4 h-4 mr-2" />
            Salvar Configurações
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;