'use client'

import { useUser } from '@/hooks/use-user'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageSquare, Users, Clock, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const { user, isLoading } = useUser()

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[hsl(var(--primary))] border-t-transparent mx-auto" />
          <p className="mt-4 text-[hsl(var(--muted-foreground))]">Carregando...</p>
        </div>
      </div>
    )
  }

  const stats = [
    {
      title: 'Grupos Ativos',
      value: '0',
      description: 'Nenhum grupo conectado ainda',
      icon: MessageSquare,
      color: 'text-blue-500',
    },
    {
      title: 'Mensagens Hoje',
      value: '0',
      description: 'Nenhuma mensagem recebida',
      icon: TrendingUp,
      color: 'text-green-500',
    },
    {
      title: 'Participantes',
      value: '0',
      description: 'Total de contatos',
      icon: Users,
      color: 'text-purple-500',
    },
    {
      title: 'Tempo Médio',
      value: '-',
      description: 'Tempo de resposta',
      icon: Clock,
      color: 'text-orange-500',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-[hsl(var(--muted-foreground))]">
          Bem-vindo de volta, {user?.name}!
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bem-vindo ao WhatsApp Manager</CardTitle>
          <CardDescription>
            Sistema de gerenciamento de grupos do WhatsApp B2B
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Próximos passos:</h3>
            <ul className="space-y-2 text-sm text-[hsl(var(--muted-foreground))]">
              <li>• Configure a conexão com o WhatsApp</li>
              <li>• Adicione seus grupos para gerenciamento</li>
              <li>• Convide membros da sua equipe</li>
              <li>• Configure templates de mensagens</li>
            </ul>
          </div>

          <div className="rounded-lg bg-[hsl(var(--muted))] p-4">
            <p className="text-sm">
              <strong>Nota:</strong> Para começar a usar o sistema, você precisa conectar
              sua conta do WhatsApp. Vá para Configurações para fazer a conexão.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
