'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    companySlug: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (formData.password !== formData.confirmPassword) {
        toast.error('As senhas não coincidem')
        setIsLoading(false)
        return
      }

      if (formData.password.length < 6) {
        toast.error('A senha deve ter pelo menos 6 caracteres')
        setIsLoading(false)
        return
      }

      const supabase = createClient()

      // 1. Criar o usuário no auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            name: formData.name,
          },
        },
      })

      if (authError) {
        toast.error('Erro ao criar conta', {
          description: authError.message,
        })
        return
      }

      if (!authData.user) {
        toast.error('Erro ao criar usuário')
        return
      }

      // 2. Criar a empresa
      const { data: companyData, error: companyError } = await supabase
        .from('companies')
        .insert({
          name: formData.companyName,
          slug: formData.companySlug.toLowerCase().replace(/\s+/g, '-'),
          plan: 'starter',
        })
        .select()
        .single()

      if (companyError) {
        toast.error('Erro ao criar empresa', {
          description: companyError.message,
        })
        // Idealmente, você deveria fazer rollback do usuário aqui
        return
      }

      // 3. Criar o registro do usuário na tabela users
      const { error: userError } = await supabase.from('users').insert({
        id: authData.user.id,
        company_id: companyData.id,
        name: formData.name,
        email: formData.email,
        role: 'admin',
      })

      if (userError) {
        toast.error('Erro ao criar perfil do usuário', {
          description: userError.message,
        })
        return
      }

      toast.success('Conta criada com sucesso!', {
        description: 'Verifique seu email para confirmar sua conta.',
      })

      setTimeout(() => {
        router.push('/login')
      }, 2000)
    } catch (error) {
      toast.error('Erro inesperado ao criar conta')
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--background))] p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Criar conta</CardTitle>
          <CardDescription>
            Preencha os dados abaixo para criar sua conta e empresa
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome completo</Label>
              <Input
                id="name"
                type="text"
                placeholder="João Silva"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyName">Nome da empresa</Label>
              <Input
                id="companyName"
                type="text"
                placeholder="Minha Empresa"
                value={formData.companyName}
                onChange={(e) => {
                  const name = e.target.value
                  const slug = name.toLowerCase().replace(/\s+/g, '-')
                  setFormData({ ...formData, companyName: name, companySlug: slug })
                }}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companySlug">Slug da empresa</Label>
              <Input
                id="companySlug"
                type="text"
                placeholder="minha-empresa"
                value={formData.companySlug}
                onChange={(e) =>
                  setFormData({ ...formData, companySlug: e.target.value })
                }
                required
                disabled={isLoading}
              />
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                URL: {formData.companySlug || 'sua-empresa'}.seudominio.com
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar senha</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                required
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Criando conta...' : 'Criar conta'}
            </Button>

            <div className="text-center text-sm">
              Já tem uma conta?{' '}
              <Link
                href="/login"
                className="text-[hsl(var(--primary))] hover:underline"
              >
                Faça login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
