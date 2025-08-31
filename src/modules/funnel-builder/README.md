# Módulo de Funnel Builder

Este módulo fornece uma implementação completa de um sistema de construção de funis interativo com componentes React, APIs e adaptadores para armazenamento de dados.

## Estrutura do Módulo

O módulo está organizado nas seguintes pastas:

```
src/modules/funnel-builder/
├── adapters/        # Adaptadores para serviços externos (Supabase)
├── api/             # Funções de API e endpoints
├── components/      # Componentes React para a UI do builder
│   ├── ui/          # Componentes UI básicos
│   ├── builder/     # Componentes do builder
│   ├── canvas/      # Componentes de canvas
│   ├── toolbar/     # Componentes de toolbar
│   └── properties/  # Painéis de propriedades
├── hooks/           # React hooks para gerenciar o estado do builder
├── templates/       # Templates de funis e sistema de carregamento
├── types/           # Definições de tipos TypeScript
└── utils/           # Funções utilitárias

```

## Principais Recursos

### Components
- `FunnelBuilderMain`: Componente principal que renderiza todo o builder
- `EnhancedFunnelCanvas`: Canvas para edição visual
- `ComponentToolbar`: Toolbar de componentes
- `PropertiesPanel`: Painel de propriedades
- Componentes UI reutilizáveis (Button, Input, etc.)

### API
- `createFunnelApi`: Cria um novo funil
- `saveFunnelApi`: Salva alterações no funil
- `getFunnelApi`: Recupera dados do funil
- `publishFunnelApi`: Publica o funil

### Templates
Sistema flexível para definir a estrutura e conteúdo dos funis:
- `registerFunnelTemplate`: Registra um novo template
- `getFunnelBySlug`: Recupera um template pelo slug
- `getAllFunnels`: Lista todos os templates disponíveis

### Hooks
- `useFunnelBuilder`: Hook principal para gerenciar o estado do builder no frontend
- `useFunnelComponents`: Hook para gerenciar componentes
- `useFunnelTemplates`: Hook para templates

## Como Usar

### 1. Criando um novo template de funil

```typescript
import { registerFunnelTemplate } from '@/modules/funnel-builder';

const meuFunnelTemplate = {
  id: 'meu-novo-funil',
  name: 'Meu Novo Funil',
  description: 'Descrição do meu funil',
  steps: [
    {
      id: 'step1',
      name: 'Primeira Etapa',
      type: 'landing',
      components: [],
      settings: {}
    }
  ]
};

registerFunnelTemplate('meu-novo-funil', meuFunnelTemplate);
```

### 2. Usando o componente de builder

```typescript
import { FunnelBuilderMain } from '@/modules/funnel-builder';

export default function MinhaPagina() {
  return (
    <div>
      <h1>Minha Página de Builder</h1>
      <FunnelBuilderMain />
    </div>
  );
}
```

### 3. Usando o hook useFunnelBuilder

```typescript
import { useFunnelBuilder } from '@/modules/funnel-builder';

export default function MeuComponente() {
  const {
    currentStep,
    addComponent,
    updateComponent,
    saveFunnel
  } = useFunnelBuilder();

  // Implementação do componente...
}
```

## Adaptadores

O módulo usa adaptadores para conectar com serviços externos. Atualmente, suporta:
- **Supabase**: Para armazenamento de dados e funis
- **Local Storage**: Para rascunhos e cache

## Contribuição

Para contribuir com o módulo, siga estas diretrizes:
1. Adicione novos componentes em `components/`
2. Implemente novos adaptadores em `adapters/`
3. Defina tipos em `types/index.ts`
4. Exporte funções públicas no `index.ts` raiz