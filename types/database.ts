export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          name: string
          slug: string
          plan: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          plan?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          plan?: string
          created_at?: string
          updated_at?: string
        }
      }
      users: {
        Row: {
          id: string
          company_id: string
          name: string
          email: string
          role: 'admin' | 'user'
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          company_id: string
          name: string
          email: string
          role?: 'admin' | 'user'
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          name?: string
          email?: string
          role?: 'admin' | 'user'
          avatar_url?: string | null
          created_at?: string
        }
      }
      whatsapp_groups: {
        Row: {
          id: string
          company_id: string
          wa_group_id: string
          name: string
          avatar_url: string | null
          is_active: boolean
          participants: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          wa_group_id: string
          name: string
          avatar_url?: string | null
          is_active?: boolean
          participants?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          wa_group_id?: string
          name?: string
          avatar_url?: string | null
          is_active?: boolean
          participants?: Json
          created_at?: string
          updated_at?: string
        }
      }
      user_groups: {
        Row: {
          user_id: string
          group_id: string
          assigned_at: string
        }
        Insert: {
          user_id: string
          group_id: string
          assigned_at?: string
        }
        Update: {
          user_id?: string
          group_id?: string
          assigned_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          group_id: string
          wa_message_id: string
          sender_number: string
          sender_name: string | null
          content: string
          type: 'text' | 'image' | 'audio' | 'document'
          media_url: string | null
          quoted_message_id: string | null
          is_from_me: boolean
          created_at: string
        }
        Insert: {
          id?: string
          group_id: string
          wa_message_id: string
          sender_number: string
          sender_name?: string | null
          content: string
          type?: 'text' | 'image' | 'audio' | 'document'
          media_url?: string | null
          quoted_message_id?: string | null
          is_from_me?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          group_id?: string
          wa_message_id?: string
          sender_number?: string
          sender_name?: string | null
          content?: string
          type?: 'text' | 'image' | 'audio' | 'document'
          media_url?: string | null
          quoted_message_id?: string | null
          is_from_me?: boolean
          created_at?: string
        }
      }
      message_templates: {
        Row: {
          id: string
          company_id: string
          title: string
          content: string
          created_by: string
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          title: string
          content: string
          created_by: string
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          title?: string
          content?: string
          created_by?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

// Helper types
export type Company = Database['public']['Tables']['companies']['Row']
export type User = Database['public']['Tables']['users']['Row']
export type WhatsAppGroup = Database['public']['Tables']['whatsapp_groups']['Row']
export type Message = Database['public']['Tables']['messages']['Row']
export type MessageTemplate = Database['public']['Tables']['message_templates']['Row']

export interface Participant {
  number: string
  name: string
  type: 'cliente' | 'fornecedor' | 'equipe'
}
