import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ComponentInstance } from "@/modules/funnel-builder/types";
import { Plus, Trash2 } from "lucide-react";

interface EnhancedPropertiesPanelProps {
  component: ComponentInstance | null;
  onUpdateComponent: (componentId: string, properties: Record<string, any>) => void;
}

const EnhancedPropertiesPanel = ({ component, onUpdateComponent }: EnhancedPropertiesPanelProps) => {
  console.log('PropertiesPanel rendered with component:', component);

  if (!component) {
    return (
      <div className="p-6">
        <div className="text-center text-muted-foreground">
          <p>Selecione um componente para editar suas propriedades</p>
        </div>
      </div>
    );
  }

  const updateProperty = (key: string, value: any) => {
    console.log('Updating property:', key, value);
    const updatedProperties = { ...component.properties, [key]: value };
    onUpdateComponent(component.id, updatedProperties);
  };

  const updateStyle = (key: string, value: any) => {
    const updatedStyle = { ...component.style, [key]: value };
    onUpdateComponent(component.id, { style: updatedStyle });
  };

  const renderPropertiesTab = () => {
    const { type, properties } = component;

    switch (type) {
      case 'text':
      case 'texto':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="content">Conteúdo</Label>
              <Textarea
                id="content"
                value={properties.content || ''}
                onChange={(e) => updateProperty('content', e.target.value)}
                placeholder="Digite o texto aqui..."
                rows={3}
              />
            </div>
            {type === 'texto' && (
              <div>
                <Label htmlFor="level">Nível do Título</Label>
                <Select
                  value={properties.level || 'h2'}
                  onValueChange={(value) => updateProperty('level', value)}
                >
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
            )}
          </div>
        );

      case 'button':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="text">Texto do Botão</Label>
              <Input
                id="text"
                value={properties.text || ''}
                onChange={(e) => updateProperty('text', e.target.value)}
                placeholder="Clique Aqui"
              />
            </div>
            <div>
              <Label htmlFor="variant">Estilo</Label>
              <Select
                value={properties.variant || 'primary'}
                onValueChange={(value) => updateProperty('variant', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Principal</SelectItem>
                  <SelectItem value="secondary">Secundário</SelectItem>
                  <SelectItem value="outline">Contorno</SelectItem>
                  <SelectItem value="ghost">Fantasma</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="size">Tamanho</Label>
              <Select
                value={properties.size || 'medium'}
                onValueChange={(value) => updateProperty('size', value)}
              >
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
              <Label htmlFor="url">URL de Destino</Label>
              <Input
                id="url"
                value={properties.url || ''}
                onChange={(e) => updateProperty('url', e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="src">URL da Imagem</Label>
              <Input
                id="src"
                value={properties.src || ''}
                onChange={(e) => updateProperty('src', e.target.value)}
                placeholder="https://..."
              />
            </div>
            <div>
              <Label htmlFor="alt">Texto Alternativo</Label>
              <Input
                id="alt"
                value={properties.alt || ''}
                onChange={(e) => updateProperty('alt', e.target.value)}
                placeholder="Descrição da imagem"
              />
            </div>
            <div>
              <Label htmlFor="width">Largura</Label>
              <Input
                id="width"
                value={properties.width || ''}
                onChange={(e) => updateProperty('width', e.target.value)}
                placeholder="auto ou 300px"
              />
            </div>
            <div>
              <Label htmlFor="height">Altura</Label>
              <Input
                id="height"
                value={properties.height || ''}
                onChange={(e) => updateProperty('height', e.target.value)}
                placeholder="auto ou 200px"
              />
            </div>
          </div>
        );

      case 'video':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="src">URL do Vídeo</Label>
              <Input
                id="src"
                value={properties.src || ''}
                onChange={(e) => updateProperty('src', e.target.value)}
                placeholder="https://..."
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="controls"
                checked={properties.controls || false}
                onCheckedChange={(checked) => updateProperty('controls', checked)}
              />
              <Label htmlFor="controls">Mostrar Controles</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="autoplay"
                checked={properties.autoplay || false}
                onCheckedChange={(checked) => updateProperty('autoplay', checked)}
              />
              <Label htmlFor="autoplay">Reproduzir Automaticamente</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="loop"
                checked={properties.loop || false}
                onCheckedChange={(checked) => updateProperty('loop', checked)}
              />
              <Label htmlFor="loop">Repetir</Label>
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
                value={properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Nome do campo"
              />
            </div>
            <div>
              <Label htmlFor="placeholder">Placeholder</Label>
              <Input
                id="placeholder"
                value={properties.placeholder || ''}
                onChange={(e) => updateProperty('placeholder', e.target.value)}
                placeholder="Digite aqui..."
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="required"
                checked={properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
              <Label htmlFor="required">Campo Obrigatório</Label>
            </div>
          </div>
        );

      case 'textarea':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Rótulo</Label>
              <Input
                id="label"
                value={properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Nome do campo"
              />
            </div>
            <div>
              <Label htmlFor="placeholder">Placeholder</Label>
              <Input
                id="placeholder"
                value={properties.placeholder || ''}
                onChange={(e) => updateProperty('placeholder', e.target.value)}
                placeholder="Digite sua mensagem..."
              />
            </div>
            <div>
              <Label htmlFor="rows">Número de Linhas</Label>
              <Input
                id="rows"
                type="number"
                value={properties.rows || 4}
                onChange={(e) => updateProperty('rows', parseInt(e.target.value) || 4)}
                min={2}
                max={10}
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
                value={properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Selecione uma opção"
              />
            </div>
            <div>
              <Label>Opções</Label>
              <div className="space-y-2">
                {(properties.options || ['Opção 1', 'Opção 2']).map((option: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Input
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...(properties.options || [])];
                        newOptions[index] = e.target.value;
                        updateProperty('options', newOptions);
                      }}
                      placeholder={`Opção ${index + 1}`}
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const newOptions = (properties.options || []).filter((_: any, i: number) => i !== index);
                        updateProperty('options', newOptions);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const newOptions = [...(properties.options || []), `Opção ${(properties.options || []).length + 1}`];
                    updateProperty('options', newOptions);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Opção
                </Button>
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
                value={properties.label || ''}
                onChange={(e) => updateProperty('label', e.target.value)}
                placeholder="Progresso"
              />
            </div>
            <div>
              <Label htmlFor="current">Valor Atual</Label>
              <Input
                id="current"
                type="number"
                value={properties.current || 1}
                onChange={(e) => updateProperty('current', parseInt(e.target.value) || 1)}
                min={0}
              />
            </div>
            <div>
              <Label htmlFor="total">Valor Total</Label>
              <Input
                id="total"
                type="number"
                value={properties.total || 5}
                onChange={(e) => updateProperty('total', parseInt(e.target.value) || 5)}
                min={1}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="showPercentage"
                checked={properties.showPercentage || false}
                onCheckedChange={(checked) => updateProperty('showPercentage', checked)}
              />
              <Label htmlFor="showPercentage">Mostrar Porcentagem</Label>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center text-muted-foreground">
            <p>Propriedades não disponíveis para este tipo de componente</p>
          </div>
        );
    }
  };

  const renderAppearanceTab = () => {
    const style = component.style || {};

    return (
      <div className="space-y-4">
        <div>
          <Label htmlFor="backgroundColor">Cor de Fundo</Label>
          <Input
            id="backgroundColor"
            type="color"
            value={style.backgroundColor || '#ffffff'}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="color">Cor do Texto</Label>
          <Input
            id="color"
            type="color"
            value={style.color || '#000000'}
            onChange={(e) => updateStyle('color', e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="fontSize">Tamanho da Fonte</Label>
          <Input
            id="fontSize"
            value={style.fontSize || '16px'}
            onChange={(e) => updateStyle('fontSize', e.target.value)}
            placeholder="16px"
          />
        </div>
        <div>
          <Label htmlFor="fontWeight">Peso da Fonte</Label>
          <Select
            value={style.fontWeight || 'normal'}
            onValueChange={(value) => updateStyle('fontWeight', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="bold">Negrito</SelectItem>
              <SelectItem value="lighter">Mais Leve</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="textAlign">Alinhamento</Label>
          <Select
            value={style.textAlign || 'left'}
            onValueChange={(value) => updateStyle('textAlign', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="left">Esquerda</SelectItem>
              <SelectItem value="center">Centro</SelectItem>
              <SelectItem value="right">Direita</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="padding">Espaçamento Interno</Label>
          <Input
            id="padding"
            value={style.padding || '16px'}
            onChange={(e) => updateStyle('padding', e.target.value)}
            placeholder="16px"
          />
        </div>
        <div>
          <Label htmlFor="borderRadius">Arredondamento</Label>
          <Input
            id="borderRadius"
            value={style.borderRadius || '8px'}
            onChange={(e) => updateStyle('borderRadius', e.target.value)}
            placeholder="8px"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Propriedades</CardTitle>
        <p className="text-sm text-muted-foreground">
          Editando: {component.name}
        </p>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="properties" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="properties">Propriedades</TabsTrigger>
            <TabsTrigger value="appearance">Aparência</TabsTrigger>
            <TabsTrigger value="display">Exibição</TabsTrigger>
          </TabsList>
          
          <TabsContent value="properties" className="mt-4">
            {renderPropertiesTab()}
          </TabsContent>
          
          <TabsContent value="appearance" className="mt-4">
            {renderAppearanceTab()}
          </TabsContent>
          
          <TabsContent value="display" className="mt-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="margin">Margem</Label>
                <Input
                  id="margin"
                  value={component.style?.margin || '0'}
                  onChange={(e) => updateStyle('margin', e.target.value)}
                  placeholder="0px"
                />
              </div>
              <div>
                <Label htmlFor="width">Largura</Label>
                <Input
                  id="width"
                  value={component.style?.width || 'auto'}
                  onChange={(e) => updateStyle('width', e.target.value)}
                  placeholder="auto ou 100px"
                />
              </div>
              <div>
                <Label htmlFor="height">Altura</Label>
                <Input
                  id="height"
                  value={component.style?.height || 'auto'}
                  onChange={(e) => updateStyle('height', e.target.value)}
                  placeholder="auto ou 100px"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </div>
  );
};

export default EnhancedPropertiesPanel;