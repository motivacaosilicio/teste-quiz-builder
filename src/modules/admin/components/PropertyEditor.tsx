import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus, Trash2, Save, Eye } from "lucide-react";
import { AdminComponentInstance, PropertyDefinition, ValidationRule } from '../types';
import { useAdminBuilder } from '../hooks/useAdminBuilder';

interface PropertyEditorProps {
  component: AdminComponentInstance | null;
}

const PropertyEditor: React.FC<PropertyEditorProps> = ({ component }) => {
  const { updateComponent } = useAdminBuilder();
  const [editedComponent, setEditedComponent] = useState<AdminComponentInstance | null>(null);
  const [newProperty, setNewProperty] = useState<PropertyDefinition>({
    key: '',
    label: '',
    type: 'string',
    default: ''
  });
  const [newValidation, setNewValidation] = useState<ValidationRule>({
    field: '',
    type: 'required',
    message: ''
  });

  useEffect(() => {
    setEditedComponent(component);
  }, [component]);

  if (!editedComponent) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">
            Selecione um componente para editar suas propriedades
          </p>
        </CardContent>
      </Card>
    );
  }

  const handleUpdateComponent = (updates: Partial<AdminComponentInstance>) => {
    if (!editedComponent) return;
    
    const updated = { ...editedComponent, ...updates };
    setEditedComponent(updated);
  };

  const handleSaveComponent = async () => {
    if (!editedComponent) return;
    await updateComponent(editedComponent.id, editedComponent);
  };

  const propertyTypes = [
    { value: 'string', label: 'Texto' },
    { value: 'number', label: 'Número' },
    { value: 'boolean', label: 'Verdadeiro/Falso' },
    { value: 'color', label: 'Cor' },
    { value: 'select', label: 'Seleção' },
    { value: 'textarea', label: 'Texto Longo' }
  ];

  const validationTypes = [
    { value: 'required', label: 'Obrigatório' },
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Telefone' },
    { value: 'min', label: 'Valor Mínimo' },
    { value: 'max', label: 'Valor Máximo' },
    { value: 'pattern', label: 'Padrão (Regex)' }
  ];

  const addProperty = () => {
    if (!newProperty.key || !newProperty.label) return;

    const properties = { ...editedComponent.properties };
    properties[newProperty.key] = newProperty.default;

    handleUpdateComponent({ properties });
    
    setNewProperty({
      key: '',
      label: '',
      type: 'string',
      default: ''
    });
  };

  const removeProperty = (key: string) => {
    const properties = { ...editedComponent.properties };
    delete properties[key];
    handleUpdateComponent({ properties });
  };

  const updateProperty = (key: string, value: any) => {
    const properties = { ...editedComponent.properties };
    properties[key] = value;
    handleUpdateComponent({ properties });
  };

  const addValidationRule = () => {
    if (!newValidation.field || !newValidation.message) return;

    const validation = [...(editedComponent.validation || []), newValidation];
    handleUpdateComponent({ validation });
    
    setNewValidation({
      field: '',
      type: 'required',
      message: ''
    });
  };

  const removeValidationRule = (index: number) => {
    const validation = [...(editedComponent.validation || [])];
    validation.splice(index, 1);
    handleUpdateComponent({ validation });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>{editedComponent.name}</CardTitle>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline">{editedComponent.type}</Badge>
                <Badge variant="outline">{editedComponent.category}</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button size="sm" onClick={handleSaveComponent}>
                <Save className="w-4 h-4 mr-2" />
                Salvar
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Básico</TabsTrigger>
          <TabsTrigger value="properties">Propriedades</TabsTrigger>
          <TabsTrigger value="style">Estilo</TabsTrigger>
          <TabsTrigger value="validation">Validação</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <Card>
            <CardHeader>
              <CardTitle>Configurações Básicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="component-name">Nome do Componente</Label>
                <Input
                  id="component-name"
                  value={editedComponent.name}
                  onChange={(e) => handleUpdateComponent({ name: e.target.value })}
                />
              </div>
              
              <div>
                <Label htmlFor="component-type">Tipo</Label>
                <Select
                  value={editedComponent.type}
                  onValueChange={(value) => handleUpdateComponent({ type: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Texto</SelectItem>
                    <SelectItem value="heading">Cabeçalho</SelectItem>
                    <SelectItem value="button">Botão</SelectItem>
                    <SelectItem value="input">Campo de Entrada</SelectItem>
                    <SelectItem value="textarea">Área de Texto</SelectItem>
                    <SelectItem value="select">Seleção</SelectItem>
                    <SelectItem value="checkbox">Checkbox</SelectItem>
                    <SelectItem value="radio">Radio</SelectItem>
                    <SelectItem value="image">Imagem</SelectItem>
                    <SelectItem value="video">Vídeo</SelectItem>
                    <SelectItem value="options">Opções</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="component-category">Categoria</Label>
                <Select
                  value={editedComponent.category}
                  onValueChange={(value) => handleUpdateComponent({ category: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="content">Conteúdo</SelectItem>
                    <SelectItem value="form">Formulário</SelectItem>
                    <SelectItem value="media">Mídia</SelectItem>
                    <SelectItem value="gamification">Gamificação</SelectItem>
                    <SelectItem value="layout">Layout</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="component-active"
                  checked={editedComponent.isActive}
                  onCheckedChange={(checked) => handleUpdateComponent({ isActive: checked })}
                />
                <Label htmlFor="component-active">Componente Ativo</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="properties">
          <Card>
            <CardHeader>
              <CardTitle>Propriedades do Componente</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Existing Properties */}
              <Accordion type="single" collapsible className="w-full mb-6">
                <AccordionItem value="existing">
                  <AccordionTrigger>Propriedades Existentes</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      {Object.entries(editedComponent.properties || {}).map(([key, value]) => (
                        <div key={key} className="flex items-center gap-4 p-3 border rounded-lg">
                          <div className="flex-1">
                            <Label>{key}</Label>
                            <Input
                              value={String(value)}
                              onChange={(e) => updateProperty(key, e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeProperty(key)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              {/* Add New Property */}
              <div className="space-y-4 p-4 border rounded-lg">
                <h4 className="font-medium">Adicionar Nova Propriedade</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Chave</Label>
                    <Input
                      value={newProperty.key}
                      onChange={(e) => setNewProperty(prev => ({ ...prev, key: e.target.value }))}
                      placeholder="Ex: backgroundColor"
                    />
                  </div>
                  <div>
                    <Label>Label</Label>
                    <Input
                      value={newProperty.label}
                      onChange={(e) => setNewProperty(prev => ({ ...prev, label: e.target.value }))}
                      placeholder="Ex: Cor de Fundo"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Tipo</Label>
                    <Select
                      value={newProperty.type}
                      onValueChange={(value) => setNewProperty(prev => ({ ...prev, type: value as any }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {propertyTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Valor Padrão</Label>
                    <Input
                      value={String(newProperty.default || '')}
                      onChange={(e) => setNewProperty(prev => ({ ...prev, default: e.target.value }))}
                      placeholder="Valor inicial"
                    />
                  </div>
                </div>
                <Button onClick={addProperty} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Propriedade
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="style">
          <Card>
            <CardHeader>
              <CardTitle>Propriedades de Estilo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(editedComponent.style || {}).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-4">
                    <Label className="w-32">{key}</Label>
                    <Input
                      value={String(value)}
                      onChange={(e) => {
                        const style = { ...editedComponent.style };
                        style[key] = e.target.value;
                        handleUpdateComponent({ style });
                      }}
                      className="flex-1"
                    />
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <Textarea
                  placeholder="Adicione CSS personalizado aqui..."
                  rows={6}
                  className="font-mono text-sm"
                />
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
              {/* Existing Validation Rules */}
              <div className="space-y-4 mb-6">
                {(editedComponent.validation || []).map((rule, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex gap-2 text-sm">
                        <Badge variant="outline">{rule.field}</Badge>
                        <Badge variant="outline">{rule.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{rule.message}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeValidationRule(index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Add New Validation Rule */}
              <div className="space-y-4 p-4 border rounded-lg">
                <h4 className="font-medium">Adicionar Regra de Validação</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Campo</Label>
                    <Select
                      value={newValidation.field}
                      onValueChange={(value) => setNewValidation(prev => ({ ...prev, field: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um campo" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(editedComponent.properties || {}).map(key => (
                          <SelectItem key={key} value={key}>
                            {key}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Tipo de Validação</Label>
                    <Select
                      value={newValidation.type}
                      onValueChange={(value) => setNewValidation(prev => ({ ...prev, type: value as any }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {validationTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Mensagem de Erro</Label>
                  <Input
                    value={newValidation.message}
                    onChange={(e) => setNewValidation(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Ex: Este campo é obrigatório"
                  />
                </div>
                {newValidation.type === 'min' || newValidation.type === 'max' || newValidation.type === 'pattern' ? (
                  <div>
                    <Label>Valor</Label>
                    <Input
                      value={String(newValidation.value || '')}
                      onChange={(e) => setNewValidation(prev => ({ ...prev, value: e.target.value }))}
                      placeholder={
                        newValidation.type === 'pattern' 
                          ? 'Ex: ^[a-zA-Z]+$' 
                          : 'Ex: 5'
                      }
                    />
                  </div>
                ) : null}
                <Button onClick={addValidationRule} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Regra
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PropertyEditor;
