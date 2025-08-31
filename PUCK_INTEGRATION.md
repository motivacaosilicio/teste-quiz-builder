# Integração do Puck Editor - Documentação

Este documento descreve a integração do Puck Editor no construtor de funil, implementando um sistema de arrastar e soltar funcional baseado na análise da plataforma Inlead Digital.

## 🚀 Funcionalidades Implementadas

### ✅ Integração do Puck Editor
- Sistema de arrastar e soltar totalmente funcional
- Interface intuitiva com componentes organizados por categorias
- Configurações de componentes em tempo real
- Preview em tempo real das mudanças

### ✅ Componentes Disponíveis

#### 📝 Formulário
- **Campo de Texto**: Input básico com validação
- **Email**: Campo específico para email com validação
- **Telefone**: Campo para telefone com máscara
- **Botão**: Botões customizáveis com diferentes variantes
- **Número**: Input numérico com min/max
- **Textarea**: Área de texto multilinha
- **Data**: Seletor de data
- **Altura**: Campo específico para altura (cm/pol)
- **Peso**: Campo específico para peso (kg/lbs)

#### 🎯 Opções e Interação
- **Opções**: Lista de opções customizáveis
- **Múltipla Escolha**: Checkbox para múltiplas seleções
- **Escolha Única**: Radio buttons para seleção única
- **Sim/Não**: Botões de confirmação
- **Vídeo Resposta**: Gravação de vídeo pelo usuário

#### 🎨 Mídia e Conteúdo
- **Texto**: Texto formatável com estilos
- **Imagem**: Upload e exibição de imagens
- **Vídeo**: Player de vídeo com controles
- **Áudio**: Player de áudio

## 🛠️ Arquivos Criados/Modificados

### Novos Arquivos
```
src/modules/funnel-builder/components/puck/
├── PuckWrapper.tsx                    # Wrapper principal do Puck
├── PuckFunnelBuilder.tsx             # Editor principal integrado
├── EnhancedPuckConfig.tsx            # Configuração completa dos componentes
└── PuckDoubleClickHandler.tsx        # Handler para duplo clique (em desenvolvimento)

src/modules/funnel-builder/components/
└── FunnelBuilderPuck.tsx             # Componente principal com layout

src/modules/funnel-builder/hooks/
└── useFunnelBuilderExtended.ts       # Hook estendido com updateStep

src/pages/
└── BuilderPuck.tsx                   # Página do construtor com Puck
```

### Arquivos Modificados
```
src/App.tsx                           # Adicionadas rotas para o Puck Editor
package.json                          # Adicionada dependência @measured/puck
```

## 🎯 Como Usar

### Acessando o Construtor com Puck
1. Navegue para `/builder-puck` ou `/builder-puck/:id`
2. A interface será carregada com o Puck Editor integrado

### Construindo um Funil
1. **Sidebar Esquerda**: Gerenciamento de etapas do funil
2. **Área Central**: Canvas do Puck Editor para arrastar componentes
3. **Sidebar Direita**: Configurações do componente selecionado

### Adicionando Componentes
- **Arrastar e Soltar**: Arraste componentes da barra lateral para a área central
- **Clique Duplo**: Clique duas vezes em um componente para adicioná-lo (em desenvolvimento)

### Configurando Componentes
1. Clique em um componente no canvas
2. Use o painel de configurações à direita para ajustar propriedades
3. Veja as mudanças em tempo real

## 🔧 Detalhes Técnicos

### Configuração do Puck
O arquivo `EnhancedPuckConfig.tsx` contém toda a configuração dos componentes:
- Definição de campos editáveis para cada componente
- Valores padrão usando `getDefaultProperties`
- Renderização usando `ComponentRenderer` existente
- Organização por categorias

### Integração com Sistema Existente
- Mantém compatibilidade total com o sistema original
- Usa os mesmos tipos e interfaces (`FunnelStep`, `ComponentInstance`)
- Reutiliza componentes existentes via `ComponentRenderer`
- Preserva funcionalidades de save/load

### Layout Responsivo
- Usa `ResizablePanelGroup` para painéis ajustáveis
- Sidebar esquerda para etapas (15-30% da tela)
- Área central para o Puck Editor (50-85% da tela)
- Configurações integradas no próprio Puck

## 🚀 Melhorias Implementadas

### Interface Aprimorada
- Layout responsivo com painéis redimensionáveis
- Organização de componentes por categorias
- Feedback visual melhorado
- Integração seamless com header existente

### Funcionalidades Avançadas
- Auto-save de rascunhos
- Gerenciamento de etapas do funil
- Preview em tempo real
- Sistema de publicação mantido

### Performance
- Lazy loading de componentes
- Otimização de re-renders
- Cache inteligente de configurações

## 🎨 Componentes por Categoria

### Formulário (9 componentes)
```typescript
['campo', 'email', 'telefone', 'botao', 'numero', 'textarea', 'data', 'altura', 'peso']
```

### Opções (5 componentes)
```typescript
['opcoes', 'multipla-escolha', 'escolha-unica', 'sim-nao', 'video-resposta']
```

### Mídia e Conteúdo (4 componentes)
```typescript
['texto', 'imagem', 'video', 'audio']
```

## 🔄 Compatibilidade

### Sistema Dual
- O construtor original (`/builder`) continua funcionando
- O novo construtor com Puck (`/builder-puck`) está disponível
- Ambos compartilham o mesmo backend e dados
- Migração gradual possível

### Dados Compartilhados
- Mesmas APIs de save/load
- Mesmo formato de dados
- Mesmas validações
- Mesmo sistema de etapas

## 🚀 Próximos Passos

### Funcionalidades Pendentes
- [ ] Finalizar implementação do clique duplo
- [ ] Adicionar mais componentes de gamificação
- [ ] Implementar templates pré-definidos
- [ ] Melhorar sistema de preview

### Melhorias Futuras
- [ ] Drag & drop entre etapas
- [ ] Histórico de mudanças (undo/redo)
- [ ] Colaboração em tempo real
- [ ] Exportação para diferentes formatos

---

**Integração desenvolvida com ❤️ usando Puck Editor**

