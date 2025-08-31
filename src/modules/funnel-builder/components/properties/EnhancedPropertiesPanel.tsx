import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Settings, Palette, Eye, RotateCcw, ChevronDown } from "lucide-react";

interface ComponentInstance {
  id: string;
  type: string;
  name: string;
  properties: Record<string, any>;
  style?: Record<string, any>;
}

interface EnhancedPropertiesPanelProps {
  selectedComponent: ComponentInstance | null;
  onUpdateComponent: (componentId: string, updates: Partial<ComponentInstance>) => void;
}

const EnhancedPropertiesPanel: React.FC<EnhancedPropertiesPanelProps> = ({
  selectedComponent,
  onUpdateComponent
}) => {
  const [activeTab, setActiveTab] = useState("properties");

  if (!selectedComponent) {
    return (
      <div className="h-full flex items-center justify-center p-4">
        <div className="text-center">
          <Settings className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">
            Selecione um componente para editar suas propriedades
          </p>
        </div>
      </div>
    );
  }

  const updateProperty = (key: string, value: any) => {
    onUpdateComponent(selectedComponent.id, {
      properties: {
        ...selectedComponent.properties,
        [key]: value
      }
    });
  };

  const updateStyle = (key: string, value: any) => {
    onUpdateComponent(selectedComponent.id, {
      style: {
        ...selectedComponent.style,
        [key]: value
      }
    });
  };

  const renderPropertiesTab = () => {
    const type = selectedComponent.type;
    
    switch (type) {
      case 'text':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="content">Conteúdo</Label>
              <Textarea
                id="content"
                value={selectedComponent.properties.content || ''}
                onChange={(e) => updateProperty('content', e.target.value)}
                placeholder="Digite seu texto aqui"
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="fontFamily">Fonte</Label>
              <Select value={selectedComponent.properties.fontFamily || 'Inter'} onValueChange={(value) => updateProperty('fontFamily', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Inter">Inter</SelectItem>
                  <SelectItem value="Arial">Arial</SelectItem>
                  <SelectItem value="Georgia">Georgia</SelectItem>
                  <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'heading':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="content">Conteúdo</Label>
              <Input
                id="content"
                value={selectedComponent.properties.content || ''}
                onChange={(e) => updateProperty('content', e.target.value)}
                placeholder="Seu Título Aqui"
              />
            </div>
            <div>
              <Label htmlFor="level">Nível do título</Label>
              <Select value={selectedComponent.properties.level || 'h2'} onValueChange={(value) => updateProperty('level', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="h1">H1</SelectItem>
                  <SelectItem value="h2">H2</SelectItem>
                  <SelectItem value="h3">H3</SelectItem>
                  <SelectItem value="h4">H4</SelectItem>
                  <SelectItem value="h5">H5</SelectItem>
                  <SelectItem value="h6">H6</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'button':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="text">Texto do botão</Label>
              <Input
                id="text"
                value={selectedComponent.properties.text || ''}
                onChange={(e) => updateProperty('text', e.target.value)}
                placeholder="Clique Aqui"
              />
            </div>
            <div>
              <Label htmlFor="type">Tipo</Label>
              <Select value={selectedComponent.properties.type || 'primary'} onValueChange={(value) => updateProperty('type', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Primário</SelectItem>
                  <SelectItem value="secondary">Secundário</SelectItem>
                  <SelectItem value="outline">Contorno</SelectItem>
                  <SelectItem value="ghost">Fantasma</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="size">Tamanho</Label>
              <Select value={selectedComponent.properties.size || 'medium'} onValueChange={(value) => updateProperty('size', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Pequeno</SelectItem>
                  <SelectItem value="medium">Médio</SelectItem>
                  <SelectItem value="large">Grande</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="action">Ação</Label>
              <Select value={selectedComponent.properties.action || 'next-step'} onValueChange={(value) => updateProperty('action', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="next-step">Próxima etapa</SelectItem>
                  <SelectItem value="submit">Enviar formulário</SelectItem>
                  <SelectItem value="url">Abrir URL</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="src">URL da imagem</Label>
              <Input
                id="src"
                value={selectedComponent.properties.src || ''}
                onChange={(e) => updateProperty('src', e.target.value)}
                placeholder="https://..."
              />
            </div>
            <div>
              <Label htmlFor="alt">Texto alternativo</Label>
              <Input
                id="alt"
                value={selectedComponent.properties.alt || ''}
                onChange={(e) => updateProperty('alt', e.target.value)}
                placeholder="Descrição da imagem"
              />
            </div>
            <div>
              <Label htmlFor="objectFit">Ajuste da imagem</Label>
              <Select value={selectedComponent.properties.objectFit || 'cover'} onValueChange={(value) => updateProperty('objectFit', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cover">Cobrir</SelectItem>
                  <SelectItem value="contain">Conter</SelectItem>
                  <SelectItem value="fill">Preencher</SelectItem>
                  <SelectItem value="none">Nenhum</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'video':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="src">URL do vídeo</Label>
              <Input
                id="src"
                value={selectedComponent.properties.src || ''}
                onChange={(e) => updateProperty('src', e.target.value)}
                placeholder="https://..."
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="autoplay">Reprodução automática</Label>
              <Switch
                id="autoplay"
                checked={selectedComponent.properties.autoplay || false}
                onCheckedChange={(checked) => updateProperty('autoplay', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="controls">Mostrar controles</Label>
              <Switch
                id="controls"
                checked={selectedComponent.properties.controls !== false}
                onCheckedChange={(checked) => updateProperty('controls', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="loop">Loop</Label>
              <Switch
                id="loop"
                checked={selectedComponent.properties.loop || false}
                onCheckedChange={(checked) => updateProperty('loop', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="muted">Sem som</Label>
              <Switch
                id="muted"
                checked={selectedComponent.properties.muted || false}
                onCheckedChange={(checked) => updateProperty('muted', checked)}
              />
            </div>
          </div>
        );

      case 'input':
      case 'email-input':
      case 'phone-input':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Campo de Texto"
              />
            </div>
            <div>
              <Label htmlFor="placeholder">Placeholder</Label>
              <Input
                id="placeholder"
                value={selectedComponent.properties.placeholder || ''}
                onChange={(e) => updateProperty('placeholder', e.target.value)}
                placeholder="Digite aqui..."
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="required">Obrigatório</Label>
              <Switch
                id="required"
                checked={selectedComponent.properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
            </div>
            {type === 'input' && (
              <div>
                <Label htmlFor="type">Tipo de input</Label>
                <Select value={selectedComponent.properties.type || 'text'} onValueChange={(value) => updateProperty('type', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Texto</SelectItem>
                    <SelectItem value="number">Número</SelectItem>
                    <SelectItem value="date">Data</SelectItem>
                    <SelectItem value="password">Senha</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        );

      case 'textarea':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Mensagem"
              />
            </div>
            <div>
              <Label htmlFor="placeholder">Placeholder</Label>
              <Input
                id="placeholder"
                value={selectedComponent.properties.placeholder || ''}
                onChange={(e) => updateProperty('placeholder', e.target.value)}
                placeholder="Digite sua mensagem..."
              />
            </div>
            <div>
              <Label>Linhas</Label>
              <Slider
                value={[selectedComponent.properties.rows || 4]}
                onValueChange={(value) => updateProperty('rows', value[0])}
                max={10}
                min={2}
                step={1}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.rows || 4} linhas
              </p>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="required">Obrigatório</Label>
              <Switch
                id="required"
                checked={selectedComponent.properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
            </div>
          </div>
        );

      case 'select':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Selecione uma opção"
              />
            </div>
            <div>
              <Label>Opções</Label>
              <div className="space-y-2 mt-2">
                {(selectedComponent.properties.options || []).map((option: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...(selectedComponent.properties.options || [])];
                        newOptions[index] = e.target.value;
                        updateProperty('options', newOptions);
                      }}
                      placeholder={`Opção ${index + 1}`}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newOptions = (selectedComponent.properties.options || []).filter((_: string, i: number) => i !== index);
                        updateProperty('options', newOptions);
                      }}
                    >
                      Remover
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={() => {
                    const newOptions = [...(selectedComponent.properties.options || []), ''];
                    updateProperty('options', newOptions);
                  }}
                >
                  Adicionar Opção
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="multiple">Seleção múltipla</Label>
              <Switch
                id="multiple"
                checked={selectedComponent.properties.multiple || false}
                onCheckedChange={(checked) => updateProperty('multiple', checked)}
              />
            </div>
          </div>
        );

      case 'checkbox':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Aceito os termos"
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="checked">Marcado por padrão</Label>
              <Switch
                id="checked"
                checked={selectedComponent.properties.checked || false}
                onCheckedChange={(checked) => updateProperty('checked', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="required">Obrigatório</Label>
              <Switch
                id="required"
                checked={selectedComponent.properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
            </div>
          </div>
        );

      case 'radio':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Escolha uma opção"
              />
            </div>
            <div>
              <Label>Opções</Label>
              <div className="space-y-2 mt-2">
                {(selectedComponent.properties.options || []).map((option: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...(selectedComponent.properties.options || [])];
                        newOptions[index] = e.target.value;
                        updateProperty('options', newOptions);
                      }}
                      placeholder={`Opção ${index + 1}`}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newOptions = (selectedComponent.properties.options || []).filter((_: string, i: number) => i !== index);
                        updateProperty('options', newOptions);
                      }}
                    >
                      Remover
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={() => {
                    const newOptions = [...(selectedComponent.properties.options || []), ''];
                    updateProperty('options', newOptions);
                  }}
                >
                  Adicionar Opção
                </Button>
              </div>
            </div>
          </div>
        );

      case 'options':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="question">Pergunta</Label>
              <Input
                id="question"
                value={selectedComponent.properties.question || ''}
                onChange={(e) => updateProperty('question', e.target.value)}
                placeholder="Qual a questão a ser respondida?"
              />
            </div>
            <div>
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={selectedComponent.properties.description || ''}
                onChange={(e) => updateProperty('description', e.target.value)}
                placeholder="Digite uma descrição de ajuda"
                rows={3}
              />
            </div>
            <div>
              <Label>Opções</Label>
              <div className="space-y-2 mt-2">
                {(selectedComponent.properties.options || []).map((option: any, index: number) => (
                  <div key={index} className="space-y-2 p-3 border rounded-md">
                    <Input
                      value={option.text || ''}
                      onChange={(e) => {
                        const newOptions = [...(selectedComponent.properties.options || [])];
                        newOptions[index] = { ...option, text: e.target.value };
                        updateProperty('options', newOptions);
                      }}
                      placeholder={`Opção ${index + 1}`}
                    />
                    <Input
                      value={option.image || ''}
                      onChange={(e) => {
                        const newOptions = [...(selectedComponent.properties.options || [])];
                        newOptions[index] = { ...option, image: e.target.value };
                        updateProperty('options', newOptions);
                      }}
                      placeholder="URL da imagem (opcional)"
                    />
                    <div className="flex justify-between items-center">
                      <Label className="text-sm">Peso:</Label>
                      <Input
                        type="number"
                        className="w-20"
                        value={option.weight || 0}
                        onChange={(e) => {
                          const newOptions = [...(selectedComponent.properties.options || [])];
                          newOptions[index] = { ...option, weight: parseInt(e.target.value) || 0 };
                          updateProperty('options', newOptions);
                        }}
                      />
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newOptions = (selectedComponent.properties.options || []).filter((_: any, i: number) => i !== index);
                        updateProperty('options', newOptions);
                      }}
                    >
                      Remover
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={() => {
                    const newOptions = [...(selectedComponent.properties.options || []), { id: Date.now().toString(), text: '', image: '', weight: 0 }];
                    updateProperty('options', newOptions);
                  }}
                >
                  Adicionar Opção
                </Button>
              </div>
            </div>
            <div>
              <Label htmlFor="layout">Layout</Label>
              <Select value={selectedComponent.properties.layout || 'grid-cols-2'} onValueChange={(value) => updateProperty('layout', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grid-cols-1">1 Coluna</SelectItem>
                  <SelectItem value="grid-cols-2">2 Colunas</SelectItem>
                  <SelectItem value="grid-cols-3">3 Colunas</SelectItem>
                  <SelectItem value="grid-cols-4">4 Colunas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="multipleSelection">Seleção múltipla</Label>
              <Switch
                id="multipleSelection"
                checked={selectedComponent.properties.multipleSelection || false}
                onCheckedChange={(checked) => updateProperty('multipleSelection', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="showImages">Mostrar imagens</Label>
              <Switch
                id="showImages"
                checked={selectedComponent.properties.showImages !== false}
                onCheckedChange={(checked) => updateProperty('showImages', checked)}
              />
            </div>
          </div>
        );

      case 'weight':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Título</Label>
              <Input
                id="title"
                value={selectedComponent.properties.title || ''}
                onChange={(e) => updateProperty('title', e.target.value)}
                placeholder="Selecione seu peso"
              />
            </div>
            <div>
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={selectedComponent.properties.description || ''}
                onChange={(e) => updateProperty('description', e.target.value)}
                placeholder="Escolha a faixa que melhor representa seu peso atual"
                rows={2}
              />
            </div>
            <div>
              <Label htmlFor="unit">Unidade</Label>
              <Select value={selectedComponent.properties.unit || 'kg'} onValueChange={(value) => updateProperty('unit', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Quilogramas (kg)</SelectItem>
                  <SelectItem value="lb">Libras (lb)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="style">Estilo</Label>
              <Select value={selectedComponent.properties.style || 'slider'} onValueChange={(value) => updateProperty('style', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slider">Slider</SelectItem>
                  <SelectItem value="buttons">Botões</SelectItem>
                  <SelectItem value="cards">Cards</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'altura':
      case 'height':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Altura"
              />
            </div>
            <div>
              <Label htmlFor="inputType">Tipo de Input</Label>
              <Select value={selectedComponent.properties.inputType || 'ruler'} onValueChange={(value) => updateProperty('inputType', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ruler">Régua</SelectItem>
                  <SelectItem value="input">Campo de texto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="unit">Unidade padrão</Label>
              <Select value={selectedComponent.properties.unit || 'cm'} onValueChange={(value) => updateProperty('unit', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cm">Centímetros (cm)</SelectItem>
                  <SelectItem value="pol">Polegadas (pol)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Valor mínimo</Label>
              <Slider
                value={[selectedComponent.properties.min || 100]}
                onValueChange={(value) => updateProperty('min', value[0])}
                max={200}
                min={50}
                step={5}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.min || 100} cm
              </p>
            </div>
            <div>
              <Label>Valor máximo</Label>
              <Slider
                value={[selectedComponent.properties.max || 250]}
                onValueChange={(value) => updateProperty('max', value[0])}
                max={300}
                min={150}
                step={5}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.max || 250} cm
              </p>
            </div>
            <div>
              <Label>Valor padrão</Label>
              <Slider
                value={[selectedComponent.properties.defaultValue || 180]}
                onValueChange={(value) => updateProperty('defaultValue', value[0])}
                max={selectedComponent.properties.max || 250}
                min={selectedComponent.properties.min || 100}
                step={1}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.defaultValue || 180} cm
              </p>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="required">Campo obrigatório</Label>
              <Switch
                id="required"
                checked={selectedComponent.properties.required === true}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <ChevronDown className="h-4 w-4" />
                AVANÇADO
              </h4>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="id">ID/Name</Label>
                  <Input
                    id="id"
                    value={selectedComponent.properties.id || selectedComponent.properties.name || ''}
                    onChange={(e) => {
                      updateProperty('id', e.target.value);
                      updateProperty('name', e.target.value);
                    }}
                    placeholder="altura_usuario"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'peso':
      case 'weight':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Peso"
              />
            </div>
            <div>
              <Label htmlFor="inputType">Tipo de Input</Label>
              <Select value={selectedComponent.properties.inputType || 'ruler'} onValueChange={(value) => updateProperty('inputType', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ruler">Régua</SelectItem>
                  <SelectItem value="input">Campo de texto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="unit">Unidade padrão</Label>
              <Select value={selectedComponent.properties.unit || 'kg'} onValueChange={(value) => updateProperty('unit', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Quilogramas (kg)</SelectItem>
                  <SelectItem value="lb">Libras (lb)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Valor mínimo</Label>
              <Slider
                value={[selectedComponent.properties.min || 30]}
                onValueChange={(value) => updateProperty('min', value[0])}
                max={100}
                min={20}
                step={5}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.min || 30} kg
              </p>
            </div>
            <div>
              <Label>Valor máximo</Label>
              <Slider
                value={[selectedComponent.properties.max || 200]}
                onValueChange={(value) => updateProperty('max', value[0])}
                max={300}
                min={100}
                step={5}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.max || 200} kg
              </p>
            </div>
            <div>
              <Label>Valor padrão</Label>
              <Slider
                value={[selectedComponent.properties.defaultValue || 70]}
                onValueChange={(value) => updateProperty('defaultValue', value[0])}
                max={selectedComponent.properties.max || 200}
                min={selectedComponent.properties.min || 30}
                step={1}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.defaultValue || 70} kg
              </p>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="required">Campo obrigatório</Label>
              <Switch
                id="required"
                checked={selectedComponent.properties.required === true}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <ChevronDown className="h-4 w-4" />
                AVANÇADO
              </h4>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="id">ID/Name</Label>
                  <Input
                    id="id"
                    value={selectedComponent.properties.id || selectedComponent.properties.name || ''}
                    onChange={(e) => {
                      updateProperty('id', e.target.value);
                      updateProperty('name', e.target.value);
                    }}
                    placeholder="peso_usuario"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'progress-bar':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={selectedComponent.properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Progresso"
              />
            </div>
            <div>
              <Label>Passo atual</Label>
              <Slider
                value={[selectedComponent.properties.current || 1]}
                onValueChange={(value) => updateProperty('current', value[0])}
                max={selectedComponent.properties.total || 5}
                min={1}
                step={1}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.current || 1} de {selectedComponent.properties.total || 5}
              </p>
            </div>
            <div>
              <Label>Total de passos</Label>
              <Slider
                value={[selectedComponent.properties.total || 5]}
                onValueChange={(value) => updateProperty('total', value[0])}
                max={20}
                min={2}
                step={1}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.total || 5} passos
              </p>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="showPercentage">Mostrar porcentagem</Label>
              <Switch
                id="showPercentage"
                checked={selectedComponent.properties.showPercentage !== false}
                onCheckedChange={(checked) => updateProperty('showPercentage', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="showSteps">Mostrar passos</Label>
              <Switch
                id="showSteps"
                checked={selectedComponent.properties.showSteps !== false}
                onCheckedChange={(checked) => updateProperty('showSteps', checked)}
              />
            </div>
          </div>
        );

      case 'countdown':
        return (
          <div className="space-y-4">
            <div>
              <Label>Duração (segundos)</Label>
              <Slider
                value={[selectedComponent.properties.duration || 300]}
                onValueChange={(value) => updateProperty('duration', value[0])}
                max={3600}
                min={30}
                step={30}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {Math.floor((selectedComponent.properties.duration || 300) / 60)}:{String((selectedComponent.properties.duration || 300) % 60).padStart(2, '0')}
              </p>
            </div>
            <div>
              <Label htmlFor="format">Formato</Label>
              <Select value={selectedComponent.properties.format || 'mm:ss'} onValueChange={(value) => updateProperty('format', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mm:ss">mm:ss</SelectItem>
                  <SelectItem value="hh:mm:ss">hh:mm:ss</SelectItem>
                  <SelectItem value="ss">ss</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="message">Mensagem ao finalizar</Label>
              <Input
                id="message"
                value={selectedComponent.properties.message || ''}
                onChange={(e) => updateProperty('message', e.target.value)}
                placeholder="Tempo esgotado!"
              />
            </div>
          </div>
        );

      case 'testimonial':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nome</Label>
              <Input
                id="name"
                value={selectedComponent.properties.name || ''}
                onChange={(e) => updateProperty('name', e.target.value)}
                placeholder="João Silva"
              />
            </div>
            <div>
              <Label htmlFor="role">Cargo/Função</Label>
              <Input
                id="role"
                value={selectedComponent.properties.role || ''}
                onChange={(e) => updateProperty('role', e.target.value)}
                placeholder="Cliente Satisfeito"
              />
            </div>
            <div>
              <Label htmlFor="content">Depoimento</Label>
              <Textarea
                id="content"
                value={selectedComponent.properties.content || ''}
                onChange={(e) => updateProperty('content', e.target.value)}
                placeholder="Excelente produto! Recomendo para todos."
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="avatar">Avatar (URL)</Label>
              <Input
                id="avatar"
                value={selectedComponent.properties.avatar || ''}
                onChange={(e) => updateProperty('avatar', e.target.value)}
                placeholder="https://..."
              />
            </div>
            <div>
              <Label>Avaliação</Label>
              <Slider
                value={[selectedComponent.properties.rating || 5]}
                onValueChange={(value) => updateProperty('rating', value[0])}
                max={5}
                min={1}
                step={1}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {selectedComponent.properties.rating || 5} estrelas
              </p>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="showStars">Mostrar estrelas</Label>
              <Switch
                id="showStars"
                checked={selectedComponent.properties.showStars !== false}
                onCheckedChange={(checked) => updateProperty('showStars', checked)}
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nome do componente</Label>
              <Input
                id="name"
                value={selectedComponent.name || ''}
                onChange={(e) => onUpdateComponent(selectedComponent.id, { name: e.target.value })}
                placeholder="Nome do componente"
              />
            </div>
            <div>
              <Label>Tipo</Label>
              <Badge variant="outline">{selectedComponent.type}</Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              Propriedades específicas não configuradas para este tipo de componente.
            </div>
          </div>
        );
    }
  };

  const renderAppearanceTab = () => {
    return (
      <div className="space-y-4">
        <div>
          <Label>Cor de fundo</Label>
          <div className="flex gap-2 mt-2">
            <Input
              type="color"
              value={selectedComponent.style?.backgroundColor || '#ffffff'}
              onChange={(e) => updateStyle('backgroundColor', e.target.value)}
              className="w-12 h-8 p-0 border"
            />
            <Input
              value={selectedComponent.style?.backgroundColor || '#ffffff'}
              onChange={(e) => updateStyle('backgroundColor', e.target.value)}
              placeholder="#ffffff"
            />
          </div>
        </div>
        
        <div>
          <Label>Cor do texto</Label>
          <div className="flex gap-2 mt-2">
            <Input
              type="color"
              value={selectedComponent.style?.color || '#000000'}
              onChange={(e) => updateStyle('color', e.target.value)}
              className="w-12 h-8 p-0 border"
            />
            <Input
              value={selectedComponent.style?.color || '#000000'}
              onChange={(e) => updateStyle('color', e.target.value)}
              placeholder="#000000"
            />
          </div>
        </div>
        
        <div>
          <Label>Tamanho da fonte</Label>
          <Slider
            value={[parseInt(selectedComponent.style?.fontSize || '16')]}
            onValueChange={(value) => updateStyle('fontSize', `${value[0]}px`)}
            max={48}
            min={8}
            step={1}
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">
            {selectedComponent.style?.fontSize || '16px'}
          </p>
        </div>
        
        <div>
          <Label>Espaçamento interno</Label>
          <Slider
            value={[parseInt(selectedComponent.style?.padding || '16')]}
            onValueChange={(value) => updateStyle('padding', `${value[0]}px`)}
            max={64}
            min={0}
            step={4}
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">
            {selectedComponent.style?.padding || '16px'}
          </p>
        </div>
        
        <div>
          <Label htmlFor="borderRadius">Borda arredondada</Label>
          <Slider
            value={[parseInt(selectedComponent.style?.borderRadius || '8')]}
            onValueChange={(value) => updateStyle('borderRadius', `${value[0]}px`)}
            max={32}
            min={0}
            step={2}
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">
            {selectedComponent.style?.borderRadius || '8px'}
          </p>
        </div>
        
        <div>
          <Label htmlFor="textAlign">Alinhamento do texto</Label>
          <Select value={selectedComponent.style?.textAlign || 'left'} onValueChange={(value) => updateStyle('textAlign', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="left">Esquerda</SelectItem>
              <SelectItem value="center">Centro</SelectItem>
              <SelectItem value="right">Direita</SelectItem>
              <SelectItem value="justify">Justificado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  };

  const renderDisplayTab = () => {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="visible">Visível</Label>
          <Switch
            id="visible"
            checked={selectedComponent.properties.visible !== false}
            onCheckedChange={(checked) => updateProperty('visible', checked)}
          />
        </div>
        
        <div>
          <Label htmlFor="animationType">Animação de entrada</Label>
          <Select value={selectedComponent.properties.animationType || 'none'} onValueChange={(value) => updateProperty('animationType', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Nenhuma</SelectItem>
              <SelectItem value="fadeIn">Fade In</SelectItem>
              <SelectItem value="slideUp">Slide Up</SelectItem>
              <SelectItem value="slideDown">Slide Down</SelectItem>
              <SelectItem value="zoomIn">Zoom In</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label>Delay da animação (ms)</Label>
          <Slider
            value={[selectedComponent.properties.animationDelay || 0]}
            onValueChange={(value) => updateProperty('animationDelay', value[0])}
            max={3000}
            min={0}
            step={100}
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">
            {selectedComponent.properties.animationDelay || 0}ms
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <Label htmlFor="required">Campo obrigatório</Label>
          <Switch
            id="required"
            checked={selectedComponent.properties.required || false}
            onCheckedChange={(checked) => updateProperty('required', checked)}
          />
        </div>
      </div>
    );
  };

  const resetToDefaults = () => {
    onUpdateComponent(selectedComponent.id, {
      properties: {},
      style: {}
    });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 p-4 border-b">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">{selectedComponent.name || selectedComponent.type}</h3>
          <Button variant="ghost" size="sm" onClick={resetToDefaults}>
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Edite as propriedades do componente selecionado
        </p>
      </div>
      
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="properties">
                <Settings className="w-4 h-4 mr-2" />
                Propriedades
              </TabsTrigger>
              <TabsTrigger value="appearance">
                <Palette className="w-4 h-4 mr-2" />
                Aparência
              </TabsTrigger>
              <TabsTrigger value="display">
                <Eye className="w-4 h-4 mr-2" />
                Exibição
              </TabsTrigger>
            </TabsList>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            <TabsContent value="properties" className="mt-0">
              {renderPropertiesTab()}
            </TabsContent>
            
            <TabsContent value="appearance" className="mt-0">
              {renderAppearanceTab()}
            </TabsContent>
            
            <TabsContent value="display" className="mt-0">
              {renderDisplayTab()}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default EnhancedPropertiesPanel;