# WhatsApp Manager - SaaS de Gerenciamento de Grupos B2B

Sistema completo de gerenciamento de grupos do WhatsApp para empresas, construído com Next.js 14, Supabase e TypeScript.

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Supabase** - Backend as a Service (Auth + Database)
- **TailwindCSS v4** - Estilização
- **Shadcn/ui** - Componentes de UI
- **React Query** - Gerenciamento de estado e cache
- **Socket.io** - Comunicação em tempo real (preparado para uso)
- **date-fns** - Manipulação de datas

## 📁 Estrutura do Projeto

```
/app
  /(auth)           # Páginas de autenticação
    /login
    /register
    /forgot-password
  /(dashboard)      # Páginas do dashboard
    /dashboard
  /layout.tsx       # Layout raiz com providers
  /page.tsx         # Página inicial (redireciona)
  /globals.css      # Estilos globais

/components
  /ui               # Componentes Shadcn/ui
  /auth             # Componentes de autenticação
  /layout           # Componentes de layout (Sidebar, Header)
  /providers        # Providers (Query, Toaster)

/lib
  /supabase         # Configuração do Supabase
    /client.ts      # Cliente browser
    /server.ts      # Cliente server
    /middleware.ts  # Cliente middleware
  /utils.ts         # Funções utilitárias

/hooks
  /use-user.ts      # Hook para dados do usuário

/types
  /database.ts      # Tipos TypeScript do banco
```

## 🔧 Setup do Projeto

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Supabase

1. Crie um projeto no [Supabase](https://supabase.com)
2. Execute o SQL do arquivo `supabase-schema.sql` no SQL Editor do Supabase
3. Configure a autenticação:
   - Vá em Authentication > Settings
   - Habilite Email Provider
   - Configure o Site URL e Redirect URLs

### 3. Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione suas credenciais do Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=sua-url-do-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-do-supabase
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Executar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 🗄️ Banco de Dados

### Tabelas Principais

- **companies** - Empresas (multi-tenant)
- **users** - Usuários do sistema
- **whatsapp_groups** - Grupos do WhatsApp
- **user_groups** - Relação many-to-many entre usuários e grupos
- **messages** - Mensagens dos grupos
- **message_templates** - Templates de mensagens reutilizáveis

### Row Level Security (RLS)

O sistema implementa RLS completo para:
- Isolamento de dados entre empresas (multi-tenant)
- Controle de acesso baseado em roles (admin/user)
- Permissões granulares por tabela

## 🔐 Autenticação

### Fluxo de Autenticação

1. **Registro**: `/register`
   - Cria usuário no Supabase Auth
   - Cria empresa
   - Vincula usuário como admin da empresa

2. **Login**: `/login`
   - Autenticação via Supabase Auth
   - Redirecionamento para dashboard

3. **Recuperação de Senha**: `/forgot-password`
   - Envio de email com link de recuperação

### Middleware

O middleware protege rotas automaticamente:
- Rotas protegidas: `/dashboard/*`
- Rotas de auth: `/login`, `/register`, `/forgot-password`
- Redirecionamento automático baseado no estado de autenticação

## 🎨 UI/UX

### Tema Dark/Light

O sistema suporta tema dark/light com:
- Toggle no header
- Preferência do sistema detectada automaticamente
- Variáveis CSS customizáveis

### Componentes

Componentes base do Shadcn/ui incluídos:
- Button
- Input
- Label
- Card

Componentes de layout:
- Sidebar com navegação
- Header com perfil do usuário e ações

## 📦 Próximos Passos

### Funcionalidades a Implementar

1. **Integração WhatsApp**
   - Conexão via WhatsApp Web API
   - QR Code para autenticação
   - Sincronização de grupos

2. **Gerenciamento de Grupos**
   - Listagem de grupos
   - Atribuição de usuários
   - Classificação de participantes

3. **Mensagens**
   - Chat em tempo real
   - Envio de mensagens
   - Uso de templates
   - Histórico de conversas

4. **Analytics**
   - Métricas de mensagens
   - Tempo de resposta
   - Relatórios

5. **Configurações**
   - Gerenciamento de equipe
   - Planos e billing
   - Integrações

## 🔒 Segurança

- ✅ Row Level Security (RLS) habilitado
- ✅ Autenticação via Supabase Auth
- ✅ Proteção de rotas via middleware
- ✅ Tipos TypeScript completos
- ✅ Validação de formulários
- ✅ Sanitização de inputs

## 🛠️ Scripts Disponíveis

```bash
npm run dev      # Modo desenvolvimento
npm run build    # Build de produção
npm run start    # Servidor de produção
npm run lint     # Linter
```

## 📝 Licença

Este projeto é privado e proprietário.

## 🤝 Contribuindo

Para contribuir com o projeto:

1. Crie uma branch para sua feature
2. Commit suas mudanças
3. Push para a branch
4. Abra um Pull Request
