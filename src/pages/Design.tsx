import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Palette, Type, Layout, Paintbrush } from "lucide-react";

const Design = () => {
  const [primaryColor, setPrimaryColor] = useState('#3b82f6');
  const [secondaryColor, setSecondaryColor] = useState('#64748b');
  const [fontFamily, setFontFamily] = useState('Inter');
  
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Design Global</h1>
          <p className="text-muted-foreground mt-2">
            Configure o design e aparência visual do seu funil
          </p>
        </div>

        <Tabs defaultValue="colors" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="colors">
              <Palette className="w-4 h-4 mr-2" />
              Cores
            </TabsTrigger>
            <TabsTrigger value="typography">
              <Type className="w-4 h-4 mr-2" />
              Tipografia
            </TabsTrigger>
            <TabsTrigger value="layout">
              <Layout className="w-4 h-4 mr-2" />
              Layout
            </TabsTrigger>
            <TabsTrigger value="effects">
              <Paintbrush className="w-4 h-4 mr-2" />
              Efeitos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="colors">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Paleta de Cores</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Cor Primary</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-12 h-8 p-0 border"
                      />
                      <Input
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        placeholder="#3b82f6"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Cor Secundária</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        type="color"
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        className="w-12 h-8 p-0 border"
                      />
                      <Input
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        placeholder="#64748b"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Cor de Fundo</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        type="color"
                        defaultValue="#ffffff"
                        className="w-12 h-8 p-0 border"
                      />
                      <Input
                        defaultValue="#ffffff"
                        placeholder="#ffffff"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div 
                      className="p-4 rounded-lg text-white"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <h3 className="font-bold">Botão Primary</h3>
                      <p className="text-sm opacity-90">Exemplo de botão principal</p>
                    </div>
                    
                    <div 
                      className="p-4 rounded-lg text-white"
                      style={{ backgroundColor: secondaryColor }}
                    >
                      <h3 className="font-bold">Botão Secundário</h3>
                      <p className="text-sm opacity-90">Exemplo de botão secundário</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="typography">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações de Fonte</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Família da Fonte</Label>
                    <Select value={fontFamily} onValueChange={setFontFamily}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Inter">Inter</SelectItem>
                        <SelectItem value="Roboto">Roboto</SelectItem>
                        <SelectItem value="Open Sans">Open Sans</SelectItem>
                        <SelectItem value="Lato">Lato</SelectItem>
                        <SelectItem value="Poppins">Poppins</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Tamanho Base da Fonte</Label>
                    <Slider
                      defaultValue={[16]}
                      max={24}
                      min={12}
                      step={1}
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">16px</p>
                  </div>

                  <div>
                    <Label>Altura da Linha</Label>
                    <Slider
                      defaultValue={[1.5]}
                      max={2}
                      min={1}
                      step={0.1}
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">1.5</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Preview Tipográfico</CardTitle>
                </CardHeader>
                <CardContent>
                  <div style={{ fontFamily }} className="space-y-4">
                    <h1 className="text-3xl font-bold">Título Principal</h1>
                    <h2 className="text-2xl font-semibold">Subtítulo</h2>
                    <h3 className="text-xl font-medium">Título de Seção</h3>
                    <p className="text-base">
                      Este é um parágrafo de exemplo mostrando como o texto aparecerá 
                      com as configurações atuais de tipografia.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Texto menor para descrições e legendas.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="layout">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações de Layout</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Largura Máxima do Conteúdo</Label>
                    <Select defaultValue="1200px">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1024px">1024px</SelectItem>
                        <SelectItem value="1200px">1200px</SelectItem>
                        <SelectItem value="1400px">1400px</SelectItem>
                        <SelectItem value="100%">Largura Total</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Espaçamento das Seções</Label>
                    <Slider
                      defaultValue={[32]}
                      max={64}
                      min={16}
                      step={8}
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">32px</p>
                  </div>

                  <div>
                    <Label>Bordas Arredondadas</Label>
                    <Slider
                      defaultValue={[8]}
                      max={24}
                      min={0}
                      step={2}
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">8px</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Responsividade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Design Mobile-First</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Layout Adaptativo</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Scroll Suave</Label>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="effects">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Efeitos Visuais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Animações</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Sombras</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Transições Suaves</Label>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label>Velocidade das Animações</Label>
                    <Select defaultValue="normal">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="slow">Lenta</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="fast">Rápida</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Temas Predefinidos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="h-16">
                      <div className="text-center">
                        <div className="w-4 h-4 bg-blue-500 rounded mx-auto mb-1"></div>
                        <span className="text-xs">Moderno</span>
                      </div>
                    </Button>
                    
                    <Button variant="outline" className="h-16">
                      <div className="text-center">
                        <div className="w-4 h-4 bg-green-500 rounded mx-auto mb-1"></div>
                        <span className="text-xs">Natura</span>
                      </div>
                    </Button>
                    
                    <Button variant="outline" className="h-16">
                      <div className="text-center">
                        <div className="w-4 h-4 bg-purple-500 rounded mx-auto mb-1"></div>
                        <span className="text-xs">Elegante</span>
                      </div>
                    </Button>
                    
                    <Button variant="outline" className="h-16">
                      <div className="text-center">
                        <div className="w-4 h-4 bg-orange-500 rounded mx-auto mb-1"></div>
                        <span className="text-xs">Energético</span>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-8 flex justify-end gap-4">
          <Button variant="outline">Resetar</Button>
          <Button>Aplicar Mudanças</Button>
        </div>
      </div>
    </div>
  );
};

export default Design;