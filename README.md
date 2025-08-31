# Construtor de Funil Interativo

Plataforma completa para criação de funis de conversão interativos com gamificação e componentes avançados.

## 🚀 Como rodar o projeto localmente

### Pré-requisitos

- Node.js 18+ instalado - [instalar com nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- Conta no Supabase - [criar conta grátis](https://supabase.com)
- Git instalado

### Passo a passo

1. **Clone o repositório**
```bash
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o Supabase**
   - Acesse [Supabase Dashboard](https://supabase.com/dashboard)
   - Crie um novo projeto ou use um existente
   - Vá em Settings > API
   - Copie a URL do projeto e a chave anon/public

4. **Configure as variáveis de ambiente**
   - O arquivo `.env` já está configurado com as credenciais do projeto
   - Para usar seu próprio projeto Supabase, atualize:
     - `VITE_SUPABASE_URL` com sua URL do projeto
     - `VITE_SUPABASE_PUBLISHABLE_KEY` com sua chave pública
     - `VITE_SUPABASE_PROJECT_ID` com o ID do seu projeto

5. **Execute as migrações do banco (se necessário)**
```bash
# Se você tiver o Supabase CLI instalado
npx supabase db reset
```

6. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:8080`

### 🔧 Estrutura do projeto conectado ao Supabase

- **Autenticação**: Sistema completo de login/registro
- **Banco de dados**: Tabelas para funis, leads e perfis de usuário
- **Storage**: Upload de imagens e vídeos
- **Edge Functions**: APIs customizadas para integração
- **RLS (Row Level Security)**: Segurança a nível de linha para dados do usuário

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/5dd8bc06-a668-4e6e-99b0-1dbeb72f4564) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
