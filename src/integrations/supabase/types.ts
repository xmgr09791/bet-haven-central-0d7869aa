export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      agent_requests: {
        Row: {
          created_at: string | null
          id: string
          message: string | null
          profile_id: string
          requested_role: Database["public"]["Enums"]["app_role"]
          status: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          message?: string | null
          profile_id: string
          requested_role: Database["public"]["Enums"]["app_role"]
          status?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string | null
          profile_id?: string
          requested_role?: Database["public"]["Enums"]["app_role"]
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_requests_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bets: {
        Row: {
          bet_type: string
          created_at: string | null
          id: string
          match_event: string
          odds: number
          profile_id: string
          profit: number | null
          result: string | null
          selection: string
          stake: number
        }
        Insert: {
          bet_type?: string
          created_at?: string | null
          id?: string
          match_event: string
          odds?: number
          profile_id: string
          profit?: number | null
          result?: string | null
          selection: string
          stake?: number
        }
        Update: {
          bet_type?: string
          created_at?: string | null
          id?: string
          match_event?: string
          odds?: number
          profile_id?: string
          profit?: number | null
          result?: string | null
          selection?: string
          stake?: number
        }
        Relationships: [
          {
            foreignKeyName: "bets_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      commissions: {
        Row: {
          amount: number
          comm_rate: number
          created_at: string | null
          from_profile_id: string
          id: string
          match_event: string | null
          profile_id: string
          turnover: number
          type: string
        }
        Insert: {
          amount?: number
          comm_rate?: number
          created_at?: string | null
          from_profile_id: string
          id?: string
          match_event?: string | null
          profile_id: string
          turnover?: number
          type?: string
        }
        Update: {
          amount?: number
          comm_rate?: number
          created_at?: string | null
          from_profile_id?: string
          id?: string
          match_event?: string | null
          profile_id?: string
          turnover?: number
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "commissions_from_profile_id_fkey"
            columns: ["from_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      deposits: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          method: string | null
          profile_id: string
          status: string | null
          utr: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          method?: string | null
          profile_id: string
          status?: string | null
          utr?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          method?: string | null
          profile_id?: string
          status?: string | null
          utr?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deposits_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      kyc_submissions: {
        Row: {
          admin_note: string | null
          back_image_url: string | null
          created_at: string | null
          document_number: string | null
          document_type: string
          front_image_url: string | null
          id: string
          profile_id: string
          reviewed_at: string | null
          selfie_url: string | null
          status: string
          updated_at: string | null
        }
        Insert: {
          admin_note?: string | null
          back_image_url?: string | null
          created_at?: string | null
          document_number?: string | null
          document_type?: string
          front_image_url?: string | null
          id?: string
          profile_id: string
          reviewed_at?: string | null
          selfie_url?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          admin_note?: string | null
          back_image_url?: string | null
          created_at?: string | null
          document_number?: string | null
          document_type?: string
          front_image_url?: string | null
          id?: string
          profile_id?: string
          reviewed_at?: string | null
          selfie_url?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kyc_submissions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_accounts: {
        Row: {
          account_number: string | null
          bank_name: string | null
          created_at: string | null
          holder_name: string | null
          id: string
          ifsc_code: string | null
          is_active: boolean
          label: string
          type: string
          updated_at: string | null
          upi_id: string | null
          usage_count: number
        }
        Insert: {
          account_number?: string | null
          bank_name?: string | null
          created_at?: string | null
          holder_name?: string | null
          id?: string
          ifsc_code?: string | null
          is_active?: boolean
          label?: string
          type?: string
          updated_at?: string | null
          upi_id?: string | null
          usage_count?: number
        }
        Update: {
          account_number?: string | null
          bank_name?: string | null
          created_at?: string | null
          holder_name?: string | null
          id?: string
          ifsc_code?: string | null
          is_active?: boolean
          label?: string
          type?: string
          updated_at?: string | null
          upi_id?: string | null
          usage_count?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          balance: number | null
          commission: number | null
          created_at: string | null
          display_id: string
          id: string
          kyc: string | null
          name: string
          parent_id: string | null
          phone: string | null
          referral_code: string | null
          referred_by: string | null
          share: number | null
          status: string | null
          updated_at: string | null
          user_id: string | null
          vip_level: string
        }
        Insert: {
          balance?: number | null
          commission?: number | null
          created_at?: string | null
          display_id: string
          id?: string
          kyc?: string | null
          name: string
          parent_id?: string | null
          phone?: string | null
          referral_code?: string | null
          referred_by?: string | null
          share?: number | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
          vip_level?: string
        }
        Update: {
          balance?: number | null
          commission?: number | null
          created_at?: string | null
          display_id?: string
          id?: string
          kyc?: string | null
          name?: string
          parent_id?: string | null
          phone?: string | null
          referral_code?: string | null
          referred_by?: string | null
          share?: number | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
          vip_level?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_earnings: {
        Row: {
          amount: number
          created_at: string | null
          description: string | null
          id: string
          referred_profile_id: string
          referrer_profile_id: string
          type: string
        }
        Insert: {
          amount?: number
          created_at?: string | null
          description?: string | null
          id?: string
          referred_profile_id: string
          referrer_profile_id: string
          type?: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string | null
          id?: string
          referred_profile_id?: string
          referrer_profile_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_earnings_referred_profile_id_fkey"
            columns: ["referred_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_earnings_referrer_profile_id_fkey"
            columns: ["referrer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      settlements: {
        Row: {
          agent_profile_id: string
          amount: number
          created_at: string | null
          id: string
          note: string | null
          profile_id: string
          reason: string
          status: string
          type: string
        }
        Insert: {
          agent_profile_id: string
          amount: number
          created_at?: string | null
          id?: string
          note?: string | null
          profile_id: string
          reason: string
          status?: string
          type?: string
        }
        Update: {
          agent_profile_id?: string
          amount?: number
          created_at?: string | null
          id?: string
          note?: string | null
          profile_id?: string
          reason?: string
          status?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "settlements_agent_profile_id_fkey"
            columns: ["agent_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          category: string
          id: string
          key: string
          updated_at: string | null
          value: string
        }
        Insert: {
          category?: string
          id?: string
          key: string
          updated_at?: string | null
          value: string
        }
        Update: {
          category?: string
          id?: string
          key?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      support_categories: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          category_id: string | null
          created_at: string | null
          id: string
          is_read_admin: boolean
          is_read_user: boolean
          priority: string
          profile_id: string
          status: string
          subject: string
          ticket_id: string
          updated_at: string | null
        }
        Insert: {
          category_id?: string | null
          created_at?: string | null
          id?: string
          is_read_admin?: boolean
          is_read_user?: boolean
          priority?: string
          profile_id: string
          status?: string
          subject: string
          ticket_id?: string
          updated_at?: string | null
        }
        Update: {
          category_id?: string | null
          created_at?: string | null
          id?: string
          is_read_admin?: boolean
          is_read_user?: boolean
          priority?: string
          profile_id?: string
          status?: string
          subject?: string
          ticket_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "support_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_messages: {
        Row: {
          attachment_url: string | null
          created_at: string | null
          id: string
          is_read: boolean
          message: string
          sender_name: string
          sender_profile_id: string | null
          sender_type: string
          ticket_id: string
        }
        Insert: {
          attachment_url?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean
          message: string
          sender_name: string
          sender_profile_id?: string | null
          sender_type?: string
          ticket_id: string
        }
        Update: {
          attachment_url?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean
          message?: string
          sender_name?: string
          sender_profile_id?: string | null
          sender_type?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_sender_profile_id_fkey"
            columns: ["sender_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          balance: number | null
          created_at: string | null
          credit: number | null
          debit: number | null
          description: string
          id: string
          profile_id: string
          type: string
        }
        Insert: {
          balance?: number | null
          created_at?: string | null
          credit?: number | null
          debit?: number | null
          description: string
          id?: string
          profile_id: string
          type?: string
        }
        Update: {
          balance?: number | null
          created_at?: string | null
          credit?: number | null
          debit?: number | null
          description?: string
          id?: string
          profile_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      withdrawals: {
        Row: {
          amount: number
          bank_info: string | null
          created_at: string | null
          id: string
          method: string | null
          profile_id: string
          status: string | null
        }
        Insert: {
          amount: number
          bank_info?: string | null
          created_at?: string | null
          id?: string
          method?: string | null
          profile_id: string
          status?: string | null
        }
        Update: {
          amount?: number
          bank_info?: string | null
          created_at?: string | null
          id?: string
          method?: string | null
          profile_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "withdrawals_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_my_profile_id: { Args: never; Returns: string }
      has_role: {
        Args: {
          _profile_id: string
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: boolean
      }
      is_admin: { Args: never; Returns: boolean }
      is_agent_or_above: { Args: never; Returns: boolean }
    }
    Enums: {
      app_role:
        | "admin"
        | "super_stockist"
        | "stockist"
        | "master"
        | "agent"
        | "sub_agent"
        | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "super_stockist",
        "stockist",
        "master",
        "agent",
        "sub_agent",
        "user",
      ],
    },
  },
} as const
