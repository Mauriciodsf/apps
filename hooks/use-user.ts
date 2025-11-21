'use client'

import { createClient } from '@/lib/supabase/client'
import type { User } from '@/types/database'
import { useQuery } from '@tanstack/react-query'

export function useUser() {
  const supabase = createClient()

  const { data: authUser, isLoading: isAuthLoading } = useQuery({
    queryKey: ['auth-user'],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser()
      if (error) throw error
      return data.user
    },
  })

  const { data: user, isLoading: isUserLoading } = useQuery({
    queryKey: ['user', authUser?.id],
    queryFn: async () => {
      if (!authUser?.id) return null

      const { data, error } = await supabase
        .from('users')
        .select('*, companies(*)')
        .eq('id', authUser.id)
        .single()

      if (error) throw error
      return data as User & { companies: any }
    },
    enabled: !!authUser?.id,
  })

  return {
    user,
    authUser,
    isLoading: isAuthLoading || isUserLoading,
  }
}
