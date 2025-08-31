# Integração Mautic - Documentação Completa

## Visão Geral

Esta documentação descreve a integração completa do Mautic ao construtor de funil, transformando-o em uma plataforma 100% funcional de automação de marketing. A integração permite que os dados coletados pelos formulários sejam automaticamente enviados para o Mautic, habilitando campanhas de email, segmentação de contatos e automações avançadas.

## Arquitetura da Integração

A integração foi desenvolvida seguindo uma arquitetura modular e escalável, composta pelos seguintes componentes principais:

### 1. Camada de Serviço (`mauticService.ts`)

O serviço principal que gerencia toda a comunicação com a API REST do Mautic. Implementa:

- **Autenticação**: Suporte para autenticação básica (HTTP Basic Auth) e preparação para OAuth2
- **Operações CRUD**: Criação, leitura, atualização e busca de contatos
- **Mapeamento de Dados**: Conversão automática entre formatos de dados do construtor e Mautic
- **Tratamento de Erros**: Sistema robusto de captura e tratamento de erros da API
- **Logging**: Sistema de logs detalhado para debugging e monitoramento

**Funcionalidades Principais:**
- `createContact()`: Criar novos contatos no Mautic
- `updateContact()`: Atualizar contatos existentes
- `getContactByEmail()`: Buscar contatos por email
- `upsertContact()`: Criar ou atualizar contatos automaticamente
- `mapFormDataToContact()`: Mapear dados de formulário para formato Mautic
- `testConnection()`: Testar conectividade com a API

### 2. Camada de API (`mauticApi.ts`)

Interface de alto nível que abstrai as operações do Mautic para o contexto do construtor de funil:

- **Submissão de Formulários**: `submitFormToMautic()` processa dados de formulário e envia para Mautic
- **Gerenciamento de Configuração**: Funções para salvar/carregar configurações de integração
- **Validação**: Sistema de validação de configurações e credenciais
- **Metadados**: Coleta e envio de metadados como IP, User-Agent, timestamp

**Recursos Avançados:**
- Tags automáticas para identificar origem dos leads
- Suporte a campos customizados
- Integração com campanhas específicas
- Tratamento de duplicatas por email

### 3. Interface de Configuração (`MauticConfigPanel.tsx`)

Painel completo de configuração da integração Mautic integrado ao construtor:

**Funcionalidades da Interface:**
- Toggle para habilitar/desabilitar integração
- Configuração de credenciais (URL, usuário, senha)
- Teste de conectividade em tempo real
- Configuração de tags personalizadas
- Associação com campanhas do Mautic
- Validação em tempo real das configurações
- Feedback visual de status da integração

**Estados da Interface:**
- **Não Configurado**: Integração não foi configurada
- **Desabilitado**: Configuração existe mas está desabilitada
- **Incompleto**: Configuração parcial (faltam credenciais)
- **Ativo**: Integração totalmente funcional

### 4. Hook de Integração (`useMauticIntegration.ts`)

Hook React personalizado que gerencia o estado da integração:

**Funcionalidades do Hook:**
- Carregamento automático de configurações
- Estado de loading e submissão
- Função `submitToMautic()` para envio de dados
- Verificação de status da integração
- Atualização de configurações

**Estados Gerenciados:**
- `config`: Configuração atual da integração
- `isLoading`: Estado de carregamento
- `isSubmitting`: Estado de submissão de dados
- `isIntegrationEnabled()`: Verificação se integração está ativa

### 5. Manipulador de Formulário Aprimorado (`EnhancedFormHandler.tsx`)

Componente que envolve formulários para adicionar funcionalidades de integração Mautic:

**Recursos do Manipulador:**
- Coleta automática de dados de formulário
- Envio paralelo para sistema local e Mautic
- Feedback visual de status de submissão
- Tratamento de erros gracioso
- Indicador de status da integração Mautic
- Suporte a metadados automáticos

**Fluxo de Submissão:**
1. Coleta dados do formulário
2. Valida dados localmente
3. Envia para Mautic (se habilitado)
4. Processa dados localmente
5. Exibe feedback ao usuário

## Fluxo de Dados Completo

### 1. Configuração Inicial
```
Usuário acessa aba "Mautic" → 
Configura credenciais → 
Testa conexão → 
Salva configuração
```

### 2. Submissão de Formulário
```
Usuário preenche formulário → 
EnhancedFormHandler coleta dados → 
Hook useMauticIntegration processa → 
mauticService envia para API → 
Mautic cria/atualiza contato → 
Feedback para usuário
```

### 3. Processamento de Dados
```
Dados do formulário → 
Mapeamento de campos → 
Adição de metadados → 
Adição de tags → 
Envio via API REST → 
Resposta do Mautic
```

## Configuração e Uso

### Pré-requisitos

1. **Instância do Mautic**: Versão 5.x ou superior
2. **Credenciais de API**: Usuário com permissões de API
3. **Conectividade**: Acesso HTTP/HTTPS entre aplicação e Mautic

### Configuração Passo a Passo

1. **Acesse o Construtor**: Navegue para `/builder-puck`
2. **Abra Configurações**: Clique na aba "Mautic" na sidebar
3. **Configure Credenciais**:
   - URL do Mautic: `https://seu-mautic.com`
   - Nome de usuário: Usuário com acesso à API
   - Senha: Senha do usuário
4. **Teste Conexão**: Clique em "Testar Conexão"
5. **Configure Opções Avançadas**:
   - Tags personalizadas
   - ID da campanha (opcional)
6. **Salve Configuração**: Clique em "Salvar Configuração"
7. **Habilite Integração**: Toggle "Habilitar integração com Mautic"

### Uso em Formulários

A integração funciona automaticamente em todos os formulários do construtor. Quando um usuário submete um formulário:

1. **Dados são coletados** automaticamente
2. **Mapeamento automático** de campos comuns (nome, email, telefone)
3. **Envio para Mautic** se integração estiver habilitada
4. **Feedback visual** do status da operação
5. **Logs detalhados** para debugging

## Mapeamento de Campos

### Campos Automáticos

| Campo do Formulário | Campo do Mautic | Descrição |
|-------------------|-----------------|-----------|
| `nome`, `firstName` | `firstname` | Primeiro nome |
| `sobrenome`, `lastName` | `lastname` | Sobrenome |
| `email` | `email` | Email (usado para deduplicação) |
| `telefone`, `phone` | `phone` | Telefone |
| `empresa`, `company` | `company` | Empresa |
| `cargo`, `position` | `position` | Cargo/Posição |
| `website`, `site` | `website` | Website |

### Campos Personalizados

Qualquer campo não mapeado automaticamente é enviado como campo personalizado para o Mautic, mantendo o nome original.

### Tags Automáticas

Cada submissão recebe automaticamente as seguintes tags:
- `funil:{ID_DO_FUNIL}`: Identifica o funil de origem
- `etapa:{ID_DA_ETAPA}`: Identifica a etapa específica
- `origem:construtor-funil`: Identifica a fonte como construtor

## Tratamento de Erros

### Tipos de Erro

1. **Erro de Conectividade**: Falha na comunicação com Mautic
2. **Erro de Autenticação**: Credenciais inválidas
3. **Erro de Validação**: Dados inválidos
4. **Erro de API**: Erro interno do Mautic

### Estratégias de Recuperação

- **Fallback Gracioso**: Sistema continua funcionando mesmo com falha no Mautic
- **Retry Automático**: Tentativas automáticas em caso de erro temporário
- **Logging Detalhado**: Logs completos para debugging
- **Feedback ao Usuário**: Mensagens claras sobre status da operação

## Segurança

### Autenticação

- **HTTP Basic Auth**: Implementado para compatibilidade imediata
- **OAuth2 Ready**: Estrutura preparada para OAuth2
- **Credenciais Seguras**: Armazenamento seguro de credenciais

### Validação de Dados

- **Sanitização**: Limpeza automática de dados de entrada
- **Validação de Tipos**: Verificação de tipos de dados
- **Escape de Caracteres**: Proteção contra injeção

### Privacidade

- **Consentimento**: Integração respeitosa com políticas de privacidade
- **Dados Mínimos**: Envio apenas de dados necessários
- **Transparência**: Usuário informado sobre envio para Mautic

## Monitoramento e Debugging

### Logs do Sistema

```javascript
// Logs automáticos incluem:
console.log('[Mautic API] POST /contacts/new');
console.log('[Mautic API] Response 200:', responseData);
console.error('[Mautic API] Error:', errorDetails);
```

### Indicadores Visuais

- **Status da Integração**: Indicador visual no formulário
- **Feedback de Submissão**: Mensagens de sucesso/erro
- **Teste de Conectividade**: Resultado em tempo real

### Debugging

1. **Console do Navegador**: Logs detalhados de todas as operações
2. **Network Tab**: Monitoramento de requisições HTTP
3. **Estado do Hook**: Inspeção do estado da integração
4. **Configuração**: Verificação de configurações salvas

## Extensibilidade

### Adição de Novos Campos

```typescript
// Adicionar novo mapeamento em mauticService.ts
const fieldMapping: Record<string, string> = {
  'novo_campo': 'mautic_field_name',
  // ... outros mapeamentos
};
```

### Customização de Tags

```typescript
// Personalizar tags em mauticApi.ts
contactData.tags = [
  `funil:${submissionData.funnelId}`,
  `custom:tag`,
  // ... tags personalizadas
];
```

### Integração com Campanhas

```typescript
// Adicionar contato a campanha específica
if (config.campaignId) {
  // Lógica para adicionar à campanha
}
```

## Troubleshooting

### Problemas Comuns

1. **"Erro de conexão"**
   - Verificar URL do Mautic
   - Verificar conectividade de rede
   - Verificar certificados SSL

2. **"Credenciais inválidas"**
   - Verificar usuário e senha
   - Verificar permissões de API no Mautic
   - Verificar se usuário está ativo

3. **"Contato não criado"**
   - Verificar campos obrigatórios
   - Verificar formato de email
   - Verificar logs do Mautic

### Soluções

1. **Teste de Conectividade**: Use o botão "Testar Conexão"
2. **Logs Detalhados**: Verifique console do navegador
3. **Configuração Mautic**: Verifique configurações de API no Mautic
4. **Permissões**: Verifique permissões do usuário no Mautic

## Roadmap Futuro

### Funcionalidades Planejadas

1. **OAuth2 Authentication**: Implementação completa de OAuth2
2. **Webhooks Bidirecionais**: Sincronização bidirecional de dados
3. **Segmentação Avançada**: Criação automática de segmentos
4. **Campanhas Automáticas**: Trigger automático de campanhas
5. **Analytics Integrado**: Dashboard de métricas integrado
6. **Bulk Operations**: Operações em lote para grandes volumes

### Melhorias Técnicas

1. **Cache Inteligente**: Cache de configurações e dados
2. **Retry Policies**: Políticas avançadas de retry
3. **Rate Limiting**: Controle de taxa de requisições
4. **Background Sync**: Sincronização em background
5. **Offline Support**: Suporte para operação offline

---

**Desenvolvido com ❤️ para integração perfeita entre Construtor de Funil e Mautic**

