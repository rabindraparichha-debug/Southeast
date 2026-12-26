export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      ad_conversions: {
        Row: {
          attempts: number;
          created_at: string;
          gclid: string;
          id: string;
          last_error: string | null;
          lead_id: string;
          occurred_at: string;
          sent_at: string | null;
          stage: string;
          status: string;
          value_paise: number;
        };
        ComputedFields: never;
        Insert: {
          attempts?: number;
          created_at?: string;
          gclid: string;
          id?: string;
          last_error?: string | null;
          lead_id: string;
          occurred_at: string;
          sent_at?: string | null;
          stage: string;
          status?: string;
          value_paise?: number;
        };
        Update: {
          attempts?: number;
          created_at?: string;
          gclid?: string;
          id?: string;
          last_error?: string | null;
          lead_id?: string;
          occurred_at?: string;
          sent_at?: string | null;
          stage?: string;
          status?: string;
          value_paise?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'ad_conversions_lead_id_fkey';
            columns: ['lead_id'];
            isOneToOne: false;
            referencedRelation: 'leads';
            referencedColumns: ['id'];
          },
        ];
      };
      addresses: {
        Row: {
          area: string | null;
          created_at: string;
          customer_id: string;
          delivery_notes: string | null;
          geo_point: unknown;
          id: string;
          is_default: boolean;
          kitchen_id: string;
          label: string | null;
          landmark: string | null;
          lat: number | null;
          line1: string | null;
          lng: number | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          area?: string | null;
          created_at?: string;
          customer_id: string;
          delivery_notes?: string | null;
          geo_point?: never;
          id?: string;
          is_default?: boolean;
          kitchen_id: string;
          label?: string | null;
          landmark?: string | null;
          lat?: number | null;
          line1?: string | null;
          lng?: number | null;
          updated_at?: string;
        };
        Update: {
          area?: string | null;
          created_at?: string;
          customer_id?: string;
          delivery_notes?: string | null;
          geo_point?: never;
          id?: string;
          is_default?: boolean;
          kitchen_id?: string;
          label?: string | null;
          landmark?: string | null;
          lat?: number | null;
          line1?: string | null;
          lng?: number | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'addresses_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'addresses_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      admin_actions: {
        Row: {
          action: string;
          admin_id: string;
          after: Json | null;
          before: Json | null;
          created_at: string;
          id: number;
          kitchen_id: string | null;
          reason: string | null;
          target: string | null;
        };
        ComputedFields: never;
        Insert: {
          action: string;
          admin_id: string;
          after?: Json | null;
          before?: Json | null;
          created_at?: string;
          id?: never;
          kitchen_id?: string | null;
          reason?: string | null;
          target?: string | null;
        };
        Update: {
          action?: string;
          admin_id?: string;
          after?: Json | null;
          before?: Json | null;
          created_at?: string;
          id?: never;
          kitchen_id?: string | null;
          reason?: string | null;
          target?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'admin_actions_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      ai_usage: {
        Row: {
          calls: number;
          conversation_id: string;
          day: string;
          kitchen_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          calls?: number;
          conversation_id: string;
          day: string;
          kitchen_id?: string | null;
          updated_at?: string;
        };
        Update: {
          calls?: number;
          conversation_id?: string;
          day?: string;
          kitchen_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'ai_usage_conversation_id_fkey';
            columns: ['conversation_id'];
            isOneToOne: false;
            referencedRelation: 'conversations';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ai_usage_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      areas: {
        Row: {
          aliases: string[];
          city: string;
          id: string;
          lat: number;
          lng: number;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          aliases?: string[];
          city?: string;
          id?: string;
          lat: number;
          lng: number;
          name: string;
        };
        Update: {
          aliases?: string[];
          city?: string;
          id?: string;
          lat?: number;
          lng?: number;
          name?: string;
        };
        Relationships: [];
      };
      audit_log: {
        Row: {
          action: string;
          actor_id: string | null;
          actor_role: string | null;
          after: Json | null;
          before: Json | null;
          created_at: string;
          id: number;
          kitchen_id: string | null;
          row_id: string | null;
          table_name: string;
        };
        ComputedFields: never;
        Insert: {
          action: string;
          actor_id?: string | null;
          actor_role?: string | null;
          after?: Json | null;
          before?: Json | null;
          created_at?: string;
          id?: never;
          kitchen_id?: string | null;
          row_id?: string | null;
          table_name: string;
        };
        Update: {
          action?: string;
          actor_id?: string | null;
          actor_role?: string | null;
          after?: Json | null;
          before?: Json | null;
          created_at?: string;
          id?: never;
          kitchen_id?: string | null;
          row_id?: string | null;
          table_name?: string;
        };
        Relationships: [];
      };
      balance_entries: {
        Row: {
          amount_paise: number;
          created_at: string;
          created_by: string | null;
          customer_id: string;
          id: string;
          kitchen_id: string;
          meals: number;
          note: string | null;
          ref_id: string | null;
          ref_type: string | null;
          seq: number;
          type: Database['public']['Enums']['balance_entry_type'];
        };
        ComputedFields: never;
        Insert: {
          amount_paise?: number;
          created_at?: string;
          created_by?: string | null;
          customer_id: string;
          id?: string;
          kitchen_id: string;
          meals: number;
          note?: string | null;
          ref_id?: string | null;
          ref_type?: string | null;
          seq?: never;
          type: Database['public']['Enums']['balance_entry_type'];
        };
        Update: {
          amount_paise?: number;
          created_at?: string;
          created_by?: string | null;
          customer_id?: string;
          id?: string;
          kitchen_id?: string;
          meals?: number;
          note?: string | null;
          ref_id?: string | null;
          ref_type?: string | null;
          seq?: never;
          type?: Database['public']['Enums']['balance_entry_type'];
        };
        Relationships: [
          {
            foreignKeyName: 'balance_entries_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'balance_entries_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      broadcasts: {
        Row: {
          body: string;
          created_at: string;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          recipients: number;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          recipients: number;
        };
        Update: {
          body?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          recipients?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'broadcasts_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      change_requests: {
        Row: {
          change_id: string | null;
          channel: Database['public']['Enums']['change_channel'];
          client_op: string | null;
          customer_id: string;
          decided_at: string | null;
          decided_by: string | null;
          decision_note: string | null;
          from_date: string;
          id: string;
          kitchen_id: string;
          note: string | null;
          requested_at: string;
          requested_by: string;
          result: Json | null;
          slot: Database['public']['Enums']['meal_slot'] | null;
          status: string;
          stop_id: string | null;
          subscription_id: string | null;
          to_date: string | null;
          type: Database['public']['Enums']['change_type'];
        };
        ComputedFields: never;
        Insert: {
          change_id?: string | null;
          channel?: Database['public']['Enums']['change_channel'];
          client_op?: string | null;
          customer_id: string;
          decided_at?: string | null;
          decided_by?: string | null;
          decision_note?: string | null;
          from_date: string;
          id?: string;
          kitchen_id: string;
          note?: string | null;
          requested_at?: string;
          requested_by: string;
          result?: Json | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          status?: string;
          stop_id?: string | null;
          subscription_id?: string | null;
          to_date?: string | null;
          type: Database['public']['Enums']['change_type'];
        };
        Update: {
          change_id?: string | null;
          channel?: Database['public']['Enums']['change_channel'];
          client_op?: string | null;
          customer_id?: string;
          decided_at?: string | null;
          decided_by?: string | null;
          decision_note?: string | null;
          from_date?: string;
          id?: string;
          kitchen_id?: string;
          note?: string | null;
          requested_at?: string;
          requested_by?: string;
          result?: Json | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          status?: string;
          stop_id?: string | null;
          subscription_id?: string | null;
          to_date?: string | null;
          type?: Database['public']['Enums']['change_type'];
        };
        Relationships: [
          {
            foreignKeyName: 'change_requests_change_id_fkey';
            columns: ['change_id'];
            isOneToOne: false;
            referencedRelation: 'schedule_changes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'change_requests_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'change_requests_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'change_requests_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'change_requests_stop_id_kitchen_id_fkey';
            columns: ['stop_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_stops';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'change_requests_subscription_id_kitchen_id_fkey';
            columns: ['subscription_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'subscriptions';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      churn_risks: {
        Row: {
          computed_at: string;
          computed_on: string;
          customer_id: string;
          detail: NonNullable<Json>;
          kitchen_id: string;
          reasons: string[];
        };
        ComputedFields: never;
        Insert: {
          computed_at?: string;
          computed_on: string;
          customer_id: string;
          detail?: NonNullable<Json>;
          kitchen_id: string;
          reasons: string[];
        };
        Update: {
          computed_at?: string;
          computed_on?: string;
          customer_id?: string;
          detail?: NonNullable<Json>;
          kitchen_id?: string;
          reasons?: string[];
        };
        Relationships: [
          {
            foreignKeyName: 'churn_risks_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'churn_risks_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      complaint_admin_events: {
        Row: {
          action: string;
          admin_id: string;
          complaint_id: string;
          created_at: string;
          detail: NonNullable<Json>;
          id: number;
          kitchen_id: string;
          note: string | null;
        };
        ComputedFields: never;
        Insert: {
          action: string;
          admin_id: string;
          complaint_id: string;
          created_at?: string;
          detail?: NonNullable<Json>;
          id?: never;
          kitchen_id: string;
          note?: string | null;
        };
        Update: {
          action?: string;
          admin_id?: string;
          complaint_id?: string;
          created_at?: string;
          detail?: NonNullable<Json>;
          id?: never;
          kitchen_id?: string;
          note?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'complaint_admin_events_complaint_id_fkey';
            columns: ['complaint_id'];
            isOneToOne: false;
            referencedRelation: 'complaints';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'complaint_admin_events_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      complaints: {
        Row: {
          assigned_admin_id: string | null;
          assigned_at: string | null;
          auto_credit_entry_id: string | null;
          category: string;
          channel: string;
          conversation_id: string | null;
          created_at: string;
          customer_id: string;
          description: string | null;
          escalated_at: string | null;
          id: string;
          kitchen_id: string;
          logged_by: string | null;
          meal_order_id: string | null;
          photo_url: string | null;
          refund_entry_id: string | null;
          resolution_note: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          responded_at: string | null;
          status: string;
          subscription_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          assigned_admin_id?: string | null;
          assigned_at?: string | null;
          auto_credit_entry_id?: string | null;
          category: string;
          channel: string;
          conversation_id?: string | null;
          created_at?: string;
          customer_id: string;
          description?: string | null;
          escalated_at?: string | null;
          id?: string;
          kitchen_id: string;
          logged_by?: string | null;
          meal_order_id?: string | null;
          photo_url?: string | null;
          refund_entry_id?: string | null;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          responded_at?: string | null;
          status?: string;
          subscription_id?: string | null;
          updated_at?: string;
        };
        Update: {
          assigned_admin_id?: string | null;
          assigned_at?: string | null;
          auto_credit_entry_id?: string | null;
          category?: string;
          channel?: string;
          conversation_id?: string | null;
          created_at?: string;
          customer_id?: string;
          description?: string | null;
          escalated_at?: string | null;
          id?: string;
          kitchen_id?: string;
          logged_by?: string | null;
          meal_order_id?: string | null;
          photo_url?: string | null;
          refund_entry_id?: string | null;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          responded_at?: string | null;
          status?: string;
          subscription_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'complaints_auto_credit_entry_id_fkey';
            columns: ['auto_credit_entry_id'];
            isOneToOne: false;
            referencedRelation: 'balance_entries';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'complaints_conversation_id_fkey';
            columns: ['conversation_id'];
            isOneToOne: false;
            referencedRelation: 'conversations';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'complaints_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'complaints_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'complaints_meal_order_id_kitchen_id_fkey';
            columns: ['meal_order_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'meal_orders';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'complaints_refund_entry_id_fkey';
            columns: ['refund_entry_id'];
            isOneToOne: false;
            referencedRelation: 'balance_entries';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'complaints_subscription_fk';
            columns: ['subscription_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'subscriptions';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      consents: {
        Row: {
          basis: string;
          channel: string;
          created_at: string;
          customer_id: string | null;
          id: string;
          kitchen_id: string;
          notice_version: string;
          purpose: string;
          recorded_by: string | null;
          withdrawn_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          basis: string;
          channel: string;
          created_at?: string;
          customer_id?: string | null;
          id?: string;
          kitchen_id: string;
          notice_version?: string;
          purpose: string;
          recorded_by?: string | null;
          withdrawn_at?: string | null;
        };
        Update: {
          basis?: string;
          channel?: string;
          created_at?: string;
          customer_id?: string | null;
          id?: string;
          kitchen_id?: string;
          notice_version?: string;
          purpose?: string;
          recorded_by?: string | null;
          withdrawn_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'consents_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'consents_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'consents_kitchen_fk';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      conversations: {
        Row: {
          contact_name: string | null;
          created_at: string;
          customer_id: string | null;
          handoff_at: string | null;
          handoff_open: boolean;
          id: string;
          kitchen_id: string | null;
          language: Database['public']['Enums']['language_code'];
          last_inbound_at: string | null;
          last_message_at: string | null;
          phone_enc: string;
          phone_last4: string;
          state: NonNullable<Json>;
          unread_count: number;
          updated_at: string;
          wa_phone_hash: string;
        };
        ComputedFields: never;
        Insert: {
          contact_name?: string | null;
          created_at?: string;
          customer_id?: string | null;
          handoff_at?: string | null;
          handoff_open?: boolean;
          id?: string;
          kitchen_id?: string | null;
          language?: Database['public']['Enums']['language_code'];
          last_inbound_at?: string | null;
          last_message_at?: string | null;
          phone_enc: string;
          phone_last4: string;
          state?: NonNullable<Json>;
          unread_count?: number;
          updated_at?: string;
          wa_phone_hash: string;
        };
        Update: {
          contact_name?: string | null;
          created_at?: string;
          customer_id?: string | null;
          handoff_at?: string | null;
          handoff_open?: boolean;
          id?: string;
          kitchen_id?: string | null;
          language?: Database['public']['Enums']['language_code'];
          last_inbound_at?: string | null;
          last_message_at?: string | null;
          phone_enc?: string;
          phone_last4?: string;
          state?: NonNullable<Json>;
          unread_count?: number;
          updated_at?: string;
          wa_phone_hash?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'conversations_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'conversations_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'conversations_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      count_snapshots: {
        Row: {
          id: string;
          kitchen_id: string;
          locked_at: string;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          totals: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          kitchen_id: string;
          locked_at: string;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          totals: NonNullable<Json>;
        };
        Update: {
          id?: string;
          kitchen_id?: string;
          locked_at?: string;
          service_date?: string;
          slot?: Database['public']['Enums']['meal_slot'];
          totals?: NonNullable<Json>;
        };
        Relationships: [
          {
            foreignKeyName: 'count_snapshots_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      customer_health: {
        Row: {
          consent_at: string;
          consent_basis: string;
          customer_id: string;
          kitchen_id: string;
          recorded_by: string | null;
          tags: string[];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          consent_at: string;
          consent_basis: string;
          customer_id: string;
          kitchen_id: string;
          recorded_by?: string | null;
          tags: string[];
          updated_at?: string;
        };
        Update: {
          consent_at?: string;
          consent_basis?: string;
          customer_id?: string;
          kitchen_id?: string;
          recorded_by?: string | null;
          tags?: string[];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'customer_health_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'customer_health_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      customer_magic_links: {
        Row: {
          created_at: string;
          customer_id: string;
          expires_at: string;
          id: string;
          kitchen_id: string;
          last_used_at: string | null;
          revoked_at: string | null;
          token_hash: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          customer_id: string;
          expires_at: string;
          id?: string;
          kitchen_id: string;
          last_used_at?: string | null;
          revoked_at?: string | null;
          token_hash: string;
        };
        Update: {
          created_at?: string;
          customer_id?: string;
          expires_at?: string;
          id?: string;
          kitchen_id?: string;
          last_used_at?: string | null;
          revoked_at?: string | null;
          token_hash?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'customer_magic_links_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'customer_magic_links_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      customers: {
        Row: {
          billing_mode: Database['public']['Enums']['billing_mode'];
          consent_at: string | null;
          consent_basis: string | null;
          created_at: string;
          created_by: string | null;
          deleted_at: string | null;
          diet: Database['public']['Enums']['diet_type'];
          id: string;
          kitchen_id: string;
          name: string;
          notes: string | null;
          observes_kartika: boolean;
          observes_veg_days: boolean;
          office_id: string | null;
          payer_customer_id: string | null;
          phone_enc: string | null;
          phone_hash: string | null;
          phone_last4: string | null;
          platform_sourced: boolean;
          preferred_language: Database['public']['Enums']['language_code'];
          referral_code: string | null;
          source: Database['public']['Enums']['customer_source'];
          updated_at: string;
          whatsapp_opt_in: boolean;
        };
        ComputedFields: never;
        Insert: {
          billing_mode: Database['public']['Enums']['billing_mode'];
          consent_at?: string | null;
          consent_basis?: string | null;
          created_at?: string;
          created_by?: string | null;
          deleted_at?: string | null;
          diet?: Database['public']['Enums']['diet_type'];
          id?: string;
          kitchen_id: string;
          name: string;
          notes?: string | null;
          observes_kartika?: boolean;
          observes_veg_days?: boolean;
          office_id?: string | null;
          payer_customer_id?: string | null;
          phone_enc?: string | null;
          phone_hash?: string | null;
          phone_last4?: string | null;
          platform_sourced?: boolean;
          preferred_language?: Database['public']['Enums']['language_code'];
          referral_code?: string | null;
          source?: Database['public']['Enums']['customer_source'];
          updated_at?: string;
          whatsapp_opt_in?: boolean;
        };
        Update: {
          billing_mode?: Database['public']['Enums']['billing_mode'];
          consent_at?: string | null;
          consent_basis?: string | null;
          created_at?: string;
          created_by?: string | null;
          deleted_at?: string | null;
          diet?: Database['public']['Enums']['diet_type'];
          id?: string;
          kitchen_id?: string;
          name?: string;
          notes?: string | null;
          observes_kartika?: boolean;
          observes_veg_days?: boolean;
          office_id?: string | null;
          payer_customer_id?: string | null;
          phone_enc?: string | null;
          phone_hash?: string | null;
          phone_last4?: string | null;
          platform_sourced?: boolean;
          preferred_language?: Database['public']['Enums']['language_code'];
          referral_code?: string | null;
          source?: Database['public']['Enums']['customer_source'];
          updated_at?: string;
          whatsapp_opt_in?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'customers_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'customers_office_fk';
            columns: ['office_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'offices';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'customers_payer_customer_id_kitchen_id_fkey';
            columns: ['payer_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'customers_payer_customer_id_kitchen_id_fkey';
            columns: ['payer_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      delivery_routes: {
        Row: {
          active: boolean;
          created_at: string;
          id: string;
          kitchen_id: string;
          name: string;
          rider_id: string | null;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          created_at?: string;
          id?: string;
          kitchen_id: string;
          name: string;
          rider_id?: string | null;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          id?: string;
          kitchen_id?: string;
          name?: string;
          rider_id?: string | null;
          slot?: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'delivery_routes_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      delivery_runs: {
        Row: {
          created_at: string;
          finished_at: string | null;
          id: string;
          kitchen_id: string;
          last_lat: number | null;
          last_lng: number | null;
          last_seen_at: string | null;
          planned_km: number | null;
          rider_id: string | null;
          route_id: string;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          started_at: string | null;
          status: Database['public']['Enums']['run_status'];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          finished_at?: string | null;
          id?: string;
          kitchen_id: string;
          last_lat?: number | null;
          last_lng?: number | null;
          last_seen_at?: string | null;
          planned_km?: number | null;
          rider_id?: string | null;
          route_id: string;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          started_at?: string | null;
          status?: Database['public']['Enums']['run_status'];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          finished_at?: string | null;
          id?: string;
          kitchen_id?: string;
          last_lat?: number | null;
          last_lng?: number | null;
          last_seen_at?: string | null;
          planned_km?: number | null;
          rider_id?: string | null;
          route_id?: string;
          service_date?: string;
          slot?: Database['public']['Enums']['meal_slot'];
          started_at?: string | null;
          status?: Database['public']['Enums']['run_status'];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'delivery_runs_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'delivery_runs_route_id_kitchen_id_slot_fkey';
            columns: ['route_id', 'kitchen_id', 'slot'];
            isOneToOne: false;
            referencedRelation: 'delivery_routes';
            referencedColumns: ['id', 'kitchen_id', 'slot'];
          },
        ];
      };
      delivery_stops: {
        Row: {
          address_id: string | null;
          cash_payment_id: string | null;
          changed_at: string | null;
          client_op_id: string | null;
          corrected_at: string | null;
          corrected_by: string | null;
          correction_note: string | null;
          created_at: string;
          credit_decided_at: string | null;
          credit_decided_by: string | null;
          credit_entry_id: string | null;
          credit_note: string | null;
          credit_status: string | null;
          customer_id: string;
          device_at: string | null;
          done_at: string | null;
          done_by: string | null;
          failed_note: string | null;
          failed_reason: Database['public']['Enums']['fail_reason'] | null;
          gps_accuracy_m: number | null;
          gps_distance_m: number | null;
          gps_lat: number | null;
          gps_lng: number | null;
          id: string;
          kitchen_fault: boolean | null;
          kitchen_id: string;
          meal_count: number;
          office_id: string | null;
          offline: boolean;
          otp: string | null;
          otp_attempts: number;
          otp_last_op: string | null;
          otp_ok: boolean | null;
          photo_path: string | null;
          proof_type: Database['public']['Enums']['proof_type'] | null;
          qr_token: string;
          run_id: string;
          seq: number;
          status: Database['public']['Enums']['stop_status'];
          synced_at: string | null;
          tiffins_out: number;
          tiffins_returned: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          address_id?: string | null;
          cash_payment_id?: string | null;
          changed_at?: string | null;
          client_op_id?: string | null;
          corrected_at?: string | null;
          corrected_by?: string | null;
          correction_note?: string | null;
          created_at?: string;
          credit_decided_at?: string | null;
          credit_decided_by?: string | null;
          credit_entry_id?: string | null;
          credit_note?: string | null;
          credit_status?: string | null;
          customer_id: string;
          device_at?: string | null;
          done_at?: string | null;
          done_by?: string | null;
          failed_note?: string | null;
          failed_reason?: Database['public']['Enums']['fail_reason'] | null;
          gps_accuracy_m?: number | null;
          gps_distance_m?: number | null;
          gps_lat?: number | null;
          gps_lng?: number | null;
          id?: string;
          kitchen_fault?: boolean | null;
          kitchen_id: string;
          meal_count: number;
          office_id?: string | null;
          offline?: boolean;
          otp?: string | null;
          otp_attempts?: number;
          otp_last_op?: string | null;
          otp_ok?: boolean | null;
          photo_path?: string | null;
          proof_type?: Database['public']['Enums']['proof_type'] | null;
          qr_token?: string;
          run_id: string;
          seq: number;
          status?: Database['public']['Enums']['stop_status'];
          synced_at?: string | null;
          tiffins_out?: number;
          tiffins_returned?: number;
          updated_at?: string;
        };
        Update: {
          address_id?: string | null;
          cash_payment_id?: string | null;
          changed_at?: string | null;
          client_op_id?: string | null;
          corrected_at?: string | null;
          corrected_by?: string | null;
          correction_note?: string | null;
          created_at?: string;
          credit_decided_at?: string | null;
          credit_decided_by?: string | null;
          credit_entry_id?: string | null;
          credit_note?: string | null;
          credit_status?: string | null;
          customer_id?: string;
          device_at?: string | null;
          done_at?: string | null;
          done_by?: string | null;
          failed_note?: string | null;
          failed_reason?: Database['public']['Enums']['fail_reason'] | null;
          gps_accuracy_m?: number | null;
          gps_distance_m?: number | null;
          gps_lat?: number | null;
          gps_lng?: number | null;
          id?: string;
          kitchen_fault?: boolean | null;
          kitchen_id?: string;
          meal_count?: number;
          office_id?: string | null;
          offline?: boolean;
          otp?: string | null;
          otp_attempts?: number;
          otp_last_op?: string | null;
          otp_ok?: boolean | null;
          photo_path?: string | null;
          proof_type?: Database['public']['Enums']['proof_type'] | null;
          qr_token?: string;
          run_id?: string;
          seq?: number;
          status?: Database['public']['Enums']['stop_status'];
          synced_at?: string | null;
          tiffins_out?: number;
          tiffins_returned?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'delivery_stops_address_id_kitchen_id_fkey';
            columns: ['address_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'addresses';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'delivery_stops_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'delivery_stops_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'delivery_stops_office_fk';
            columns: ['office_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'offices';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'delivery_stops_run_id_kitchen_id_fkey';
            columns: ['run_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_runs';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      dishes: {
        Row: {
          active: boolean;
          created_at: string;
          id: string;
          kitchen_id: string;
          name: string;
          serves: Database['public']['Enums']['diet_type'][];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          created_at?: string;
          id?: string;
          kitchen_id: string;
          name: string;
          serves?: Database['public']['Enums']['diet_type'][];
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          id?: string;
          kitchen_id?: string;
          name?: string;
          serves?: Database['public']['Enums']['diet_type'][];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'dishes_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      dispatch_photos: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          photo_path: string;
          run_id: string | null;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          taken_at: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          photo_path: string;
          run_id?: string | null;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          taken_at: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          photo_path?: string;
          run_id?: string | null;
          service_date?: string;
          slot?: Database['public']['Enums']['meal_slot'];
          taken_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'dispatch_photos_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'dispatch_photos_run_id_kitchen_id_fkey';
            columns: ['run_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_runs';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      engine_errors: {
        Row: {
          attempts: number;
          first_seen_at: string;
          id: number;
          job: string;
          kitchen_id: string | null;
          last_seen_at: string;
          message: string;
          resolved_at: string | null;
          resolved_by: string | null;
          service_date: string | null;
          slot: Database['public']['Enums']['meal_slot'] | null;
          sqlstate: string | null;
        };
        ComputedFields: never;
        Insert: {
          attempts?: number;
          first_seen_at?: string;
          id?: never;
          job: string;
          kitchen_id?: string | null;
          last_seen_at?: string;
          message: string;
          resolved_at?: string | null;
          resolved_by?: string | null;
          service_date?: string | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          sqlstate?: string | null;
        };
        Update: {
          attempts?: number;
          first_seen_at?: string;
          id?: never;
          job?: string;
          kitchen_id?: string | null;
          last_seen_at?: string;
          message?: string;
          resolved_at?: string | null;
          resolved_by?: string | null;
          service_date?: string | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          sqlstate?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'engine_errors_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      engine_heartbeats: {
        Row: {
          created_at: string;
          job: string;
          last_duration_ms: number | null;
          last_ok_at: string | null;
          last_result: Json | null;
          ok_count: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          job: string;
          last_duration_ms?: number | null;
          last_ok_at?: string | null;
          last_result?: Json | null;
          ok_count?: number;
        };
        Update: {
          created_at?: string;
          job?: string;
          last_duration_ms?: number | null;
          last_ok_at?: string | null;
          last_result?: Json | null;
          ok_count?: number;
        };
        Relationships: [];
      };
      festival_specials: {
        Row: {
          addon_price_paise: number | null;
          calendar_id: string | null;
          created_at: string;
          created_by: string | null;
          description: string | null;
          id: string;
          kitchen_id: string;
          name: string;
          notified: number;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          addon_price_paise?: number | null;
          calendar_id?: string | null;
          created_at?: string;
          created_by?: string | null;
          description?: string | null;
          id?: string;
          kitchen_id: string;
          name: string;
          notified?: number;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
        };
        Update: {
          addon_price_paise?: number | null;
          calendar_id?: string | null;
          created_at?: string;
          created_by?: string | null;
          description?: string | null;
          id?: string;
          kitchen_id?: string;
          name?: string;
          notified?: number;
          service_date?: string;
          slot?: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'festival_specials_calendar_id_fkey';
            columns: ['calendar_id'];
            isOneToOne: false;
            referencedRelation: 'food_calendar';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'festival_specials_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      food_calendar: {
        Row: {
          created_at: string;
          ends_on: string;
          id: string;
          kind: string;
          name: string;
          notes: string | null;
          starts_on: string;
          updated_at: string;
          updated_by: string | null;
          veg_only: boolean;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          ends_on: string;
          id?: string;
          kind: string;
          name: string;
          notes?: string | null;
          starts_on: string;
          updated_at?: string;
          updated_by?: string | null;
          veg_only?: boolean;
        };
        Update: {
          created_at?: string;
          ends_on?: string;
          id?: string;
          kind?: string;
          name?: string;
          notes?: string | null;
          starts_on?: string;
          updated_at?: string;
          updated_by?: string | null;
          veg_only?: boolean;
        };
        Relationships: [];
      };
      import_batches: {
        Row: {
          created_at: string;
          created_by: string | null;
          error_rows: number;
          file_name: string | null;
          id: string;
          imported_rows: number;
          kitchen_id: string;
          total_rows: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          error_rows?: number;
          file_name?: string | null;
          id?: string;
          imported_rows?: number;
          kitchen_id: string;
          total_rows?: number;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          error_rows?: number;
          file_name?: string | null;
          id?: string;
          imported_rows?: number;
          kitchen_id?: string;
          total_rows?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'import_batches_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      import_rows: {
        Row: {
          batch_id: string;
          customer_id: string | null;
          errors: string[];
          id: number;
          kitchen_id: string;
          raw: NonNullable<Json>;
          row_number: number;
          status: string;
          warnings: string[];
        };
        ComputedFields: never;
        Insert: {
          batch_id: string;
          customer_id?: string | null;
          errors?: string[];
          id?: never;
          kitchen_id: string;
          raw: NonNullable<Json>;
          row_number: number;
          status: string;
          warnings?: string[];
        };
        Update: {
          batch_id?: string;
          customer_id?: string | null;
          errors?: string[];
          id?: never;
          kitchen_id?: string;
          raw?: NonNullable<Json>;
          row_number?: number;
          status?: string;
          warnings?: string[];
        };
        Relationships: [
          {
            foreignKeyName: 'import_rows_batch_id_fkey';
            columns: ['batch_id'];
            isOneToOne: false;
            referencedRelation: 'import_batches';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'import_rows_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      items: {
        Row: {
          active: boolean;
          category: Database['public']['Enums']['item_category'];
          created_at: string;
          id: string;
          kitchen_id: string;
          last_price_paise: number | null;
          min_qty: number;
          name: string;
          unit: Database['public']['Enums']['stock_unit'];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          category?: Database['public']['Enums']['item_category'];
          created_at?: string;
          id?: string;
          kitchen_id: string;
          last_price_paise?: number | null;
          min_qty?: number;
          name: string;
          unit: Database['public']['Enums']['stock_unit'];
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          category?: Database['public']['Enums']['item_category'];
          created_at?: string;
          id?: string;
          kitchen_id?: string;
          last_price_paise?: number | null;
          min_qty?: number;
          name?: string;
          unit?: Database['public']['Enums']['stock_unit'];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'items_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      kitchen_close_requests: {
        Row: {
          created_at: string;
          id: string;
          kitchen_id: string;
          reason: string | null;
          requested_by: string;
          resolution_note: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          kitchen_id: string;
          reason?: string | null;
          requested_by: string;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          kitchen_id?: string;
          reason?: string | null;
          requested_by?: string;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'kitchen_close_requests_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      kitchen_closures: {
        Row: {
          closed_on: string;
          created_at: string;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          reason: string | null;
          slot: Database['public']['Enums']['meal_slot'] | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          closed_on: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          reason?: string | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          updated_at?: string;
        };
        Update: {
          closed_on?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          reason?: string | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'kitchen_closures_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      kitchen_payout_accounts: {
        Row: {
          commission_bps: number;
          created_at: string;
          kitchen_id: string;
          kyc_status: string;
          razorpay_linked_account_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          commission_bps?: number;
          created_at?: string;
          kitchen_id: string;
          kyc_status?: string;
          razorpay_linked_account_id?: string | null;
          updated_at?: string;
        };
        Update: {
          commission_bps?: number;
          created_at?: string;
          kitchen_id?: string;
          kyc_status?: string;
          razorpay_linked_account_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'kitchen_payout_accounts_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: true;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      kitchen_reviews: {
        Row: {
          comment: string | null;
          created_at: string;
          customer_id: string;
          hidden: boolean;
          id: string;
          kitchen_id: string;
          rating: number;
          updated_at: string;
          verified: boolean;
        };
        ComputedFields: never;
        Insert: {
          comment?: string | null;
          created_at?: string;
          customer_id: string;
          hidden?: boolean;
          id?: string;
          kitchen_id: string;
          rating: number;
          updated_at?: string;
          verified?: boolean;
        };
        Update: {
          comment?: string | null;
          created_at?: string;
          customer_id?: string;
          hidden?: boolean;
          id?: string;
          kitchen_id?: string;
          rating?: number;
          updated_at?: string;
          verified?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'kitchen_reviews_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'kitchen_reviews_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'kitchen_reviews_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      kitchen_settings: {
        Row: {
          auto_credit_first_complaint: boolean;
          broadcast_cap_monthly: number;
          credit_limit_meals: number;
          default_billing_mode: Database['public']['Enums']['billing_mode'];
          dues_overdue_days: number;
          gas_paise_per_meal: number;
          grace_days: number;
          kartika_veg_mode: boolean;
          kitchen_id: string;
          late_alert_minutes: number;
          low_balance_meals: number;
          notice_days: number;
          packaging_paise_per_meal: number;
          phone_pause_close_time: string;
          price_jump_pct: number;
          referral_reward_meals: number;
          updated_at: string;
          variance_reason_pct: number;
          veg_days: number[];
          veg_days_enabled: boolean;
          weather_alerts: boolean;
          weather_customer_notice: boolean;
        };
        ComputedFields: never;
        Insert: {
          auto_credit_first_complaint?: boolean;
          broadcast_cap_monthly?: number;
          credit_limit_meals?: number;
          default_billing_mode?: Database['public']['Enums']['billing_mode'];
          dues_overdue_days?: number;
          gas_paise_per_meal?: number;
          grace_days?: number;
          kartika_veg_mode?: boolean;
          kitchen_id: string;
          late_alert_minutes?: number;
          low_balance_meals?: number;
          notice_days?: number;
          packaging_paise_per_meal?: number;
          phone_pause_close_time?: string;
          price_jump_pct?: number;
          referral_reward_meals?: number;
          updated_at?: string;
          variance_reason_pct?: number;
          veg_days?: number[];
          veg_days_enabled?: boolean;
          weather_alerts?: boolean;
          weather_customer_notice?: boolean;
        };
        Update: {
          auto_credit_first_complaint?: boolean;
          broadcast_cap_monthly?: number;
          credit_limit_meals?: number;
          default_billing_mode?: Database['public']['Enums']['billing_mode'];
          dues_overdue_days?: number;
          gas_paise_per_meal?: number;
          grace_days?: number;
          kartika_veg_mode?: boolean;
          kitchen_id?: string;
          late_alert_minutes?: number;
          low_balance_meals?: number;
          notice_days?: number;
          packaging_paise_per_meal?: number;
          phone_pause_close_time?: string;
          price_jump_pct?: number;
          referral_reward_meals?: number;
          updated_at?: string;
          variance_reason_pct?: number;
          veg_days?: number[];
          veg_days_enabled?: boolean;
          weather_alerts?: boolean;
          weather_customer_notice?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'kitchen_settings_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: true;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      kitchen_switch_requests: {
        Row: {
          created_at: string;
          customer_id: string;
          decided_at: string | null;
          decided_by: string | null;
          decision_note: string | null;
          effective_date: string | null;
          from_kitchen_id: string;
          id: string;
          new_customer_id: string | null;
          price_per_meal_paise: number;
          reason: string | null;
          status: string;
          to_kitchen_id: string;
          to_plan_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          customer_id: string;
          decided_at?: string | null;
          decided_by?: string | null;
          decision_note?: string | null;
          effective_date?: string | null;
          from_kitchen_id: string;
          id?: string;
          new_customer_id?: string | null;
          price_per_meal_paise: number;
          reason?: string | null;
          status?: string;
          to_kitchen_id: string;
          to_plan_id: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          customer_id?: string;
          decided_at?: string | null;
          decided_by?: string | null;
          decision_note?: string | null;
          effective_date?: string | null;
          from_kitchen_id?: string;
          id?: string;
          new_customer_id?: string | null;
          price_per_meal_paise?: number;
          reason?: string | null;
          status?: string;
          to_kitchen_id?: string;
          to_plan_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'kitchen_switch_requests_customer_id_from_kitchen_id_fkey';
            columns: ['customer_id', 'from_kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'kitchen_switch_requests_customer_id_from_kitchen_id_fkey';
            columns: ['customer_id', 'from_kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'kitchen_switch_requests_new_customer_id_fkey';
            columns: ['new_customer_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'kitchen_switch_requests_new_customer_id_fkey';
            columns: ['new_customer_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'kitchen_switch_requests_to_kitchen_id_fkey';
            columns: ['to_kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'kitchen_switch_requests_to_plan_id_to_kitchen_id_fkey';
            columns: ['to_plan_id', 'to_kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'plans';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      kitchens: {
        Row: {
          accepts_own_link_leads: boolean;
          accepts_platform_leads: boolean;
          address: string | null;
          area: string | null;
          capacity_dinner: number;
          capacity_lunch: number;
          city: string;
          created_at: string;
          cuisine_tags: string[];
          cutoff_dinner: string;
          cutoff_dinner_prev_day: boolean;
          cutoff_lunch: string;
          cutoff_lunch_prev_day: boolean;
          description: string | null;
          fssai_no: string | null;
          geo_point: unknown;
          google_review_url: string | null;
          id: string;
          lat: number | null;
          lng: number | null;
          name: string;
          owner_id: string;
          photo_paths: string[];
          service_radius_km: number;
          slug: string;
          status: Database['public']['Enums']['kitchen_status'];
          trial_meals: number;
          updated_at: string;
          verification_note: string | null;
          verified_at: string | null;
          verified_by: string | null;
          weekly_off: number[];
          weekly_off_dinner: number[];
          weekly_off_lunch: number[];
        };
        ComputedFields: never;
        Insert: {
          accepts_own_link_leads?: boolean;
          accepts_platform_leads?: boolean;
          address?: string | null;
          area?: string | null;
          capacity_dinner?: number;
          capacity_lunch?: number;
          city?: string;
          created_at?: string;
          cuisine_tags?: string[];
          cutoff_dinner?: string;
          cutoff_dinner_prev_day?: boolean;
          cutoff_lunch?: string;
          cutoff_lunch_prev_day?: boolean;
          description?: string | null;
          fssai_no?: string | null;
          geo_point?: never;
          google_review_url?: string | null;
          id?: string;
          lat?: number | null;
          lng?: number | null;
          name: string;
          owner_id: string;
          photo_paths?: string[];
          service_radius_km?: number;
          slug: string;
          status?: Database['public']['Enums']['kitchen_status'];
          trial_meals?: number;
          updated_at?: string;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
          weekly_off?: number[];
          weekly_off_dinner?: number[];
          weekly_off_lunch?: number[];
        };
        Update: {
          accepts_own_link_leads?: boolean;
          accepts_platform_leads?: boolean;
          address?: string | null;
          area?: string | null;
          capacity_dinner?: number;
          capacity_lunch?: number;
          city?: string;
          created_at?: string;
          cuisine_tags?: string[];
          cutoff_dinner?: string;
          cutoff_dinner_prev_day?: boolean;
          cutoff_lunch?: string;
          cutoff_lunch_prev_day?: boolean;
          description?: string | null;
          fssai_no?: string | null;
          geo_point?: never;
          google_review_url?: string | null;
          id?: string;
          lat?: number | null;
          lng?: number | null;
          name?: string;
          owner_id?: string;
          photo_paths?: string[];
          service_radius_km?: number;
          slug?: string;
          status?: Database['public']['Enums']['kitchen_status'];
          trial_meals?: number;
          updated_at?: string;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
          weekly_off?: number[];
          weekly_off_dinner?: number[];
          weekly_off_lunch?: number[];
        };
        Relationships: [];
      };
      lead_confirmations: {
        Row: {
          created_at: string;
          expires_at: string;
          kitchen_id: string;
          lead_id: string;
          token_hash: string;
          used_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          expires_at: string;
          kitchen_id: string;
          lead_id: string;
          token_hash: string;
          used_at?: string | null;
        };
        Update: {
          created_at?: string;
          expires_at?: string;
          kitchen_id?: string;
          lead_id?: string;
          token_hash?: string;
          used_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'lead_confirmations_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'lead_confirmations_lead_id_fkey';
            columns: ['lead_id'];
            isOneToOne: true;
            referencedRelation: 'leads';
            referencedColumns: ['id'];
          },
        ];
      };
      lead_events: {
        Row: {
          actor_id: string | null;
          created_at: string;
          detail: NonNullable<Json>;
          event: string;
          id: number;
          lead_id: string;
        };
        ComputedFields: never;
        Insert: {
          actor_id?: string | null;
          created_at?: string;
          detail?: NonNullable<Json>;
          event: string;
          id?: never;
          lead_id: string;
        };
        Update: {
          actor_id?: string | null;
          created_at?: string;
          detail?: NonNullable<Json>;
          event?: string;
          id?: never;
          lead_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'lead_events_lead_id_fkey';
            columns: ['lead_id'];
            isOneToOne: false;
            referencedRelation: 'leads';
            referencedColumns: ['id'];
          },
        ];
      };
      lead_matches: {
        Row: {
          created_at: string;
          distance_km: number;
          kitchen_id: string;
          lead_id: string;
          plan_id: string;
          price_per_meal_paise: number;
          rank: number;
          rating: number | null;
          reviews: number;
          score: number;
          spare: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          distance_km: number;
          kitchen_id: string;
          lead_id: string;
          plan_id: string;
          price_per_meal_paise: number;
          rank: number;
          rating?: number | null;
          reviews?: number;
          score: number;
          spare: number;
        };
        Update: {
          created_at?: string;
          distance_km?: number;
          kitchen_id?: string;
          lead_id?: string;
          plan_id?: string;
          price_per_meal_paise?: number;
          rank?: number;
          rating?: number | null;
          reviews?: number;
          score?: number;
          spare?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'lead_matches_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'lead_matches_lead_id_fkey';
            columns: ['lead_id'];
            isOneToOne: false;
            referencedRelation: 'leads';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'lead_matches_plan_id_fkey';
            columns: ['plan_id'];
            isOneToOne: false;
            referencedRelation: 'plans';
            referencedColumns: ['id'];
          },
        ];
      };
      leads: {
        Row: {
          address_text: string | null;
          area: string | null;
          area_id: string | null;
          bot_step: string | null;
          budget_per_meal_paise: number | null;
          campaign: string | null;
          chosen_kitchen_id: string | null;
          consent_at: string | null;
          converted_at: string | null;
          created_at: string;
          customer_id: string | null;
          diet: Database['public']['Enums']['diet_type'] | null;
          external_id: string | null;
          followed_up_at: string | null;
          gclid: string | null;
          geo_point: unknown;
          id: string;
          language: Database['public']['Enums']['language_code'];
          lat: number | null;
          lng: number | null;
          lost_reason: string | null;
          matched_at: string | null;
          name: string | null;
          notes: string | null;
          own_kitchen_id: string | null;
          phone_enc: string | null;
          phone_hash: string | null;
          phone_last4: string | null;
          qualified_at: string | null;
          referral_code: string | null;
          reminded_at: string | null;
          renewed_at: string | null;
          slots: Database['public']['Enums']['meal_slot'][] | null;
          source: Database['public']['Enums']['lead_source'];
          start_date: string | null;
          status: Database['public']['Enums']['lead_status'];
          token_expires_at: string | null;
          token_hash: string | null;
          trial_at: string | null;
          updated_at: string;
          whatsapp_opt_in: boolean;
        };
        ComputedFields: never;
        Insert: {
          address_text?: string | null;
          area?: string | null;
          area_id?: string | null;
          bot_step?: string | null;
          budget_per_meal_paise?: number | null;
          campaign?: string | null;
          chosen_kitchen_id?: string | null;
          consent_at?: string | null;
          converted_at?: string | null;
          created_at?: string;
          customer_id?: string | null;
          diet?: Database['public']['Enums']['diet_type'] | null;
          external_id?: string | null;
          followed_up_at?: string | null;
          gclid?: string | null;
          geo_point?: never;
          id?: string;
          language?: Database['public']['Enums']['language_code'];
          lat?: number | null;
          lng?: number | null;
          lost_reason?: string | null;
          matched_at?: string | null;
          name?: string | null;
          notes?: string | null;
          own_kitchen_id?: string | null;
          phone_enc?: string | null;
          phone_hash?: string | null;
          phone_last4?: string | null;
          qualified_at?: string | null;
          referral_code?: string | null;
          reminded_at?: string | null;
          renewed_at?: string | null;
          slots?: Database['public']['Enums']['meal_slot'][] | null;
          source: Database['public']['Enums']['lead_source'];
          start_date?: string | null;
          status?: Database['public']['Enums']['lead_status'];
          token_expires_at?: string | null;
          token_hash?: string | null;
          trial_at?: string | null;
          updated_at?: string;
          whatsapp_opt_in?: boolean;
        };
        Update: {
          address_text?: string | null;
          area?: string | null;
          area_id?: string | null;
          bot_step?: string | null;
          budget_per_meal_paise?: number | null;
          campaign?: string | null;
          chosen_kitchen_id?: string | null;
          consent_at?: string | null;
          converted_at?: string | null;
          created_at?: string;
          customer_id?: string | null;
          diet?: Database['public']['Enums']['diet_type'] | null;
          external_id?: string | null;
          followed_up_at?: string | null;
          gclid?: string | null;
          geo_point?: never;
          id?: string;
          language?: Database['public']['Enums']['language_code'];
          lat?: number | null;
          lng?: number | null;
          lost_reason?: string | null;
          matched_at?: string | null;
          name?: string | null;
          notes?: string | null;
          own_kitchen_id?: string | null;
          phone_enc?: string | null;
          phone_hash?: string | null;
          phone_last4?: string | null;
          qualified_at?: string | null;
          referral_code?: string | null;
          reminded_at?: string | null;
          renewed_at?: string | null;
          slots?: Database['public']['Enums']['meal_slot'][] | null;
          source?: Database['public']['Enums']['lead_source'];
          start_date?: string | null;
          status?: Database['public']['Enums']['lead_status'];
          token_expires_at?: string | null;
          token_hash?: string | null;
          trial_at?: string | null;
          updated_at?: string;
          whatsapp_opt_in?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'leads_area_id_fkey';
            columns: ['area_id'];
            isOneToOne: false;
            referencedRelation: 'areas';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'leads_chosen_kitchen_id_fkey';
            columns: ['chosen_kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'leads_customer_id_fkey';
            columns: ['customer_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'leads_customer_id_fkey';
            columns: ['customer_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'leads_own_kitchen_id_fkey';
            columns: ['own_kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      meal_orders: {
        Row: {
          address_id: string | null;
          change_id: string | null;
          charge_waived: boolean;
          charged: boolean;
          created_at: string;
          customer_id: string;
          diet: Database['public']['Enums']['diet_type'];
          id: string;
          kitchen_id: string;
          locked_at: string | null;
          plan_id: string;
          price_per_meal_paise: number | null;
          qty: number;
          run_id: string | null;
          service_date: string;
          skip_reason: string | null;
          slot: Database['public']['Enums']['meal_slot'];
          status: Database['public']['Enums']['order_status'];
          stop_id: string | null;
          stop_seq: number | null;
          subscription_id: string;
          updated_at: string;
          veg_override: boolean;
        };
        ComputedFields: never;
        Insert: {
          address_id?: string | null;
          change_id?: string | null;
          charge_waived?: boolean;
          charged?: boolean;
          created_at?: string;
          customer_id: string;
          diet: Database['public']['Enums']['diet_type'];
          id?: string;
          kitchen_id: string;
          locked_at?: string | null;
          plan_id: string;
          price_per_meal_paise?: number | null;
          qty: number;
          run_id?: string | null;
          service_date: string;
          skip_reason?: string | null;
          slot: Database['public']['Enums']['meal_slot'];
          status?: Database['public']['Enums']['order_status'];
          stop_id?: string | null;
          stop_seq?: number | null;
          subscription_id: string;
          updated_at?: string;
          veg_override?: boolean;
        };
        Update: {
          address_id?: string | null;
          change_id?: string | null;
          charge_waived?: boolean;
          charged?: boolean;
          created_at?: string;
          customer_id?: string;
          diet?: Database['public']['Enums']['diet_type'];
          id?: string;
          kitchen_id?: string;
          locked_at?: string | null;
          plan_id?: string;
          price_per_meal_paise?: number | null;
          qty?: number;
          run_id?: string | null;
          service_date?: string;
          skip_reason?: string | null;
          slot?: Database['public']['Enums']['meal_slot'];
          status?: Database['public']['Enums']['order_status'];
          stop_id?: string | null;
          stop_seq?: number | null;
          subscription_id?: string;
          updated_at?: string;
          veg_override?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'meal_orders_address_id_kitchen_id_fkey';
            columns: ['address_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'addresses';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'meal_orders_change_id_fkey';
            columns: ['change_id'];
            isOneToOne: false;
            referencedRelation: 'schedule_changes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'meal_orders_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'meal_orders_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'meal_orders_plan_id_kitchen_id_fkey';
            columns: ['plan_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'plans';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'meal_orders_run_fk';
            columns: ['run_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_runs';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'meal_orders_stop_fk';
            columns: ['stop_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_stops';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'meal_orders_subscription_id_kitchen_id_fkey';
            columns: ['subscription_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'subscriptions';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      member_devices: {
        Row: {
          active: boolean;
          app_version: string | null;
          created_at: string;
          device_name: string | null;
          id: string;
          last_seen_at: string;
          platform: string;
          token: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          app_version?: string | null;
          created_at?: string;
          device_name?: string | null;
          id?: string;
          last_seen_at?: string;
          platform: string;
          token: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          active?: boolean;
          app_version?: string | null;
          created_at?: string;
          device_name?: string | null;
          id?: string;
          last_seen_at?: string;
          platform?: string;
          token?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      member_invites: {
        Row: {
          accepted_at: string | null;
          accepted_user_id: string | null;
          created_at: string;
          display_name: string | null;
          id: string;
          invited_by: string | null;
          kitchen_id: string;
          phone_e164: string;
          revoked_at: string | null;
          role: Database['public']['Enums']['member_role'];
        };
        ComputedFields: never;
        Insert: {
          accepted_at?: string | null;
          accepted_user_id?: string | null;
          created_at?: string;
          display_name?: string | null;
          id?: string;
          invited_by?: string | null;
          kitchen_id: string;
          phone_e164: string;
          revoked_at?: string | null;
          role: Database['public']['Enums']['member_role'];
        };
        Update: {
          accepted_at?: string | null;
          accepted_user_id?: string | null;
          created_at?: string;
          display_name?: string | null;
          id?: string;
          invited_by?: string | null;
          kitchen_id?: string;
          phone_e164?: string;
          revoked_at?: string | null;
          role?: Database['public']['Enums']['member_role'];
        };
        Relationships: [
          {
            foreignKeyName: 'member_invites_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      members: {
        Row: {
          created_at: string;
          display_name: string | null;
          id: string;
          kitchen_id: string;
          role: Database['public']['Enums']['member_role'];
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          display_name?: string | null;
          id?: string;
          kitchen_id: string;
          role: Database['public']['Enums']['member_role'];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          display_name?: string | null;
          id?: string;
          kitchen_id?: string;
          role?: Database['public']['Enums']['member_role'];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'members_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      menus: {
        Row: {
          created_at: string;
          dishes: string[];
          id: string;
          kitchen_id: string;
          notes: string | null;
          published: boolean;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at: string;
          updated_by: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          dishes?: string[];
          id?: string;
          kitchen_id: string;
          notes?: string | null;
          published?: boolean;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          created_at?: string;
          dishes?: string[];
          id?: string;
          kitchen_id?: string;
          notes?: string | null;
          published?: boolean;
          service_date?: string;
          slot?: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'menus_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      messages: {
        Row: {
          body: string | null;
          bot_intent: string | null;
          conversation_id: string;
          created_at: string;
          direction: string;
          handled_by: string;
          id: string;
          kitchen_id: string | null;
          payload: NonNullable<Json>;
          sent_by: string | null;
          status: string;
          wa_message_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          body?: string | null;
          bot_intent?: string | null;
          conversation_id: string;
          created_at?: string;
          direction: string;
          handled_by: string;
          id?: string;
          kitchen_id?: string | null;
          payload?: NonNullable<Json>;
          sent_by?: string | null;
          status?: string;
          wa_message_id?: string | null;
        };
        Update: {
          body?: string | null;
          bot_intent?: string | null;
          conversation_id?: string;
          created_at?: string;
          direction?: string;
          handled_by?: string;
          id?: string;
          kitchen_id?: string | null;
          payload?: NonNullable<Json>;
          sent_by?: string | null;
          status?: string;
          wa_message_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'messages_conversation_id_fkey';
            columns: ['conversation_id'];
            isOneToOne: false;
            referencedRelation: 'conversations';
            referencedColumns: ['id'];
          },
        ];
      };
      notifications_outbox: {
        Row: {
          attempts: number;
          channel: string;
          claimed_at: string | null;
          created_at: string;
          dedupe_key: string | null;
          expires_at: string | null;
          id: string;
          kitchen_id: string | null;
          last_error: string | null;
          payload: NonNullable<Json>;
          provider_message_id: string | null;
          recipient_id: string;
          recipient_type: string;
          send_after: string;
          sent_at: string | null;
          status: string;
          template: string;
        };
        ComputedFields: never;
        Insert: {
          attempts?: number;
          channel: string;
          claimed_at?: string | null;
          created_at?: string;
          dedupe_key?: string | null;
          expires_at?: string | null;
          id?: string;
          kitchen_id?: string | null;
          last_error?: string | null;
          payload?: NonNullable<Json>;
          provider_message_id?: string | null;
          recipient_id: string;
          recipient_type: string;
          send_after?: string;
          sent_at?: string | null;
          status?: string;
          template: string;
        };
        Update: {
          attempts?: number;
          channel?: string;
          claimed_at?: string | null;
          created_at?: string;
          dedupe_key?: string | null;
          expires_at?: string | null;
          id?: string;
          kitchen_id?: string | null;
          last_error?: string | null;
          payload?: NonNullable<Json>;
          provider_message_id?: string | null;
          recipient_id?: string;
          recipient_type?: string;
          send_after?: string;
          sent_at?: string | null;
          status?: string;
          template?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'notifications_outbox_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      offices: {
        Row: {
          active: boolean;
          address_id: string | null;
          area: string | null;
          billing_customer_id: string;
          contact_name: string | null;
          contact_phone_enc: string | null;
          contact_phone_last4: string | null;
          created_at: string;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          landmark: string | null;
          lat: number | null;
          line1: string | null;
          lng: number | null;
          name: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          address_id?: string | null;
          area?: string | null;
          billing_customer_id: string;
          contact_name?: string | null;
          contact_phone_enc?: string | null;
          contact_phone_last4?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          landmark?: string | null;
          lat?: number | null;
          line1?: string | null;
          lng?: number | null;
          name: string;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          address_id?: string | null;
          area?: string | null;
          billing_customer_id?: string;
          contact_name?: string | null;
          contact_phone_enc?: string | null;
          contact_phone_last4?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          landmark?: string | null;
          lat?: number | null;
          line1?: string | null;
          lng?: number | null;
          name?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'offices_address_id_kitchen_id_fkey';
            columns: ['address_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'addresses';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'offices_billing_customer_id_kitchen_id_fkey';
            columns: ['billing_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'offices_billing_customer_id_kitchen_id_fkey';
            columns: ['billing_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'offices_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      payments: {
        Row: {
          amount_paise: number;
          client_op: string | null;
          collected_by: string | null;
          commission_bps: number;
          commission_paise: number;
          confirmed_at: string | null;
          confirmed_by: string | null;
          created_at: string;
          created_by: string | null;
          customer_id: string;
          description: string | null;
          expires_at: string | null;
          id: string;
          kitchen_id: string;
          meal_order_id: string | null;
          meals: number;
          method: Database['public']['Enums']['payment_method'];
          note: string | null;
          paid_at: string | null;
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          razorpay_payment_link_id: string | null;
          razorpay_transfer_id: string | null;
          receipt_photo_path: string | null;
          settled_to_account: string | null;
          short_url: string | null;
          status: Database['public']['Enums']['payment_status'];
          transfer_account: string | null;
          transfer_error: string | null;
          transfer_paise: number | null;
          transfer_status: string | null;
          transfer_updated_at: string | null;
          updated_at: string;
          void_reason: string | null;
          voided_at: string | null;
          voided_by: string | null;
        };
        ComputedFields: never;
        Insert: {
          amount_paise: number;
          client_op?: string | null;
          collected_by?: string | null;
          commission_bps?: number;
          commission_paise?: number;
          confirmed_at?: string | null;
          confirmed_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          customer_id: string;
          description?: string | null;
          expires_at?: string | null;
          id?: string;
          kitchen_id: string;
          meal_order_id?: string | null;
          meals: number;
          method: Database['public']['Enums']['payment_method'];
          note?: string | null;
          paid_at?: string | null;
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          razorpay_payment_link_id?: string | null;
          razorpay_transfer_id?: string | null;
          receipt_photo_path?: string | null;
          settled_to_account?: string | null;
          short_url?: string | null;
          status: Database['public']['Enums']['payment_status'];
          transfer_account?: string | null;
          transfer_error?: string | null;
          transfer_paise?: number | null;
          transfer_status?: string | null;
          transfer_updated_at?: string | null;
          updated_at?: string;
          void_reason?: string | null;
          voided_at?: string | null;
          voided_by?: string | null;
        };
        Update: {
          amount_paise?: number;
          client_op?: string | null;
          collected_by?: string | null;
          commission_bps?: number;
          commission_paise?: number;
          confirmed_at?: string | null;
          confirmed_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          customer_id?: string;
          description?: string | null;
          expires_at?: string | null;
          id?: string;
          kitchen_id?: string;
          meal_order_id?: string | null;
          meals?: number;
          method?: Database['public']['Enums']['payment_method'];
          note?: string | null;
          paid_at?: string | null;
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          razorpay_payment_link_id?: string | null;
          razorpay_transfer_id?: string | null;
          receipt_photo_path?: string | null;
          settled_to_account?: string | null;
          short_url?: string | null;
          status?: Database['public']['Enums']['payment_status'];
          transfer_account?: string | null;
          transfer_error?: string | null;
          transfer_paise?: number | null;
          transfer_status?: string | null;
          transfer_updated_at?: string | null;
          updated_at?: string;
          void_reason?: string | null;
          voided_at?: string | null;
          voided_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'payments_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'payments_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'payments_meal_order_id_kitchen_id_fkey';
            columns: ['meal_order_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'meal_orders';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      plan_prices: {
        Row: {
          cancelled_at: string | null;
          cancelled_by: string | null;
          created_at: string;
          created_by: string | null;
          effective_from: string;
          id: string;
          kitchen_id: string;
          plan_id: string;
          price_per_meal_paise: number;
          seq: number;
        };
        ComputedFields: never;
        Insert: {
          cancelled_at?: string | null;
          cancelled_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          effective_from: string;
          id?: string;
          kitchen_id: string;
          plan_id: string;
          price_per_meal_paise: number;
          seq?: never;
        };
        Update: {
          cancelled_at?: string | null;
          cancelled_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          effective_from?: string;
          id?: string;
          kitchen_id?: string;
          plan_id?: string;
          price_per_meal_paise?: number;
          seq?: never;
        };
        Relationships: [
          {
            foreignKeyName: 'plan_prices_plan_id_kitchen_id_fkey';
            columns: ['plan_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'plans';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      plans: {
        Row: {
          active: boolean;
          created_at: string;
          days_of_week: number[];
          days_per_week: number | null;
          description: string | null;
          diet: Database['public']['Enums']['diet_type'];
          id: string;
          kitchen_id: string;
          name: string;
          price_per_meal_paise: number;
          slots: Database['public']['Enums']['meal_slot'][];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          created_at?: string;
          days_of_week?: number[];
          days_per_week?: never;
          description?: string | null;
          diet?: Database['public']['Enums']['diet_type'];
          id?: string;
          kitchen_id: string;
          name: string;
          price_per_meal_paise: number;
          slots: Database['public']['Enums']['meal_slot'][];
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          days_of_week?: number[];
          days_per_week?: never;
          description?: string | null;
          diet?: Database['public']['Enums']['diet_type'];
          id?: string;
          kitchen_id?: string;
          name?: string;
          price_per_meal_paise?: number;
          slots?: Database['public']['Enums']['meal_slot'][];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'plans_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      platform_admins: {
        Row: {
          created_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      platform_commission_reversals: {
        Row: {
          commission_id: string;
          created_at: string;
          id: string;
          kitchen_id: string;
          refund_id: string;
          refund_paise: number;
          reversed_paise: number;
        };
        ComputedFields: never;
        Insert: {
          commission_id: string;
          created_at?: string;
          id?: string;
          kitchen_id: string;
          refund_id: string;
          refund_paise: number;
          reversed_paise: number;
        };
        Update: {
          commission_id?: string;
          created_at?: string;
          id?: string;
          kitchen_id?: string;
          refund_id?: string;
          refund_paise?: number;
          reversed_paise?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'platform_commission_reversals_commission_id_fkey';
            columns: ['commission_id'];
            isOneToOne: false;
            referencedRelation: 'platform_commissions';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'platform_commission_reversals_refund_id_kitchen_id_fkey';
            columns: ['refund_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'refunds';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      platform_commissions: {
        Row: {
          amount_paise: number;
          commission_bps: number;
          commission_paise: number;
          created_at: string;
          customer_id: string;
          id: string;
          kitchen_id: string;
          payment_id: string;
          razorpay_payment_id: string | null;
          transfer_paise: number;
        };
        ComputedFields: never;
        Insert: {
          amount_paise: number;
          commission_bps: number;
          commission_paise: number;
          created_at?: string;
          customer_id: string;
          id?: string;
          kitchen_id: string;
          payment_id: string;
          razorpay_payment_id?: string | null;
          transfer_paise: number;
        };
        Update: {
          amount_paise?: number;
          commission_bps?: number;
          commission_paise?: number;
          created_at?: string;
          customer_id?: string;
          id?: string;
          kitchen_id?: string;
          payment_id?: string;
          razorpay_payment_id?: string | null;
          transfer_paise?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'platform_commissions_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'platform_commissions_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'platform_commissions_payment_id_kitchen_id_fkey';
            columns: ['payment_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'payments';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      platform_settings: {
        Row: {
          enabled: boolean;
          key: string;
          updated_at: string;
          updated_by: string | null;
          value: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          enabled?: boolean;
          key: string;
          updated_at?: string;
          updated_by?: string | null;
          value?: NonNullable<Json>;
        };
        Update: {
          enabled?: boolean;
          key?: string;
          updated_at?: string;
          updated_by?: string | null;
          value?: NonNullable<Json>;
        };
        Relationships: [];
      };
      purchase_lines: {
        Row: {
          amount_paise: number;
          id: string;
          item_id: string;
          kitchen_id: string;
          price_jump_pct: number | null;
          purchase_id: string;
          qty: number;
          unit_price_paise: number;
        };
        ComputedFields: never;
        Insert: {
          amount_paise: number;
          id?: string;
          item_id: string;
          kitchen_id: string;
          price_jump_pct?: number | null;
          purchase_id: string;
          qty: number;
          unit_price_paise: number;
        };
        Update: {
          amount_paise?: number;
          id?: string;
          item_id?: string;
          kitchen_id?: string;
          price_jump_pct?: number | null;
          purchase_id?: string;
          qty?: number;
          unit_price_paise?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'purchase_lines_item_id_kitchen_id_fkey';
            columns: ['item_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'items';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'purchase_lines_purchase_id_kitchen_id_fkey';
            columns: ['purchase_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'purchases';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      purchases: {
        Row: {
          bill_date: string;
          bill_no: string | null;
          bill_photo_path: string | null;
          client_op: string | null;
          created_at: string;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          notes: string | null;
          supplier_id: string | null;
          total_paise: number;
        };
        ComputedFields: never;
        Insert: {
          bill_date: string;
          bill_no?: string | null;
          bill_photo_path?: string | null;
          client_op?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          notes?: string | null;
          supplier_id?: string | null;
          total_paise: number;
        };
        Update: {
          bill_date?: string;
          bill_no?: string | null;
          bill_photo_path?: string | null;
          client_op?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          notes?: string | null;
          supplier_id?: string | null;
          total_paise?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'purchases_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'purchases_supplier_id_kitchen_id_fkey';
            columns: ['supplier_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'suppliers';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      rate_limit_hits: {
        Row: {
          bucket: string;
          hits: number;
          subject_hash: string;
          window_start: string;
        };
        ComputedFields: never;
        Insert: {
          bucket: string;
          hits?: number;
          subject_hash: string;
          window_start: string;
        };
        Update: {
          bucket?: string;
          hits?: number;
          subject_hash?: string;
          window_start?: string;
        };
        Relationships: [];
      };
      recipe_lines: {
        Row: {
          dish_id: string;
          id: string;
          item_id: string;
          kitchen_id: string;
          qty_per_portion: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          dish_id: string;
          id?: string;
          item_id: string;
          kitchen_id: string;
          qty_per_portion: number;
          updated_at?: string;
        };
        Update: {
          dish_id?: string;
          id?: string;
          item_id?: string;
          kitchen_id?: string;
          qty_per_portion?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'recipe_lines_dish_id_kitchen_id_fkey';
            columns: ['dish_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'dishes';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'recipe_lines_item_id_kitchen_id_fkey';
            columns: ['item_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'items';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      referral_join_attempts: {
        Row: {
          created_at: string;
          id: number;
          kitchen_id: string;
          referrer_customer_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: never;
          kitchen_id: string;
          referrer_customer_id: string;
        };
        Update: {
          created_at?: string;
          id?: never;
          kitchen_id?: string;
          referrer_customer_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'referral_join_attempts_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'referral_join_attempts_referrer_customer_id_kitchen_id_fkey';
            columns: ['referrer_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'referral_join_attempts_referrer_customer_id_kitchen_id_fkey';
            columns: ['referrer_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      referrals: {
        Row: {
          code: string;
          created_at: string;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          referee_customer_id: string;
          referee_entry_id: string | null;
          referrer_customer_id: string;
          referrer_entry_id: string | null;
          reward_meals: number;
          rewarded_at: string | null;
          source: string;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          code: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          referee_customer_id: string;
          referee_entry_id?: string | null;
          referrer_customer_id: string;
          referrer_entry_id?: string | null;
          reward_meals?: number;
          rewarded_at?: string | null;
          source: string;
          status?: string;
        };
        Update: {
          code?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          referee_customer_id?: string;
          referee_entry_id?: string | null;
          referrer_customer_id?: string;
          referrer_entry_id?: string | null;
          reward_meals?: number;
          rewarded_at?: string | null;
          source?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'referrals_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'referrals_referee_customer_id_kitchen_id_fkey';
            columns: ['referee_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'referrals_referee_customer_id_kitchen_id_fkey';
            columns: ['referee_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'referrals_referee_entry_id_fkey';
            columns: ['referee_entry_id'];
            isOneToOne: false;
            referencedRelation: 'balance_entries';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'referrals_referrer_customer_id_kitchen_id_fkey';
            columns: ['referrer_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'referrals_referrer_customer_id_kitchen_id_fkey';
            columns: ['referrer_customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'referrals_referrer_entry_id_fkey';
            columns: ['referrer_entry_id'];
            isOneToOne: false;
            referencedRelation: 'balance_entries';
            referencedColumns: ['id'];
          },
        ];
      };
      refunds: {
        Row: {
          amount_paise: number;
          created_at: string;
          created_by: string | null;
          customer_id: string;
          gateway_attempt: number;
          gateway_claimed_at: string | null;
          gateway_claimed_by: string | null;
          gateway_error: string | null;
          id: string;
          kitchen_id: string;
          meals: number;
          method: Database['public']['Enums']['refund_method'] | null;
          note: string | null;
          payment_id: string | null;
          processed_at: string | null;
          processed_by: string | null;
          razorpay_refund_id: string | null;
          reason: string;
          status: Database['public']['Enums']['refund_status'];
          subscription_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          amount_paise: number;
          created_at?: string;
          created_by?: string | null;
          customer_id: string;
          gateway_attempt?: number;
          gateway_claimed_at?: string | null;
          gateway_claimed_by?: string | null;
          gateway_error?: string | null;
          id?: string;
          kitchen_id: string;
          meals: number;
          method?: Database['public']['Enums']['refund_method'] | null;
          note?: string | null;
          payment_id?: string | null;
          processed_at?: string | null;
          processed_by?: string | null;
          razorpay_refund_id?: string | null;
          reason: string;
          status?: Database['public']['Enums']['refund_status'];
          subscription_id?: string | null;
          updated_at?: string;
        };
        Update: {
          amount_paise?: number;
          created_at?: string;
          created_by?: string | null;
          customer_id?: string;
          gateway_attempt?: number;
          gateway_claimed_at?: string | null;
          gateway_claimed_by?: string | null;
          gateway_error?: string | null;
          id?: string;
          kitchen_id?: string;
          meals?: number;
          method?: Database['public']['Enums']['refund_method'] | null;
          note?: string | null;
          payment_id?: string | null;
          processed_at?: string | null;
          processed_by?: string | null;
          razorpay_refund_id?: string | null;
          reason?: string;
          status?: Database['public']['Enums']['refund_status'];
          subscription_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'refunds_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'refunds_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'refunds_payment_id_kitchen_id_fkey';
            columns: ['payment_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'payments';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'refunds_subscription_id_kitchen_id_fkey';
            columns: ['subscription_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'subscriptions';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      rider_sync_rejects: {
        Row: {
          acted_at: string;
          action: string;
          cash_paise: number;
          client_op: string;
          customer_id: string | null;
          error_code: string;
          had_photo: boolean;
          id: string;
          kitchen_id: string;
          refused_at: string;
          reported_at: string;
          reports: number;
          resolution_note: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          rider_id: string | null;
          run_id: string | null;
          stop_id: string | null;
          summary: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          acted_at: string;
          action: string;
          cash_paise?: number;
          client_op: string;
          customer_id?: string | null;
          error_code: string;
          had_photo?: boolean;
          id?: string;
          kitchen_id: string;
          refused_at: string;
          reported_at?: string;
          reports?: number;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          rider_id?: string | null;
          run_id?: string | null;
          stop_id?: string | null;
          summary?: NonNullable<Json>;
        };
        Update: {
          acted_at?: string;
          action?: string;
          cash_paise?: number;
          client_op?: string;
          customer_id?: string | null;
          error_code?: string;
          had_photo?: boolean;
          id?: string;
          kitchen_id?: string;
          refused_at?: string;
          reported_at?: string;
          reports?: number;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          rider_id?: string | null;
          run_id?: string | null;
          stop_id?: string | null;
          summary?: NonNullable<Json>;
        };
        Relationships: [
          {
            foreignKeyName: 'rider_sync_rejects_customer_fk';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'rider_sync_rejects_customer_fk';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'rider_sync_rejects_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'rider_sync_rejects_run_id_kitchen_id_fkey';
            columns: ['run_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_runs';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'rider_sync_rejects_stop_id_kitchen_id_fkey';
            columns: ['stop_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_stops';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      route_stops: {
        Row: {
          address_id: string;
          id: string;
          kitchen_id: string;
          pinned: boolean;
          route_id: string;
          seq: number;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          address_id: string;
          id?: string;
          kitchen_id: string;
          pinned?: boolean;
          route_id: string;
          seq: number;
          slot: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
        };
        Update: {
          address_id?: string;
          id?: string;
          kitchen_id?: string;
          pinned?: boolean;
          route_id?: string;
          seq?: number;
          slot?: Database['public']['Enums']['meal_slot'];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'route_stops_address_id_kitchen_id_fkey';
            columns: ['address_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'addresses';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'route_stops_route_id_kitchen_id_slot_fkey';
            columns: ['route_id', 'kitchen_id', 'slot'];
            isOneToOne: false;
            referencedRelation: 'delivery_routes';
            referencedColumns: ['id', 'kitchen_id', 'slot'];
          },
        ];
      };
      schedule_changes: {
        Row: {
          address_id: string | null;
          after_cutoff: boolean;
          channel: Database['public']['Enums']['change_channel'];
          from_date: string;
          id: string;
          kitchen_id: string;
          late_waived: boolean;
          note: string | null;
          requested_at: string;
          requested_by: string | null;
          revokes_change_id: string | null;
          slot: Database['public']['Enums']['meal_slot'] | null;
          subscription_id: string;
          to_date: string | null;
          type: Database['public']['Enums']['change_type'];
        };
        ComputedFields: never;
        Insert: {
          address_id?: string | null;
          after_cutoff?: boolean;
          channel: Database['public']['Enums']['change_channel'];
          from_date: string;
          id?: string;
          kitchen_id: string;
          late_waived?: boolean;
          note?: string | null;
          requested_at?: string;
          requested_by?: string | null;
          revokes_change_id?: string | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          subscription_id: string;
          to_date?: string | null;
          type: Database['public']['Enums']['change_type'];
        };
        Update: {
          address_id?: string | null;
          after_cutoff?: boolean;
          channel?: Database['public']['Enums']['change_channel'];
          from_date?: string;
          id?: string;
          kitchen_id?: string;
          late_waived?: boolean;
          note?: string | null;
          requested_at?: string;
          requested_by?: string | null;
          revokes_change_id?: string | null;
          slot?: Database['public']['Enums']['meal_slot'] | null;
          subscription_id?: string;
          to_date?: string | null;
          type?: Database['public']['Enums']['change_type'];
        };
        Relationships: [
          {
            foreignKeyName: 'schedule_changes_address_id_kitchen_id_fkey';
            columns: ['address_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'addresses';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'schedule_changes_revokes_change_id_fkey';
            columns: ['revokes_change_id'];
            isOneToOne: false;
            referencedRelation: 'schedule_changes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'schedule_changes_subscription_id_kitchen_id_fkey';
            columns: ['subscription_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'subscriptions';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      stock_moves: {
        Row: {
          created_at: string;
          created_by: string | null;
          id: number;
          item_id: string;
          kitchen_id: string;
          qty: number;
          reason: string | null;
          ref_id: string | null;
          ref_type: string | null;
          type: Database['public']['Enums']['stock_move_type'];
          unit_cost_paise: number | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          id?: never;
          item_id: string;
          kitchen_id: string;
          qty: number;
          reason?: string | null;
          ref_id?: string | null;
          ref_type?: string | null;
          type: Database['public']['Enums']['stock_move_type'];
          unit_cost_paise?: number | null;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          id?: never;
          item_id?: string;
          kitchen_id?: string;
          qty?: number;
          reason?: string | null;
          ref_id?: string | null;
          ref_type?: string | null;
          type?: Database['public']['Enums']['stock_move_type'];
          unit_cost_paise?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'stock_moves_item_id_kitchen_id_fkey';
            columns: ['item_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'items';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      stock_take_lines: {
        Row: {
          counted_qty: number | null;
          expected_qty: number;
          item_id: string;
          kitchen_id: string;
          reason: string | null;
          stock_take_id: string;
          variance: number | null;
        };
        ComputedFields: never;
        Insert: {
          counted_qty?: number | null;
          expected_qty: number;
          item_id: string;
          kitchen_id: string;
          reason?: string | null;
          stock_take_id: string;
          variance?: never;
        };
        Update: {
          counted_qty?: number | null;
          expected_qty?: number;
          item_id?: string;
          kitchen_id?: string;
          reason?: string | null;
          stock_take_id?: string;
          variance?: never;
        };
        Relationships: [
          {
            foreignKeyName: 'stock_take_lines_item_id_kitchen_id_fkey';
            columns: ['item_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'items';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'stock_take_lines_stock_take_id_kitchen_id_fkey';
            columns: ['stock_take_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'stock_takes';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      stock_takes: {
        Row: {
          closed_at: string | null;
          closed_by: string | null;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          started_at: string;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          closed_at?: string | null;
          closed_by?: string | null;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          started_at?: string;
          status?: string;
        };
        Update: {
          closed_at?: string | null;
          closed_by?: string | null;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          started_at?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'stock_takes_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      storage_purge_queue: {
        Row: {
          bucket: string;
          kitchen_id: string | null;
          name: string;
          queued_at: string;
          reason: string;
        };
        ComputedFields: never;
        Insert: {
          bucket: string;
          kitchen_id?: string | null;
          name: string;
          queued_at?: string;
          reason: string;
        };
        Update: {
          bucket?: string;
          kitchen_id?: string | null;
          name?: string;
          queued_at?: string;
          reason?: string;
        };
        Relationships: [];
      };
      subscription_events: {
        Row: {
          actor_id: string | null;
          created_at: string;
          from_status: Database['public']['Enums']['subscription_status'] | null;
          id: number;
          kitchen_id: string;
          reason: string | null;
          subscription_id: string;
          to_status: Database['public']['Enums']['subscription_status'];
        };
        ComputedFields: never;
        Insert: {
          actor_id?: string | null;
          created_at?: string;
          from_status?: Database['public']['Enums']['subscription_status'] | null;
          id?: never;
          kitchen_id: string;
          reason?: string | null;
          subscription_id: string;
          to_status: Database['public']['Enums']['subscription_status'];
        };
        Update: {
          actor_id?: string | null;
          created_at?: string;
          from_status?: Database['public']['Enums']['subscription_status'] | null;
          id?: never;
          kitchen_id?: string;
          reason?: string | null;
          subscription_id?: string;
          to_status?: Database['public']['Enums']['subscription_status'];
        };
        Relationships: [
          {
            foreignKeyName: 'subscription_events_subscription_id_kitchen_id_fkey';
            columns: ['subscription_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'subscriptions';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      subscriptions: {
        Row: {
          address_id: string | null;
          autopay_mandate_id: string | null;
          cancelled_at: string | null;
          created_at: string;
          customer_id: string;
          end_date: string | null;
          id: string;
          kitchen_id: string;
          plan_id: string;
          qty: number;
          start_date: string;
          status: Database['public']['Enums']['subscription_status'];
          status_changed_at: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          address_id?: string | null;
          autopay_mandate_id?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          customer_id: string;
          end_date?: string | null;
          id?: string;
          kitchen_id: string;
          plan_id: string;
          qty?: number;
          start_date: string;
          status?: Database['public']['Enums']['subscription_status'];
          status_changed_at?: string;
          updated_at?: string;
        };
        Update: {
          address_id?: string | null;
          autopay_mandate_id?: string | null;
          cancelled_at?: string | null;
          created_at?: string;
          customer_id?: string;
          end_date?: string | null;
          id?: string;
          kitchen_id?: string;
          plan_id?: string;
          qty?: number;
          start_date?: string;
          status?: Database['public']['Enums']['subscription_status'];
          status_changed_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'subscriptions_address_id_kitchen_id_fkey';
            columns: ['address_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'addresses';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'subscriptions_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'subscriptions_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'subscriptions_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'subscriptions_plan_id_kitchen_id_fkey';
            columns: ['plan_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'plans';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      supplier_payments: {
        Row: {
          amount_paise: number;
          created_by: string | null;
          id: string;
          kitchen_id: string;
          method: Database['public']['Enums']['payment_method'];
          note: string | null;
          paid_at: string;
          purchase_id: string | null;
          supplier_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount_paise: number;
          created_by?: string | null;
          id?: string;
          kitchen_id: string;
          method?: Database['public']['Enums']['payment_method'];
          note?: string | null;
          paid_at?: string;
          purchase_id?: string | null;
          supplier_id: string;
        };
        Update: {
          amount_paise?: number;
          created_by?: string | null;
          id?: string;
          kitchen_id?: string;
          method?: Database['public']['Enums']['payment_method'];
          note?: string | null;
          paid_at?: string;
          purchase_id?: string | null;
          supplier_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'supplier_payments_purchase_id_kitchen_id_fkey';
            columns: ['purchase_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'purchases';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'supplier_payments_supplier_id_kitchen_id_fkey';
            columns: ['supplier_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'suppliers';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      suppliers: {
        Row: {
          active: boolean;
          created_at: string;
          id: string;
          kitchen_id: string;
          name: string;
          notes: string | null;
          phone: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          created_at?: string;
          id?: string;
          kitchen_id: string;
          name: string;
          notes?: string | null;
          phone?: string | null;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          id?: string;
          kitchen_id?: string;
          name?: string;
          notes?: string | null;
          phone?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'suppliers_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      tiffin_ledger: {
        Row: {
          created_at: string;
          created_by: string | null;
          customer_id: string;
          id: string;
          kitchen_id: string;
          note: string | null;
          stop_id: string | null;
          tiffins_out: number;
          tiffins_returned: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          created_by?: string | null;
          customer_id: string;
          id?: string;
          kitchen_id: string;
          note?: string | null;
          stop_id?: string | null;
          tiffins_out?: number;
          tiffins_returned?: number;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          customer_id?: string;
          id?: string;
          kitchen_id?: string;
          note?: string | null;
          stop_id?: string | null;
          tiffins_out?: number;
          tiffins_returned?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'tiffin_ledger_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'tiffin_ledger_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'tiffin_ledger_stop_id_kitchen_id_fkey';
            columns: ['stop_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'delivery_stops';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      vendor_allowed_phones: {
        Row: {
          added_by: string | null;
          created_at: string;
          id: string;
          note: string;
          phone_enc: string;
          phone_hash: string;
          phone_last4: string;
        };
        ComputedFields: never;
        Insert: {
          added_by?: string | null;
          created_at?: string;
          id?: string;
          note: string;
          phone_enc: string;
          phone_hash: string;
          phone_last4: string;
        };
        Update: {
          added_by?: string | null;
          created_at?: string;
          id?: string;
          note?: string;
          phone_enc?: string;
          phone_hash?: string;
          phone_last4?: string;
        };
        Relationships: [];
      };
      vendor_applications: {
        Row: {
          approved_at: string | null;
          approved_by: string | null;
          area: string | null;
          bot_step: string | null;
          campaign: string | null;
          consent_at: string;
          created_at: string;
          fssai_no: string | null;
          id: string;
          kitchen_id: string | null;
          kitchen_name: string | null;
          last_nudged_at: string | null;
          lat: number | null;
          lng: number | null;
          name: string;
          notes: string | null;
          nudges: number;
          phone_enc: string;
          phone_hash: string;
          phone_last4: string;
          source: Database['public']['Enums']['lead_source'];
          status: Database['public']['Enums']['vendor_app_status'];
          subscribers_estimate: number | null;
          updated_at: string;
          whatsapp_opt_in: boolean;
        };
        ComputedFields: never;
        Insert: {
          approved_at?: string | null;
          approved_by?: string | null;
          area?: string | null;
          bot_step?: string | null;
          campaign?: string | null;
          consent_at: string;
          created_at?: string;
          fssai_no?: string | null;
          id?: string;
          kitchen_id?: string | null;
          kitchen_name?: string | null;
          last_nudged_at?: string | null;
          lat?: number | null;
          lng?: number | null;
          name: string;
          notes?: string | null;
          nudges?: number;
          phone_enc: string;
          phone_hash: string;
          phone_last4: string;
          source?: Database['public']['Enums']['lead_source'];
          status?: Database['public']['Enums']['vendor_app_status'];
          subscribers_estimate?: number | null;
          updated_at?: string;
          whatsapp_opt_in?: boolean;
        };
        Update: {
          approved_at?: string | null;
          approved_by?: string | null;
          area?: string | null;
          bot_step?: string | null;
          campaign?: string | null;
          consent_at?: string;
          created_at?: string;
          fssai_no?: string | null;
          id?: string;
          kitchen_id?: string | null;
          kitchen_name?: string | null;
          last_nudged_at?: string | null;
          lat?: number | null;
          lng?: number | null;
          name?: string;
          notes?: string | null;
          nudges?: number;
          phone_enc?: string;
          phone_hash?: string;
          phone_last4?: string;
          source?: Database['public']['Enums']['lead_source'];
          status?: Database['public']['Enums']['vendor_app_status'];
          subscribers_estimate?: number | null;
          updated_at?: string;
          whatsapp_opt_in?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'vendor_applications_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      weather_alerts: {
        Row: {
          created_at: string;
          customers_notified: number;
          detail: NonNullable<Json>;
          id: string;
          kind: string;
          kitchen_id: string;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          customers_notified?: number;
          detail?: NonNullable<Json>;
          id?: string;
          kind: string;
          kitchen_id: string;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
        };
        Update: {
          created_at?: string;
          customers_notified?: number;
          detail?: NonNullable<Json>;
          id?: string;
          kind?: string;
          kitchen_id?: string;
          service_date?: string;
          slot?: Database['public']['Enums']['meal_slot'];
        };
        Relationships: [
          {
            foreignKeyName: 'weather_alerts_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
      webhook_events: {
        Row: {
          event_id: string;
          event_type: string | null;
          id: number;
          payload: NonNullable<Json>;
          processed_at: string | null;
          provider: string;
          received_at: string;
          result: string | null;
        };
        ComputedFields: never;
        Insert: {
          event_id: string;
          event_type?: string | null;
          id?: never;
          payload: NonNullable<Json>;
          processed_at?: string | null;
          provider: string;
          received_at?: string;
          result?: string | null;
        };
        Update: {
          event_id?: string;
          event_type?: string | null;
          id?: never;
          payload?: NonNullable<Json>;
          processed_at?: string | null;
          provider?: string;
          received_at?: string;
          result?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      customer_balances: {
        Row: {
          amount_paise: number | null;
          customer_id: string;
          kitchen_id: string;
          meals: number | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'balance_entries_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers';
            referencedColumns: ['id', 'kitchen_id'];
          },
          {
            foreignKeyName: 'balance_entries_customer_id_kitchen_id_fkey';
            columns: ['customer_id', 'kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'customers_v';
            referencedColumns: ['id', 'kitchen_id'];
          },
        ];
      };
      customers_v: {
        Row: {
          address_id: string | null;
          area: string | null;
          billing_mode: Database['public']['Enums']['billing_mode'];
          consent_at: string | null;
          created_at: string;
          delivery_notes: string | null;
          diet: Database['public']['Enums']['diet_type'];
          id: string;
          kitchen_id: string;
          landmark: string | null;
          lat: number | null;
          line1: string | null;
          lng: number | null;
          name: string;
          notes: string | null;
          phone: string | null;
          phone_last4: string | null;
          platform_sourced: boolean;
          preferred_language: Database['public']['Enums']['language_code'];
          source: Database['public']['Enums']['customer_source'];
          updated_at: string;
          whatsapp_opt_in: boolean;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'customers_kitchen_id_fkey';
            columns: ['kitchen_id'];
            isOneToOne: false;
            referencedRelation: 'kitchens';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Functions: {
      accept_vendor_terms: {
        Args: {
          p_channel?: string;
          p_dpa_version: string;
          p_kitchen: string;
          p_terms_version: string;
        };
        Returns: Json;
      };
      add_balance_entry: {
        Args: {
          p_amount_paise?: number;
          p_customer: string;
          p_meals: number;
          p_reason: string;
          p_type: Database['public']['Enums']['balance_entry_type'];
        };
        Returns: string;
      };
      adjust_stock: {
        Args: {
          p_item: string;
          p_qty: number;
          p_reason: string;
          p_unit?: Database['public']['Enums']['stock_unit'];
        };
        Returns: undefined;
      };
      admin_actions_list: { Args: { p_kitchen?: string; p_limit?: number }; Returns: Json };
      admin_ad_conversions: { Args: { p_limit?: number }; Returns: Json };
      admin_add_platform_admin: { Args: { p_phone: string; p_reason: string }; Returns: string };
      admin_allow_vendor_phone: { Args: { p_note: string; p_phone: string }; Returns: string };
      admin_assign_complaint: {
        Args: { p_admin?: string; p_complaint: string; p_note?: string };
        Returns: Json;
      };
      admin_assign_lead: {
        Args: { p_kitchen: string; p_lead: string; p_plan?: string };
        Returns: Json;
      };
      admin_audit_log: {
        Args: {
          p_action?: string;
          p_before?: string;
          p_before_id?: number;
          p_kitchen?: string;
          p_limit?: number;
          p_table?: string;
        };
        Returns: Json;
      };
      admin_close_requests: { Args: { p_status?: string }; Returns: Json };
      admin_commission_report: { Args: { p_from: string; p_to: string }; Returns: Json };
      admin_complaint_detail: { Args: { p_complaint: string }; Returns: Json };
      admin_complaint_scores: { Args: { p_days?: number }; Returns: Json };
      admin_create_lead: {
        Args: {
          p_area?: string;
          p_budget_paise?: number;
          p_campaign?: string;
          p_diet?: Database['public']['Enums']['diet_type'];
          p_name: string;
          p_notes?: string;
          p_phone: string;
          p_slots?: Database['public']['Enums']['meal_slot'][];
          p_source?: Database['public']['Enums']['lead_source'];
          p_start?: string;
          p_whatsapp_opt_in?: boolean;
        };
        Returns: Json;
      };
      admin_decide_switch: {
        Args: { p_approve: boolean; p_note?: string; p_request: string };
        Returns: Json;
      };
      admin_delete_calendar_entry: { Args: { p_id: string }; Returns: undefined };
      admin_escalations: { Args: { p_limit?: number; p_status?: string }; Returns: Json };
      admin_hide_review: { Args: { p_hidden: boolean; p_review: string }; Returns: undefined };
      admin_import_leads: {
        Args: { p_rows: Json; p_source: Database['public']['Enums']['lead_source'] };
        Returns: Json;
      };
      admin_kitchen_detail: { Args: { p_kitchen: string }; Returns: Json };
      admin_kitchens: { Args: Record<PropertyKey, never>; Returns: Json };
      admin_lead_detail: { Args: { p_lead: string }; Returns: Json };
      admin_leads: {
        Args: {
          p_limit?: number;
          p_search?: string;
          p_source?: Database['public']['Enums']['lead_source'];
          p_status?: Database['public']['Enums']['lead_status'];
        };
        Returns: Json;
      };
      admin_match_lead: { Args: { p_lead: string }; Returns: Json };
      admin_note_complaint: { Args: { p_complaint: string; p_note: string }; Returns: undefined };
      admin_phone_change_check: {
        Args: { p_new_phone: string; p_reason: string; p_user: string };
        Returns: Json;
      };
      admin_phone_change_done: { Args: { p_change: string }; Returns: Json };
      admin_platform_admins: { Args: Record<PropertyKey, never>; Returns: Json };
      admin_remove_platform_admin: {
        Args: { p_reason: string; p_user: string };
        Returns: undefined;
      };
      admin_remove_vendor_phone: { Args: { p_id: string; p_reason?: string }; Returns: undefined };
      admin_requeue_mock_conversions: { Args: Record<PropertyKey, never>; Returns: number };
      admin_resolve_close_request: {
        Args: { p_id: string; p_note?: string; p_status: string };
        Returns: undefined;
      };
      admin_resolve_complaint: {
        Args: { p_complaint: string; p_note: string };
        Returns: undefined;
      };
      admin_reveal_complaint_phone: {
        Args: { p_complaint: string; p_who: string };
        Returns: string;
      };
      admin_reveal_lead_phone: { Args: { p_lead: string }; Returns: string };
      admin_reveal_member_phone: { Args: { p_kitchen?: string; p_user: string }; Returns: string };
      admin_reveal_vendor_phone: { Args: { p_id: string }; Returns: string };
      admin_reviews: { Args: { p_kitchen?: string; p_limit?: number }; Returns: Json };
      admin_route_transfers: { Args: { p_limit?: number }; Returns: Json };
      admin_set_commission: { Args: { p_bps: number; p_kitchen: string }; Returns: undefined };
      admin_set_fssai: { Args: { p_fssai?: string; p_kitchen: string }; Returns: undefined };
      admin_set_lead_status: {
        Args: {
          p_lead: string;
          p_reason?: string;
          p_status: Database['public']['Enums']['lead_status'];
        };
        Returns: undefined;
      };
      admin_set_min_app_version: {
        Args: { p_android_url?: string; p_ios_url?: string; p_message?: string; p_version: string };
        Returns: Json;
      };
      admin_set_platform_flag: { Args: { p_enabled: boolean; p_key: string }; Returns: undefined };
      admin_set_retention: { Args: { p_enabled?: boolean; p_values?: Json }; Returns: Json };
      admin_set_vendor_approval: {
        Args: { p_approved?: boolean; p_id: string; p_reason?: string };
        Returns: undefined;
      };
      admin_set_vendor_signup: { Args: { p_open: boolean; p_reason: string }; Returns: undefined };
      admin_sign_out_user: { Args: { p_reason: string; p_user: string }; Returns: Json };
      admin_switch_requests: { Args: { p_status?: string }; Returns: Json };
      admin_transfer_ownership: {
        Args: { p_kitchen: string; p_member: string; p_old_owner?: string; p_reason?: string };
        Returns: Json;
      };
      admin_update_vendor_application: {
        Args: {
          p_id: string;
          p_notes?: string;
          p_status?: Database['public']['Enums']['vendor_app_status'];
        };
        Returns: undefined;
      };
      admin_upsert_calendar_entry: {
        Args: {
          p_ends_on?: string;
          p_id?: string;
          p_kind?: string;
          p_name?: string;
          p_notes?: string;
          p_starts_on?: string;
          p_veg_only?: boolean;
        };
        Returns: string;
      };
      admin_vendor_applications: {
        Args: { p_status?: Database['public']['Enums']['vendor_app_status'] };
        Returns: Json;
      };
      admin_vendor_phones: { Args: Record<PropertyKey, never>; Returns: Json };
      admin_verify_kitchen: {
        Args: { p_kitchen: string; p_note?: string; p_verified: boolean };
        Returns: Json;
      };
      ads_claim_conversions: {
        Args: { p_include_mock?: boolean; p_limit?: number };
        Returns: {
          attempts: number;
          gclid: string;
          id: string;
          occurred_at: string;
          stage: string;
          value_paise: number;
        }[];
      };
      ads_complete_conversion: {
        Args: { p_error?: string; p_id: string; p_mock?: boolean; p_ok: boolean; p_skip?: boolean };
        Returns: undefined;
      };
      app_config: { Args: Record<PropertyKey, never>; Returns: Json };
      apply_referral_code: { Args: { p_code: string; p_customer: string }; Returns: string };
      approve_change_request: {
        Args: {
          p_address?: string;
          p_dry_run?: boolean;
          p_request: string;
          p_subscription?: string;
          p_waive_late?: boolean;
        };
        Returns: Json;
      };
      area_routes: {
        Args: { p_kitchen: string; p_slot: Database['public']['Enums']['meal_slot'] };
        Returns: Json;
      };
      assign_routes_by_area: {
        Args: {
          p_dry_run?: boolean;
          p_kitchen: string;
          p_rules: Json;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      assign_run: { Args: { p_rider?: string; p_run: string }; Returns: undefined };
      at_risk_customers: {
        Args: { p_kitchen: string; p_refresh?: boolean };
        Returns: {
          computed_on: string;
          customer_id: string;
          customer_name: string;
          detail: Json;
          reasons: string[];
        }[];
      };
      attach_payment_link: {
        Args: { p_expires_at: string; p_link_id: string; p_payment: string; p_short_url: string };
        Returns: undefined;
      };
      cancel_payment_link_record: {
        Args: { p_error?: string; p_payment: string };
        Returns: boolean;
      };
      cancel_plan_price: { Args: { p_id: string }; Returns: undefined };
      cancel_stock_take: { Args: { p_stock_take: string }; Returns: undefined };
      cash_handover: { Args: { p_days?: number; p_kitchen: string }; Returns: Json };
      change_feed: {
        Args: { p_kitchen: string; p_limit?: number; p_since?: string };
        Returns: {
          after_cutoff: boolean;
          change_id: string;
          channel: Database['public']['Enums']['change_channel'];
          customer_id: string;
          customer_name: string;
          from_date: string;
          late_waived: boolean;
          plan_name: string;
          requested_at: string;
          slot: Database['public']['Enums']['meal_slot'];
          to_date: string;
          type: Database['public']['Enums']['change_type'];
        }[];
      };
      change_requests_list: {
        Args: { p_kitchen: string; p_limit?: number; p_status?: string };
        Returns: Json;
      };
      claim_invites: { Args: Record<PropertyKey, never>; Returns: number };
      claim_refund_for_gateway: { Args: { p_refund: string }; Returns: Json };
      close_conversation: { Args: { p_conversation: string }; Returns: undefined };
      close_stock_take: { Args: { p_stock_take: string }; Returns: Json };
      commission_statement: {
        Args: { p_from: string; p_kitchen: string; p_to: string };
        Returns: Json;
      };
      complete_stop: {
        Args: {
          p_accuracy?: number;
          p_at?: string;
          p_cash_paise?: number;
          p_client_op?: string;
          p_lat?: number;
          p_lng?: number;
          p_offline?: boolean;
          p_otp?: string;
          p_photo_path?: string;
          p_proof: Database['public']['Enums']['proof_type'];
          p_scan_token?: string;
          p_stop: string;
          p_tiffins_out?: number;
          p_tiffins_returned?: number;
        };
        Returns: Json;
      };
      confirm_payment: { Args: { p_meals?: number; p_payment: string }; Returns: undefined };
      confirm_rider_cash: {
        Args: { p_kitchen: string; p_payment_ids?: string[]; p_rider: string };
        Returns: Json;
      };
      correct_stop: {
        Args: {
          p_note?: string;
          p_reason?: Database['public']['Enums']['fail_reason'];
          p_status: Database['public']['Enums']['stop_status'];
          p_stop: string;
        };
        Returns: Json;
      };
      cost_report: { Args: { p_from: string; p_kitchen: string; p_to: string }; Returns: Json };
      create_customer: {
        Args: {
          p_address?: Json;
          p_allow_shared_phone?: boolean;
          p_billing_mode?: Database['public']['Enums']['billing_mode'];
          p_consent: boolean;
          p_diet?: Database['public']['Enums']['diet_type'];
          p_kitchen: string;
          p_language?: Database['public']['Enums']['language_code'];
          p_name: string;
          p_notes?: string;
          p_phone: string;
        };
        Returns: string;
      };
      create_festival_special: {
        Args: {
          p_addon_price_paise?: number;
          p_date: string;
          p_description?: string;
          p_kitchen: string;
          p_name: string;
          p_notify?: boolean;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      create_item: {
        Args: {
          p_category?: Database['public']['Enums']['item_category'];
          p_kitchen: string;
          p_min_qty?: number;
          p_name: string;
          p_opening_price_paise?: number;
          p_opening_qty?: number;
          p_unit: Database['public']['Enums']['stock_unit'];
        };
        Returns: string;
      };
      create_kitchen: {
        Args: {
          p_address?: string;
          p_area?: string;
          p_fssai_no?: string;
          p_lat?: number;
          p_lng?: number;
          p_name: string;
          p_owner_name?: string;
          p_slug?: string;
        };
        Returns: {
          accepts_own_link_leads: boolean;
          accepts_platform_leads: boolean;
          address: string | null;
          area: string | null;
          capacity_dinner: number;
          capacity_lunch: number;
          city: string;
          created_at: string;
          cuisine_tags: string[];
          cutoff_dinner: string;
          cutoff_dinner_prev_day: boolean;
          cutoff_lunch: string;
          cutoff_lunch_prev_day: boolean;
          description: string | null;
          fssai_no: string | null;
          geo_point: unknown;
          google_review_url: string | null;
          id: string;
          lat: number | null;
          lng: number | null;
          name: string;
          owner_id: string;
          photo_paths: string[];
          service_radius_km: number;
          slug: string;
          status: Database['public']['Enums']['kitchen_status'];
          trial_meals: number;
          updated_at: string;
          verification_note: string | null;
          verified_at: string | null;
          verified_by: string | null;
          weekly_off: number[];
          weekly_off_dinner: number[];
          weekly_off_lunch: number[];
        };
        SetofOptions: {
          from: '*';
          to: 'kitchens';
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      create_payment_link_record: {
        Args: { p_customer: string; p_description?: string; p_meals: number };
        Returns: Json;
      };
      create_route: {
        Args: {
          p_kitchen: string;
          p_name: string;
          p_rider?: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: string;
      };
      customer_complaint_score: { Args: { p_customer: string; p_days?: number }; Returns: Json };
      customer_page_link: { Args: { p_customer: string }; Returns: string };
      customer_page_links: { Args: { p_customer: string }; Returns: Json };
      customer_phone: { Args: { p_customer: string }; Returns: string };
      customer_statement: { Args: { p_customer: string; p_month: string }; Returns: Json };
      decide_stop_credit: {
        Args: { p_approve: boolean; p_note?: string; p_stop: string };
        Returns: Json;
      };
      delete_festival_special: { Args: { p_special: string }; Returns: undefined };
      demand_gaps: {
        Args: Record<PropertyKey, never>;
        Returns: {
          area: string;
          dinner: number;
          lunch: number;
          nearest_kitchen: string;
          nearest_km: number;
          open_applications: number;
          waiting: number;
        }[];
      };
      dish_costs: { Args: { p_kitchen: string }; Returns: Json };
      dismiss_engine_error: { Args: { p_error: number }; Returns: undefined };
      dues_list: {
        Args: { p_kitchen: string };
        Returns: {
          amount_owed_paise: number;
          billing_mode: Database['public']['Enums']['billing_mode'];
          customer_id: string;
          customer_name: string;
          meals_owed: number;
          since: string;
        }[];
      };
      engine_health: { Args: Record<PropertyKey, never>; Returns: Json };
      erase_customer: { Args: { p_customer: string }; Returns: undefined };
      export_dues_aging_csv: { Args: { p_kitchen: string }; Returns: string };
      export_kitchen: {
        Args: { p_kitchen: string; p_limit?: number; p_offset?: number; p_part: string };
        Returns: Json;
      };
      export_payments_csv: {
        Args: { p_from: string; p_kitchen: string; p_to: string };
        Returns: string;
      };
      export_rider_cash_csv: {
        Args: { p_from: string; p_kitchen: string; p_to: string };
        Returns: string;
      };
      fail_stop: {
        Args: {
          p_at?: string;
          p_client_op?: string;
          p_lat?: number;
          p_lng?: number;
          p_note?: string;
          p_offline?: boolean;
          p_reason: Database['public']['Enums']['fail_reason'];
          p_stop: string;
          p_tiffins_returned?: number;
        };
        Returns: Json;
      };
      feature_flags: { Args: Record<PropertyKey, never>; Returns: Json };
      festival_specials_list: {
        Args: { p_from?: string; p_kitchen: string; p_to?: string };
        Returns: Json;
      };
      finish_run: { Args: { p_at?: string; p_run: string }; Returns: undefined };
      freeze_slot: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      import_customers: {
        Args: {
          p_batch?: string;
          p_consent: boolean;
          p_file_name?: string;
          p_first_row?: number;
          p_kitchen: string;
          p_rows: Json;
          p_total?: number;
        };
        Returns: Json;
      };
      inventory_alerts: { Args: { p_kitchen: string }; Returns: Json };
      invite_member: {
        Args: {
          p_display_name?: string;
          p_kitchen: string;
          p_phone: string;
          p_role: Database['public']['Enums']['member_role'];
        };
        Returns: Json;
      };
      kitchen_checklist: { Args: { p_kitchen: string }; Returns: Json };
      kitchen_directory: { Args: { p_area?: string }; Returns: Json };
      kitchen_profile: { Args: { p_slug: string }; Returns: Json };
      lead_attach_gclid: { Args: { p_gclid: string; p_token: string }; Returns: undefined };
      lead_choose: { Args: { p_kitchen: string; p_token: string }; Returns: Json };
      lead_confirm: { Args: { p_token: string }; Returns: Json };
      lead_funnel: {
        Args: { p_from?: string; p_to?: string };
        Returns: {
          campaign: string;
          chose: number;
          converted: number;
          leads: number;
          lost: number;
          matched: number;
          qualified: number;
          renewed: number;
          source: Database['public']['Enums']['lead_source'];
          trial: number;
          waitlist: number;
        }[];
      };
      lead_ingest: {
        Args: {
          p_area?: string;
          p_campaign?: string;
          p_external_id: string;
          p_extra?: Json;
          p_gclid?: string;
          p_name: string;
          p_phone: string;
          p_source: Database['public']['Enums']['lead_source'];
          p_whatsapp_opt_in?: boolean;
        };
        Returns: Json;
      };
      list_areas: { Args: Record<PropertyKey, never>; Returns: Json };
      live_board: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      log_complaint: {
        Args: { p_category: string; p_customer: string; p_note?: string; p_subscription?: string };
        Returns: string;
      };
      mark_conversation_read: { Args: { p_conversation: string }; Returns: undefined };
      mark_refund_paid: {
        Args: {
          p_method: Database['public']['Enums']['refund_method'];
          p_note?: string;
          p_refund: string;
        };
        Returns: undefined;
      };
      mark_refund_submitted: {
        Args: { p_razorpay_refund_id: string; p_refund: string };
        Returns: boolean;
      };
      marketplace_overview: { Args: Record<PropertyKey, never>; Returns: Json };
      money_report: { Args: { p_from: string; p_kitchen: string; p_to: string }; Returns: Json };
      monthly_bills: { Args: { p_kitchen: string; p_month: string }; Returns: Json };
      move_stop: { Args: { p_run: string; p_stop: string }; Returns: undefined };
      my_cash_handover: { Args: Record<PropertyKey, never>; Returns: Json };
      my_notifications: { Args: { p_before?: string; p_limit?: number }; Returns: Json };
      notebook_import_context: { Args: { p_kitchen: string; p_path: string }; Returns: Json };
      office_statement: { Args: { p_month: string; p_office: string }; Returns: Json };
      offices_list: { Args: { p_kitchen: string }; Returns: Json };
      onboarding_status: { Args: Record<PropertyKey, never>; Returns: Json };
      ops_expired_objects: {
        Args: { p_limit?: number; p_now?: string; p_prefix?: string };
        Returns: {
          bucket: string;
          name: string;
          reason: string;
        }[];
      };
      ops_health: { Args: Record<PropertyKey, never>; Returns: Json };
      ops_heartbeat: { Args: { p_job: string; p_result?: Json }; Returns: undefined };
      ops_mark_purged: { Args: { p_bucket: string; p_names: string[] }; Returns: number };
      optimize_route: { Args: { p_route: string }; Returns: Json };
      packing_list: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: {
          area: string;
          charged: boolean;
          customer_name: string;
          customer_notes: string;
          delivery_notes: string;
          diet: Database['public']['Enums']['diet_type'];
          health_tags: string[];
          landmark: string;
          line1: string;
          office_name: string;
          order_id: string;
          plan_name: string;
          qty: number;
          status: Database['public']['Enums']['order_status'];
          stop_seq: number;
          veg_override: boolean;
        }[];
      };
      pay_supplier: {
        Args: {
          p_amount_paise: number;
          p_method?: Database['public']['Enums']['payment_method'];
          p_note?: string;
          p_supplier: string;
        };
        Returns: string;
      };
      plan_runs: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: number;
      };
      platform_metrics: { Args: Record<PropertyKey, never>; Returns: Json };
      portal_add_address: {
        Args: {
          p_area: string;
          p_delivery_notes: string;
          p_landmark: string;
          p_lat?: number;
          p_line1: string;
          p_lng?: number;
          p_token: string;
        };
        Returns: string;
      };
      portal_apply_referral: { Args: { p_code: string; p_token: string }; Returns: Json };
      portal_cancel_switch: { Args: { p_token: string }; Returns: undefined };
      portal_change: {
        Args: {
          p_address?: string;
          p_dry_run?: boolean;
          p_from: string;
          p_slot?: Database['public']['Enums']['meal_slot'];
          p_subscription: string;
          p_to?: string;
          p_token: string;
          p_type: Database['public']['Enums']['change_type'];
        };
        Returns: Json;
      };
      portal_complaint: {
        Args: { p_category: string; p_description: string; p_token: string };
        Returns: string;
      };
      portal_dependent_payment_link_record: {
        Args: { p_dependent: string; p_meals: number; p_token: string };
        Returns: Json;
      };
      portal_get: { Args: { p_token: string }; Returns: Json };
      portal_payment_link_record: { Args: { p_meals: number; p_token: string }; Returns: Json };
      portal_request_switch: {
        Args: { p_kitchen: string; p_reason?: string; p_token: string };
        Returns: string;
      };
      portal_review: {
        Args: { p_comment?: string; p_rating: number; p_token: string };
        Returns: undefined;
      };
      portal_set_food_prefs: {
        Args: { p_kartika?: boolean; p_token: string; p_veg_days?: boolean };
        Returns: Json;
      };
      portal_set_health_tags: {
        Args: { p_consent?: boolean; p_tags: string[]; p_token: string };
        Returns: string[];
      };
      portal_set_language: {
        Args: { p_language: Database['public']['Enums']['language_code']; p_token: string };
        Returns: undefined;
      };
      portal_switch_options: { Args: { p_token: string }; Returns: Json };
      production_plan: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      push_claim_outbox: {
        Args: { p_limit?: number };
        Returns: {
          attempts: number;
          body: string;
          data: Json;
          id: string;
          kitchen_id: string;
          recipient_id: string;
          template: string;
          title: string;
          tokens: string[];
        }[];
      };
      push_complete_outbox: {
        Args: {
          p_dead_tokens?: string[];
          p_error?: string;
          p_id: string;
          p_mock?: boolean;
          p_ok: boolean;
          p_skip?: boolean;
        };
        Returns: undefined;
      };
      razorpay_process_event: { Args: { p_event_id: string; p_payload: Json }; Returns: string };
      reactivate_subscription: { Args: { p_from?: string; p_subscription: string }; Returns: Json };
      record_cash_at_door: {
        Args: { p_amount_paise: number; p_meal_order: string; p_note?: string };
        Returns: string;
      };
      record_dispatch_photo: {
        Args: {
          p_at?: string;
          p_date: string;
          p_kitchen: string;
          p_photo_path: string;
          p_run?: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: string;
      };
      record_payment: {
        Args: {
          p_amount_paise: number;
          p_client_op?: string;
          p_customer: string;
          p_meals?: number;
          p_method: Database['public']['Enums']['payment_method'];
          p_note?: string;
          p_paid_at?: string;
          p_receipt_photo_path?: string;
        };
        Returns: string;
      };
      record_purchase: {
        Args: {
          p_bill_date?: string;
          p_bill_no?: string;
          p_client_op?: string;
          p_kitchen: string;
          p_lines: Json;
          p_notes?: string;
          p_paid_now_paise?: number;
          p_photo_path?: string;
          p_supplier?: string;
        };
        Returns: Json;
      };
      record_tiffins: {
        Args: { p_customer: string; p_note?: string; p_out: number; p_returned: number };
        Returns: string;
      };
      record_waste: {
        Args: {
          p_client_op?: string;
          p_item: string;
          p_qty: number;
          p_reason: string;
          p_unit?: Database['public']['Enums']['stock_unit'];
        };
        Returns: undefined;
      };
      referral_invite: { Args: { p_code: string; p_slug: string }; Returns: Json };
      referral_join: {
        Args: {
          p_address: string;
          p_area?: string;
          p_code: string;
          p_consent?: boolean;
          p_landmark?: string;
          p_name: string;
          p_phone: string;
          p_plan: string;
          p_slug: string;
          p_start_date?: string;
          p_whatsapp_opt_in?: boolean;
        };
        Returns: Json;
      };
      referrals_list: { Args: { p_kitchen: string }; Returns: Json };
      refund_for_gateway: { Args: { p_refund: string }; Returns: Json };
      refund_unused_meals: {
        Args: { p_amount_paise?: number; p_customer: string; p_meals?: number; p_reason?: string };
        Returns: string;
      };
      register_device: {
        Args: {
          p_app_version?: string;
          p_device_name?: string;
          p_platform: string;
          p_token: string;
        };
        Returns: string;
      };
      register_sheet: {
        Args: { p_days?: number; p_kitchen: string; p_start: string };
        Returns: Json;
      };
      reject_change_request: { Args: { p_reason?: string; p_request: string }; Returns: undefined };
      reject_payment: { Args: { p_payment: string; p_reason: string }; Returns: undefined };
      release_device: { Args: { p_token: string }; Returns: undefined };
      release_refund_claim: { Args: { p_error: string; p_refund: string }; Returns: boolean };
      remove_kitchen_closure: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot?: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      remove_member: { Args: { p_member: string }; Returns: undefined };
      reorder_run: { Args: { p_run: string; p_stop_ids: string[] }; Returns: undefined };
      report_sync_reject: {
        Args: {
          p_acted_at?: string;
          p_cash_paise?: number;
          p_client_op: string;
          p_error: string;
          p_had_photo?: boolean;
          p_kind: string;
          p_kitchen?: string;
          p_refused_at?: string;
          p_run?: string;
          p_stop?: string;
          p_summary?: Json;
        };
        Returns: string;
      };
      request_kitchen_close: { Args: { p_kitchen: string; p_reason?: string }; Returns: string };
      request_schedule_change: {
        Args: {
          p_address?: string;
          p_dry_run?: boolean;
          p_from?: string;
          p_note?: string;
          p_slot?: Database['public']['Enums']['meal_slot'];
          p_subscription: string;
          p_to?: string;
          p_type: Database['public']['Enums']['change_type'];
          p_waive_late?: boolean;
        };
        Returns: Json;
      };
      resolve_complaint: {
        Args: { p_complaint: string; p_credit_meals?: number; p_note: string };
        Returns: undefined;
      };
      resolve_sync_reject: { Args: { p_id: string; p_note?: string }; Returns: undefined };
      reveal_customer_phone: { Args: { p_customer: string }; Returns: string };
      revoke_customer_page_links: { Args: { p_customer: string }; Returns: number };
      revoke_invite: { Args: { p_invite: string }; Returns: undefined };
      revoke_schedule_change: {
        Args: { p_change: string; p_dry_run?: boolean; p_note?: string };
        Returns: Json;
      };
      rider_call_number: { Args: { p_stop: string }; Returns: string };
      rider_ping: { Args: { p_lat: number; p_lng: number; p_run: string }; Returns: undefined };
      rider_request_change: {
        Args: {
          p_client_op?: string;
          p_from: string;
          p_note?: string;
          p_slot?: Database['public']['Enums']['meal_slot'];
          p_stop: string;
          p_to?: string;
          p_type: Database['public']['Enums']['change_type'];
        };
        Returns: Json;
      };
      rider_stats: {
        Args: { p_kitchen: string; p_month: string };
        Returns: {
          cash_collected_paise: number;
          days: number;
          km: number;
          proof_rate: number;
          rider_id: string;
          rider_name: string;
          shifts: number;
          stops_delivered: number;
          stops_failed: number;
        }[];
      };
      rider_today: { Args: Record<PropertyKey, never>; Returns: Json };
      rotate_customer_page_link: { Args: { p_customer: string }; Returns: string };
      route_points: { Args: { p_route: string }; Returns: Json };
      save_route_order: {
        Args: { p_address_ids: string[]; p_pinned?: boolean; p_route: string };
        Returns: undefined;
      };
      search_customers: {
        Args: { p_kitchen: string; p_limit?: number; p_q: string };
        Returns: {
          address_id: string | null;
          area: string | null;
          billing_mode: Database['public']['Enums']['billing_mode'];
          consent_at: string | null;
          created_at: string;
          delivery_notes: string | null;
          diet: Database['public']['Enums']['diet_type'];
          id: string;
          kitchen_id: string;
          landmark: string | null;
          lat: number | null;
          line1: string | null;
          lng: number | null;
          name: string;
          notes: string | null;
          phone: string | null;
          phone_last4: string | null;
          platform_sourced: boolean;
          preferred_language: Database['public']['Enums']['language_code'];
          source: Database['public']['Enums']['customer_source'];
          updated_at: string;
          whatsapp_opt_in: boolean;
        }[];
        SetofOptions: {
          from: '*';
          to: 'customers_v';
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      send_broadcast: { Args: { p_body: string; p_kitchen: string }; Returns: number };
      send_vendor_message: { Args: { p_body: string; p_conversation: string }; Returns: string };
      set_billing_mode: {
        Args: { p_customer: string; p_mode: Database['public']['Enums']['billing_mode'] };
        Returns: Json;
      };
      set_customer_food_prefs: {
        Args: { p_customer: string; p_kartika?: boolean; p_veg_days?: boolean };
        Returns: Json;
      };
      set_customer_office: { Args: { p_customer: string; p_office?: string }; Returns: undefined };
      set_default_address: {
        Args: { p_address: string; p_apply_to_subscriptions?: boolean };
        Returns: Json;
      };
      set_health_tags: {
        Args: { p_consent?: boolean; p_customer: string; p_tags: string[] };
        Returns: string[];
      };
      set_kitchen_closure: {
        Args: {
          p_date: string;
          p_dry_run?: boolean;
          p_kitchen: string;
          p_reason?: string;
          p_slot?: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      set_kitchen_status: {
        Args: { p_kitchen: string; p_status: Database['public']['Enums']['kitchen_status'] };
        Returns: undefined;
      };
      set_member_role: {
        Args: { p_member: string; p_role: Database['public']['Enums']['member_role'] };
        Returns: undefined;
      };
      set_payer: { Args: { p_customer: string; p_payer?: string }; Returns: undefined };
      set_payout_account: {
        Args: { p_account_id: string; p_kitchen: string; p_kyc_status: string };
        Returns: undefined;
      };
      set_plan_price: {
        Args: { p_from?: string; p_plan: string; p_price_paise: number };
        Returns: Json;
      };
      set_recipe_line: {
        Args: {
          p_dish: string;
          p_item: string;
          p_qty: number;
          p_unit?: Database['public']['Enums']['stock_unit'];
        };
        Returns: number;
      };
      set_stock_count: {
        Args: {
          p_counted?: number;
          p_item: string;
          p_reason?: string;
          p_stock_take: string;
          p_unit?: Database['public']['Enums']['stock_unit'];
        };
        Returns: Json;
      };
      slot_summary: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      start_run: { Args: { p_at?: string; p_run: string }; Returns: undefined };
      start_stock_take: { Args: { p_kitchen: string }; Returns: string };
      sticker_sheet: {
        Args: {
          p_date: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      stock_levels: {
        Args: { p_kitchen: string };
        Returns: {
          active: boolean;
          category: Database['public']['Enums']['item_category'];
          item_id: string;
          low: boolean;
          min_qty: number;
          name: string;
          stock: number;
          unit: Database['public']['Enums']['stock_unit'];
          unit_cost_paise: number;
          value_paise: number;
        }[];
      };
      stock_take_review: { Args: { p_stock_take: string }; Returns: Json };
      stop_credit_requests: {
        Args: { p_days?: number; p_kitchen: string; p_status?: string };
        Returns: Json;
      };
      submit_lead: {
        Args: {
          p_address?: string;
          p_area?: string;
          p_budget_paise?: number;
          p_campaign?: string;
          p_consent?: boolean;
          p_diet?: Database['public']['Enums']['diet_type'];
          p_language?: Database['public']['Enums']['language_code'];
          p_lat?: number;
          p_lng?: number;
          p_name: string;
          p_phone: string;
          p_slots?: Database['public']['Enums']['meal_slot'][];
          p_source?: Database['public']['Enums']['lead_source'];
          p_start?: string;
          p_whatsapp_opt_in?: boolean;
        };
        Returns: Json;
      };
      submit_vendor_application: {
        Args: {
          p_area?: string;
          p_campaign?: string;
          p_consent?: boolean;
          p_fssai?: string;
          p_kitchen_name?: string;
          p_name: string;
          p_phone: string;
          p_source?: Database['public']['Enums']['lead_source'];
          p_subscribers?: number;
          p_whatsapp_opt_in?: boolean;
        };
        Returns: string;
      };
      subscription_holds: {
        Args: { p_subscription: string };
        Returns: {
          after_cutoff: boolean;
          change_id: string;
          channel: Database['public']['Enums']['change_channel'];
          from_date: string;
          note: string;
          requested_at: string;
          resumed_from: string;
          slot: Database['public']['Enums']['meal_slot'];
          to_date: string;
          type: Database['public']['Enums']['change_type'];
        }[];
      };
      supplier_dues: {
        Args: { p_kitchen: string };
        Returns: {
          due_paise: number;
          last_bill_date: string;
          name: string;
          paid_paise: number;
          phone: string;
          purchased_paise: number;
          supplier_id: string;
        }[];
      };
      sync_rejects: {
        Args: { p_include_resolved?: boolean; p_kitchen: string; p_limit?: number };
        Returns: {
          acted_at: string;
          action: string;
          cash_paise: number;
          customer_name: string;
          error_code: string;
          had_photo: boolean;
          id: string;
          kitchen_id: string;
          refused_at: string;
          reported_at: string;
          reports: number;
          resolution_note: string;
          resolved_at: string;
          resolved_by: string;
          rider_id: string;
          rider_name: string;
          route_name: string;
          run_id: string;
          service_date: string;
          slot: Database['public']['Enums']['meal_slot'];
          stop_id: string;
          summary: Json;
        }[];
      };
      tiffin_balances: {
        Args: { p_kitchen: string };
        Returns: {
          area: string;
          customer_id: string;
          customer_name: string;
          last_out_at: string;
          outstanding: number;
          overdue: boolean;
        }[];
      };
      unassigned_runs: { Args: Record<PropertyKey, never>; Returns: Json };
      unregister_device: { Args: { p_token: string }; Returns: undefined };
      unused_meals_value: { Args: { p_customer: string }; Returns: Json };
      update_customer: { Args: { p_customer: string; p_patch: Json }; Returns: undefined };
      update_item: {
        Args: {
          p_active?: boolean;
          p_category?: Database['public']['Enums']['item_category'];
          p_item: string;
          p_min_qty?: number;
          p_name?: string;
        };
        Returns: undefined;
      };
      update_route: {
        Args: {
          p_active?: boolean;
          p_clear_rider?: boolean;
          p_name?: string;
          p_rider?: string;
          p_route: string;
        };
        Returns: undefined;
      };
      upsert_dish: {
        Args: {
          p_active?: boolean;
          p_dish?: string;
          p_kitchen: string;
          p_name: string;
          p_serves?: Database['public']['Enums']['diet_type'][];
        };
        Returns: string;
      };
      upsert_office: {
        Args: {
          p_area?: string;
          p_billing_customer: string;
          p_contact_name?: string;
          p_contact_phone?: string;
          p_kitchen: string;
          p_landmark?: string;
          p_lat?: number;
          p_line1?: string;
          p_lng?: number;
          p_name: string;
          p_office?: string;
        };
        Returns: string;
      };
      upsert_supplier: {
        Args: {
          p_kitchen: string;
          p_name: string;
          p_notes?: string;
          p_phone?: string;
          p_supplier?: string;
        };
        Returns: string;
      };
      vendor_complaint_score: { Args: { p_days?: number; p_kitchen: string }; Returns: Json };
      vendor_terms_status: { Args: { p_kitchen: string }; Returns: Json };
      void_payment: { Args: { p_payment: string; p_reason: string }; Returns: Json };
      wa_add_location_address: {
        Args: { p_conversation: string; p_label?: string; p_lat: number; p_lng: number };
        Returns: string;
      };
      wa_ai_take: {
        Args: { p_conversation: string; p_conversation_cap: number; p_day_cap: number };
        Returns: boolean;
      };
      wa_apply_change: {
        Args: {
          p_address?: string;
          p_conversation: string;
          p_dry_run?: boolean;
          p_from: string;
          p_slot?: Database['public']['Enums']['meal_slot'];
          p_subscription: string;
          p_to?: string;
          p_type: Database['public']['Enums']['change_type'];
        };
        Returns: Json;
      };
      wa_claim_outbox: {
        Args: { p_limit?: number };
        Returns: {
          attempts: number;
          conversation_id: string;
          id: string;
          in_window: boolean;
          kitchen_id: string;
          kitchen_name: string;
          language: Database['public']['Enums']['language_code'];
          opted_in: boolean;
          payload: Json;
          phone_e164: string;
          recipient_id: string;
          recipient_type: string;
          template: string;
        }[];
      };
      wa_complete_outbox: {
        Args: {
          p_error: string;
          p_id: string;
          p_mock?: boolean;
          p_ok: boolean;
          p_rendered: string;
          p_skip?: boolean;
          p_wa_message_id: string;
        };
        Returns: undefined;
      };
      wa_context: { Args: { p_conversation: string }; Returns: Json };
      wa_create_complaint: {
        Args: {
          p_category: string;
          p_conversation: string;
          p_description: string;
          p_photo_url?: string;
        };
        Returns: string;
      };
      wa_handoff: { Args: { p_conversation: string; p_reason: string }; Returns: undefined };
      wa_lead_choose: { Args: { p_kitchen: string; p_lead: string }; Returns: Json };
      wa_lead_get: {
        Args: {
          p_campaign?: string;
          p_name?: string;
          p_phone: string;
          p_source?: Database['public']['Enums']['lead_source'];
        };
        Returns: Json;
      };
      wa_lead_update: { Args: { p_fields: Json; p_lead: string; p_step?: string }; Returns: Json };
      wa_log_outbound: {
        Args: {
          p_body: string;
          p_conversation: string;
          p_handled_by: string;
          p_intent?: string;
          p_payload: Json;
          p_status: string;
          p_wa_message_id: string;
        };
        Returns: string;
      };
      wa_magic_link: { Args: { p_conversation: string }; Returns: string };
      wa_message_status: {
        Args: { p_callback?: string; p_status: string; p_wa_message_id: string };
        Returns: undefined;
      };
      wa_payment_link_record: { Args: { p_conversation: string; p_meals: number }; Returns: Json };
      wa_platform_conversation: { Args: { p_conversation: string }; Returns: Json };
      wa_receive: {
        Args: {
          p_body: string;
          p_contact_name?: string;
          p_from: string;
          p_kitchen_hint?: string;
          p_message_id: string;
          p_payload: Json;
        };
        Returns: Json;
      };
      wa_select_kitchen: { Args: { p_conversation: string; p_kitchen: string }; Returns: string };
      wa_update_conversation: {
        Args: {
          p_conversation: string;
          p_language?: Database['public']['Enums']['language_code'];
          p_opt_in?: boolean;
          p_state?: Json;
        };
        Returns: undefined;
      };
      wa_vendor_apply: {
        Args: {
          p_area: string;
          p_campaign?: string;
          p_kitchen_name: string;
          p_name: string;
          p_phone: string;
          p_subscribers: number;
        };
        Returns: string;
      };
      weather_alerts_list: { Args: { p_days?: number; p_kitchen: string }; Returns: Json };
      weather_kitchens: { Args: Record<PropertyKey, never>; Returns: Json };
      weather_record_alert: {
        Args: {
          p_date: string;
          p_detail?: Json;
          p_kind: string;
          p_kitchen: string;
          p_slot: Database['public']['Enums']['meal_slot'];
        };
        Returns: Json;
      };
      withdraw_kitchen_close: { Args: { p_kitchen: string }; Returns: undefined };
    };
    Enums: {
      balance_entry_type: 'recharge' | 'meal' | 'credit' | 'refund' | 'adjust';
      billing_mode: 'monthly' | 'prepaid';
      change_channel: 'whatsapp' | 'web' | 'vendor' | 'rider';
      change_type: 'skip' | 'pause' | 'resume' | 'address' | 'cancel' | 'revoke';
      customer_source: 'vendor' | 'import' | 'whatsapp' | 'web' | 'platform';
      diet_type: 'veg' | 'nonveg' | 'jain';
      fail_reason:
        | 'not_home'
        | 'wrong_address'
        | 'refused'
        | 'unreachable'
        | 'kitchen_late'
        | 'food_issue'
        | 'missing_meal'
        | 'rider_issue'
        | 'other';
      item_category:
        | 'grain'
        | 'pulse'
        | 'vegetable'
        | 'dairy'
        | 'meat'
        | 'spice'
        | 'oil'
        | 'gas'
        | 'packaging'
        | 'other';
      kitchen_status: 'draft' | 'active' | 'suspended';
      language_code: 'en' | 'or' | 'hi';
      lead_source:
        | 'whatsapp'
        | 'website'
        | 'google_ads'
        | 'instagram'
        | 'justdial'
        | 'call'
        | 'referral'
        | 'other'
        | 'sulekha';
      lead_status:
        | 'new'
        | 'qualifying'
        | 'qualified'
        | 'matched'
        | 'trial'
        | 'converted'
        | 'renewed'
        | 'waitlist'
        | 'lost';
      meal_slot: 'lunch' | 'dinner';
      member_role: 'owner' | 'staff' | 'rider' | 'manager' | 'accountant';
      order_status:
        'scheduled' | 'locked' | 'prepared' | 'out' | 'delivered' | 'failed' | 'skipped';
      payment_method:
        'razorpay_link' | 'razorpay_autopay' | 'cash' | 'upi_manual' | 'bank_transfer';
      payment_status:
        'created' | 'pending' | 'paid' | 'failed' | 'expired' | 'cancelled' | 'review' | 'voided';
      proof_type: 'otp' | 'photo' | 'none';
      refund_method: 'razorpay' | 'cash' | 'upi_manual' | 'bank_transfer';
      refund_status: 'pending' | 'processing' | 'processed' | 'failed';
      run_status: 'planned' | 'out' | 'done';
      stock_move_type: 'purchase' | 'consume' | 'waste' | 'adjust' | 'count';
      stock_unit: 'kg' | 'g' | 'l' | 'ml' | 'pc';
      stop_status: 'pending' | 'delivered' | 'failed';
      subscription_status:
        'trial' | 'active' | 'paused' | 'low_balance' | 'suspended' | 'cancelled';
      vendor_app_status: 'new' | 'contacted' | 'onboarding' | 'live' | 'rejected';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      balance_entry_type: ['recharge', 'meal', 'credit', 'refund', 'adjust'],
      billing_mode: ['monthly', 'prepaid'],
      change_channel: ['whatsapp', 'web', 'vendor', 'rider'],
      change_type: ['skip', 'pause', 'resume', 'address', 'cancel', 'revoke'],
      customer_source: ['vendor', 'import', 'whatsapp', 'web', 'platform'],
      diet_type: ['veg', 'nonveg', 'jain'],
      fail_reason: [
        'not_home',
        'wrong_address',
        'refused',
        'unreachable',
        'kitchen_late',
        'food_issue',
        'missing_meal',
        'rider_issue',
        'other',
      ],
      item_category: [
        'grain',
        'pulse',
        'vegetable',
        'dairy',
        'meat',
        'spice',
        'oil',
        'gas',
        'packaging',
        'other',
      ],
      kitchen_status: ['draft', 'active', 'suspended'],
      language_code: ['en', 'or', 'hi'],
      lead_source: [
        'whatsapp',
        'website',
        'google_ads',
        'instagram',
        'justdial',
        'call',
        'referral',
        'other',
        'sulekha',
      ],
      lead_status: [
        'new',
        'qualifying',
        'qualified',
        'matched',
        'trial',
        'converted',
        'renewed',
        'waitlist',
        'lost',
      ],
      meal_slot: ['lunch', 'dinner'],
      member_role: ['owner', 'staff', 'rider', 'manager', 'accountant'],
      order_status: ['scheduled', 'locked', 'prepared', 'out', 'delivered', 'failed', 'skipped'],
      payment_method: ['razorpay_link', 'razorpay_autopay', 'cash', 'upi_manual', 'bank_transfer'],
      payment_status: [
        'created',
        'pending',
        'paid',
        'failed',
        'expired',
        'cancelled',
        'review',
        'voided',
      ],
      proof_type: ['otp', 'photo', 'none'],
      refund_method: ['razorpay', 'cash', 'upi_manual', 'bank_transfer'],
      refund_status: ['pending', 'processing', 'processed', 'failed'],
      run_status: ['planned', 'out', 'done'],
      stock_move_type: ['purchase', 'consume', 'waste', 'adjust', 'count'],
      stock_unit: ['kg', 'g', 'l', 'ml', 'pc'],
      stop_status: ['pending', 'delivered', 'failed'],
      subscription_status: ['trial', 'active', 'paused', 'low_balance', 'suspended', 'cancelled'],
      vendor_app_status: ['new', 'contacted', 'onboarding', 'live', 'rejected'],
    },
  },
} as const;
