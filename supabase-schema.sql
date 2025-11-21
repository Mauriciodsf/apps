-- =====================================================
-- WhatsApp Manager - Schema do Banco de Dados
-- =====================================================
-- Este arquivo contém todo o schema necessário para o SaaS
-- Execute este SQL no seu projeto Supabase
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- TABELAS
-- =====================================================

-- Tabela de empresas (multi-tenant)
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  plan TEXT DEFAULT 'starter' CHECK (plan IN ('starter', 'pro', 'enterprise')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de usuários
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de grupos do WhatsApp
CREATE TABLE whatsapp_groups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  wa_group_id TEXT NOT NULL, -- ID do grupo no WhatsApp
  name TEXT NOT NULL,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  participants JSONB DEFAULT '[]'::jsonb, -- Array com classificação
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(company_id, wa_group_id)
);

-- Tabela de grupos por usuário (many-to-many)
CREATE TABLE user_groups (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  group_id UUID REFERENCES whatsapp_groups(id) ON DELETE CASCADE,
  assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (user_id, group_id)
);

-- Tabela de mensagens
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id UUID REFERENCES whatsapp_groups(id) ON DELETE CASCADE NOT NULL,
  wa_message_id TEXT UNIQUE NOT NULL,
  sender_number TEXT NOT NULL,
  sender_name TEXT,
  content TEXT NOT NULL,
  type TEXT DEFAULT 'text' CHECK (type IN ('text', 'image', 'audio', 'document')),
  media_url TEXT,
  quoted_message_id UUID REFERENCES messages(id),
  is_from_me BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de templates de mensagens
CREATE TABLE message_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- ÍNDICES PARA PERFORMANCE
-- =====================================================

CREATE INDEX idx_users_company_id ON users(company_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_whatsapp_groups_company_id ON whatsapp_groups(company_id);
CREATE INDEX idx_whatsapp_groups_wa_group_id ON whatsapp_groups(wa_group_id);
CREATE INDEX idx_messages_group_id ON messages(group_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX idx_message_templates_company_id ON message_templates(company_id);

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_companies_updated_at
  BEFORE UPDATE ON companies
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_whatsapp_groups_updated_at
  BEFORE UPDATE ON whatsapp_groups
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE message_templates ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- POLICIES - COMPANIES
-- =====================================================

-- Usuários podem ver apenas sua própria empresa
CREATE POLICY "Users can view their own company"
  ON companies FOR SELECT
  USING (
    id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );

-- Apenas admins podem atualizar a empresa
CREATE POLICY "Admins can update their company"
  ON companies FOR UPDATE
  USING (
    id IN (
      SELECT company_id FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- POLICIES - USERS
-- =====================================================

-- Usuários podem ver outros usuários da mesma empresa
CREATE POLICY "Users can view users from their company"
  ON users FOR SELECT
  USING (
    company_id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );

-- Usuários podem atualizar seu próprio perfil
CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (id = auth.uid());

-- Apenas admins podem inserir novos usuários
CREATE POLICY "Admins can insert users"
  ON users FOR INSERT
  WITH CHECK (
    company_id IN (
      SELECT company_id FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Apenas admins podem deletar usuários
CREATE POLICY "Admins can delete users"
  ON users FOR DELETE
  USING (
    company_id IN (
      SELECT company_id FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- POLICIES - WHATSAPP_GROUPS
-- =====================================================

-- Usuários veem apenas grupos da sua empresa OU grupos atribuídos a eles
CREATE POLICY "Users can view groups from their company or assigned to them"
  ON whatsapp_groups FOR SELECT
  USING (
    company_id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
    OR
    id IN (
      SELECT group_id FROM user_groups WHERE user_id = auth.uid()
    )
  );

-- Apenas admins podem inserir grupos
CREATE POLICY "Admins can insert groups"
  ON whatsapp_groups FOR INSERT
  WITH CHECK (
    company_id IN (
      SELECT company_id FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Apenas admins podem atualizar grupos
CREATE POLICY "Admins can update groups"
  ON whatsapp_groups FOR UPDATE
  USING (
    company_id IN (
      SELECT company_id FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Apenas admins podem deletar grupos
CREATE POLICY "Admins can delete groups"
  ON whatsapp_groups FOR DELETE
  USING (
    company_id IN (
      SELECT company_id FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- POLICIES - USER_GROUPS
-- =====================================================

-- Usuários podem ver suas próprias atribuições
CREATE POLICY "Users can view their own group assignments"
  ON user_groups FOR SELECT
  USING (
    user_id = auth.uid()
    OR
    user_id IN (
      SELECT id FROM users
      WHERE company_id IN (
        SELECT company_id FROM users
        WHERE id = auth.uid() AND role = 'admin'
      )
    )
  );

-- Apenas admins podem gerenciar atribuições
CREATE POLICY "Admins can manage group assignments"
  ON user_groups FOR ALL
  USING (
    user_id IN (
      SELECT id FROM users
      WHERE company_id IN (
        SELECT company_id FROM users
        WHERE id = auth.uid() AND role = 'admin'
      )
    )
  );

-- =====================================================
-- POLICIES - MESSAGES
-- =====================================================

-- Usuários veem mensagens dos grupos que têm acesso
CREATE POLICY "Users can view messages from their groups"
  ON messages FOR SELECT
  USING (
    group_id IN (
      SELECT id FROM whatsapp_groups
      WHERE company_id IN (
        SELECT company_id FROM users WHERE id = auth.uid()
      )
      OR
      id IN (
        SELECT group_id FROM user_groups WHERE user_id = auth.uid()
      )
    )
  );

-- Sistema pode inserir mensagens (via service role)
CREATE POLICY "System can insert messages"
  ON messages FOR INSERT
  WITH CHECK (true);

-- =====================================================
-- POLICIES - MESSAGE_TEMPLATES
-- =====================================================

-- Usuários veem templates da sua empresa
CREATE POLICY "Users can view templates from their company"
  ON message_templates FOR SELECT
  USING (
    company_id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );

-- Usuários podem criar templates
CREATE POLICY "Users can create templates"
  ON message_templates FOR INSERT
  WITH CHECK (
    company_id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
    AND created_by = auth.uid()
  );

-- Usuários podem atualizar seus próprios templates
CREATE POLICY "Users can update their own templates"
  ON message_templates FOR UPDATE
  USING (created_by = auth.uid());

-- Usuários podem deletar seus próprios templates ou admins podem deletar qualquer um
CREATE POLICY "Users can delete their own templates or admins can delete any"
  ON message_templates FOR DELETE
  USING (
    created_by = auth.uid()
    OR
    company_id IN (
      SELECT company_id FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- FUNÇÕES ÚTEIS
-- =====================================================

-- Função para buscar a empresa do usuário atual
CREATE OR REPLACE FUNCTION get_user_company_id()
RETURNS UUID AS $$
  SELECT company_id FROM users WHERE id = auth.uid()
$$ LANGUAGE SQL SECURITY DEFINER;

-- Função para verificar se o usuário é admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM users
    WHERE id = auth.uid() AND role = 'admin'
  )
$$ LANGUAGE SQL SECURITY DEFINER;

-- =====================================================
-- DADOS DE EXEMPLO (OPCIONAL - COMENTADO)
-- =====================================================

-- Descomente para inserir dados de teste

-- INSERT INTO companies (name, slug, plan) VALUES
-- ('Empresa Demo', 'empresa-demo', 'pro');

-- Nota: Para criar usuários, você precisa usar o Supabase Auth
-- e então inserir na tabela users com o ID retornado

-- =====================================================
-- FIM DO SCHEMA
-- =====================================================
