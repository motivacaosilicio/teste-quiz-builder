import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Copy } from "lucide-react";

interface ComponentEditorProps {
  selectedComponent?: any;
  onUpdateComponent?: (componentId: string, updates: any) => void;
}

const ComponentEditor: React.FC<ComponentEditorProps> = ({
  selectedComponent,
  onUpdateComponent
}) => {
  const [activeTab, setActiveTab] = useState("properties");

  const components = [
    { id: 'text', name: 'Texto', category: 'content', count: 12 },
    { id: 'button', name: 'Botão', category: 'content', count: 8 },
    { id: 'input', name: 'Campo de Entrada', category: 'form', count: 15 },
    { id: 'options', name: 'Opções', category: 'gamification', count: 6 },
    { id: 'image', name: 'Imagem', category: 'media', count: 10 },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Editor de Componentes</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie e edite os componentes do sistema
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="properties">Propriedades</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="validation">Validação</TabsTrigger>
          </TabsList>

          <TabsContent value="properties">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Componentes Registrados</CardTitle>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Novo Componente
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {components.map((component) => (
                      <div key={component.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                            <span className="text-sm font-medium">{component.name[0]}</span>
                          </div>
                          <div>
                            <p className="font-medium">{component.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {component.count} instâncias
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{component.category}</Badge>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Propriedades do Componente</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedComponent ? (
                    <div className="space-y-4">
                      <div>
                        <Label>Nome do Componente</Label>
                        <Input value={selectedComponent.name || ''} className="mt-2" />
                      </div>
                      
                      <div>
                        <Label>Categoria</Label>
                        <Input value={selectedComponent.category || ''} className="mt-2" />
                      </div>
                      
                      <div>
                        <Label>Descrição</Label>
                        <Input placeholder="Descrição do componente" className="mt-2" />
                      </div>
                      
                      <div>
                        <Label>Propriedades Padrão</Label>
                        <textarea 
                          className="w-full mt-2 p-3 border rounded-md"
                          rows={6}
                          placeholder="JSON das propriedades padrão"
                        />
                      </div>
                      
                      <Button className="w-full">
                        Salvar Alterações
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        Selecione um componente para editar suas propriedades
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="templates">
            <Card>
              <CardHeader>
                <CardTitle>Templates de Componentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {['Formulário Básico', 'Quiz Interativo', 'Landing Page'].map((template) => (
                    <Card key={template} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <h3 className="font-medium mb-2">{template}</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Template pré-configurado para {template.toLowerCase()}
                        </p>
                        <Button variant="outline" className="w-full">
                          Usar Template
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="validation">
            <Card>
              <CardHeader>
                <CardTitle>Regras de Validação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Validação de Formulários</h4>
                    <p className="text-sm text-muted-foreground">
                      Configure regras de validação para campos de formulário
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Validação de Quiz</h4>
                    <p className="text-sm text-muted-foreground">
                      Configure validação de respostas e pontuação
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Validação de Mídia</h4>
                    <p className="text-sm text-muted-foreground">
                      Configure validação de upload e formato de arquivos
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ComponentEditor;