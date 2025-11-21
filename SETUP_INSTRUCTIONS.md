# 🚀 Instruções de Setup - WhatsApp Manager

## ✅ O que foi criado

### 1. Estrutura do Projeto
- ✅ Next.js 14 com App Router
- ✅ TypeScript configurado
- ✅ TailwindCSS v4
- ✅ Shadcn/ui componentes
- ✅ React Query
- ✅ Supabase integrado

### 2. Páginas Criadas
- ✅ `/login` - Página de login
- ✅ `/register` - Cadastro de empresa + admin
- ✅ `/forgot-password` - Recuperação de senha
- ✅ `/dashboard` - Dashboard principal

### 3. Componentes
- ✅ Sidebar com navegação
- ✅ Header com perfil e tema
- ✅ Componentes UI (Button, Input, Label, Card)
- ✅ Sistema de notificações

### 4. Banco de Dados
- ✅ Schema SQL completo
- ✅ 6 tabelas principais
- ✅ RLS (Row Level Security) configurado
- ✅ Índices de performance
- ✅ Triggers automáticos

## 📋 Próximos Passos para Você

### Passo 1: Configure o Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Vá em **SQL Editor** e execute o arquivo `supabase-schema.sql`
4. Configure a autenticação:
   - Vá em **Authentication > Providers**
   - Ative o **Email Provider**
   - Em **Authentication > URL Configuration**:
     - Site URL: `http://localhost:3000`
     - Redirect URLs: `http://localhost:3000/**`

### Passo 2: Configure as Variáveis de Ambiente

1. Copie o arquivo de exemplo:
```bash
cp .env.example .env.local
```

2. No Supabase, vá em **Settings > API**:
   - Copie a **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - Copie a **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. Edite `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-aqui
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Passo 3: Execute o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

### Passo 4: Crie sua Primeira Conta

1. Acesse `/register`
2. Preencha:
   - Seu nome
   - Email
   - Nome da empresa
   - Slug da empresa (ex: minha-empresa)
   - Senha (mínimo 6 caracteres)
3. Clique em "Criar conta"
4. Você será redirecionado para o login
5. Faça login com suas credenciais

## 🔍 Testando o Sistema

### Teste de Autenticação
1. Faça logout (botão no header)
2. Tente acessar `/dashboard` sem estar logado
3. Você deve ser redirecionado para `/login`

### Teste de Registro
1. Crie uma segunda conta
2. Use um email diferente
3. Crie uma empresa diferente

### Teste de Tema
1. Clique no ícone de lua/sol no header
2. O tema deve alternar entre claro e escuro

## 🐛 Troubleshooting

### Erro: "Invalid API key"
- Verifique se as variáveis no `.env.local` estão corretas
- Reinicie o servidor de desenvolvimento (`Ctrl+C` e `npm run dev`)

### Erro ao registrar usuário
- Verifique se executou o `supabase-schema.sql` no Supabase
- Confirme que as políticas RLS estão ativas

### Erro de redirecionamento
- Verifique as Redirect URLs no Supabase
- Adicione `http://localhost:3000/**` nas configurações

## 📚 Próximas Features a Implementar

### Fase 1: Gerenciamento de Grupos
- [ ] Página de listagem de grupos
- [ ] Integração com WhatsApp Web API
- [ ] Sincronização de grupos
- [ ] QR Code para conexão

### Fase 2: Mensagens
- [ ] Interface de chat
- [ ] Envio de mensagens
- [ ] Upload de mídia
- [ ] Templates de mensagens

### Fase 3: Gestão de Equipe
- [ ] Convidar usuários
- [ ] Atribuir grupos a usuários
- [ ] Gerenciar permissões

### Fase 4: Analytics
- [ ] Dashboard com métricas
- [ ] Relatórios de mensagens
- [ ] Tempo de resposta
- [ ] Exportação de dados

## 📖 Recursos Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Shadcn/ui Docs](https://ui.shadcn.com/)
- [React Query Docs](https://tanstack.com/query/latest)

## 💡 Dicas

1. **Desenvolvimento**: Use `npm run dev` para desenvolvimento local
2. **Build**: Sempre teste com `npm run build` antes de deploy
3. **TypeScript**: Aproveite a tipagem automática com Ctrl+Space
4. **Supabase**: Use o SQL Editor para queries rápidas
5. **Debug**: Verifique o console do navegador para erros

## 🎯 Estrutura Recomendada para Desenvolvimento

```
1. Backend primeiro:
   - Configure bem o banco de dados
   - Teste as políticas RLS
   - Crie funções auxiliares se necessário

2. API/Services:
   - Crie hooks customizados para cada entidade
   - Use React Query para cache
   - Implemente loading e error states

3. UI Components:
   - Comece pelos componentes menores
   - Reutilize ao máximo
   - Mantenha a consistência visual

4. Features:
   - Uma feature completa por vez
   - Teste antes de prosseguir
   - Documente conforme avança
```

## ✨ Boa sorte com o desenvolvimento!

Se tiver dúvidas, consulte o README.md para informações detalhadas sobre a arquitetura do projeto.
