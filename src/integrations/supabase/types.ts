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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      area_aliases: {
        Row: {
          alias: string
          area: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          area: string
          created_at?: string
        }
        Update: {
          alias?: string
          area?: string
          created_at?: string
        }
        Relationships: []
      }
      assignment_codes: {
        Row: {
          area: string
          code: string
          created_at: string
          duty: Database["public"]["Enums"]["duty_type"]
          id: string
          layer: string
          sort_order: number
          unit: string | null
          unit_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area: string
          code: string
          created_at?: string
          duty?: Database["public"]["Enums"]["duty_type"]
          id?: string
          layer?: string
          sort_order?: number
          unit?: string | null
          unit_code?: string | null
          updated_at?: string
        }
        Update: {
          area?: string
          code?: string
          created_at?: string
          duty?: Database["public"]["Enums"]["duty_type"]
          id?: string
          layer?: string
          sort_order?: number
          unit?: string | null
          unit_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          actor_email: string | null
          actor_role: string | null
          area: string | null
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_role?: string | null
          area?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_role?: string | null
          area?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
        }
        Relationships: []
      }
      badge_signin_attempts: {
        Row: {
          badge_id: string
          created_at: string
          id: string
          succeeded: boolean
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          created_at?: string
          id?: string
          succeeded: boolean
        }
        Update: {
          badge_id?: string
          created_at?: string
          id?: string
          succeeded?: boolean
        }
        Relationships: []
      }
      capabilities: {
        Row: {
          area_scoped: boolean
          category: string
          description: string
          key: string
          label: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          area_scoped?: boolean
          category: string
          description: string
          key: string
          label: string
          sort_order?: number
        }
        Update: {
          area_scoped?: boolean
          category?: string
          description?: string
          key?: string
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      email_outbox: {
        Row: {
          attempts: number
          body: string
          created_at: string
          event_type: string
          id: string
          last_error: string | null
          link: string | null
          related_id: string | null
          scheduled_for: string
          sent_at: string | null
          status: string
          subject: string
          to_email: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          body: string
          created_at?: string
          event_type: string
          id?: string
          last_error?: string | null
          link?: string | null
          related_id?: string | null
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          subject: string
          to_email: string
        }
        Update: {
          attempts?: number
          body?: string
          created_at?: string
          event_type?: string
          id?: string
          last_error?: string | null
          link?: string | null
          related_id?: string | null
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          subject?: string
          to_email?: string
        }
        Relationships: []
      }
      import_profiles: {
        Row: {
          area: string
          code_map: NonNullable<Json>
          created_at: string
          created_by: string | null
          id: string
          layout: NonNullable<Json>
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area: string
          code_map?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          layout: NonNullable<Json>
          name: string
          updated_at?: string
        }
        Update: {
          area?: string
          code_map?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          layout?: NonNullable<Json>
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      leave_requests: {
        Row: {
          approver_email: string | null
          area: string
          auto_approve_at: string | null
          cover_accepted_at: string | null
          cover_decline_reason: string | null
          covering_supervisor_email: string | null
          created_at: string
          end_date: string
          id: string
          import_source: string | null
          leave_type: Database["public"]["Enums"]["leave_type"]
          over_cap_by: string | null
          over_cap_override: boolean
          over_cap_reason: string | null
          reason: string | null
          sla_deadline_at: string | null
          staff_email: string
          staff_id: string | null
          staff_name: string
          stage: string | null
          start_date: string
          status: Database["public"]["Enums"]["leave_status"]
        }
        ComputedFields: never
        Insert: {
          approver_email?: string | null
          area?: string
          auto_approve_at?: string | null
          cover_accepted_at?: string | null
          cover_decline_reason?: string | null
          covering_supervisor_email?: string | null
          created_at?: string
          end_date: string
          id?: string
          import_source?: string | null
          leave_type: Database["public"]["Enums"]["leave_type"]
          over_cap_by?: string | null
          over_cap_override?: boolean
          over_cap_reason?: string | null
          reason?: string | null
          sla_deadline_at?: string | null
          staff_email: string
          staff_id?: string | null
          staff_name: string
          stage?: string | null
          start_date: string
          status?: Database["public"]["Enums"]["leave_status"]
        }
        Update: {
          approver_email?: string | null
          area?: string
          auto_approve_at?: string | null
          cover_accepted_at?: string | null
          cover_decline_reason?: string | null
          covering_supervisor_email?: string | null
          created_at?: string
          end_date?: string
          id?: string
          import_source?: string | null
          leave_type?: Database["public"]["Enums"]["leave_type"]
          over_cap_by?: string | null
          over_cap_override?: boolean
          over_cap_reason?: string | null
          reason?: string | null
          sla_deadline_at?: string | null
          staff_email?: string
          staff_id?: string | null
          staff_name?: string
          stage?: string | null
          start_date?: string
          status?: Database["public"]["Enums"]["leave_status"]
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read_at: string | null
          recipient_staff_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          recipient_staff_id: string
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          recipient_staff_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_recipient_staff_id_fkey"
            columns: ["recipient_staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      preschedule_requests: {
        Row: {
          approver_email: string | null
          area: string
          auto_approve_at: string | null
          contacted_by: string | null
          created_at: string
          details: string | null
          id: string
          missed_ot_date: string | null
          request_type: string
          requested_dates: string[]
          requester_email: string
          requester_name: string
          sla_deadline_at: string | null
          staff_id: string | null
          status: string
          swap_with_email: string | null
          swap_with_name: string | null
          target_month: string
          unit_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approver_email?: string | null
          area: string
          auto_approve_at?: string | null
          contacted_by?: string | null
          created_at?: string
          details?: string | null
          id?: string
          missed_ot_date?: string | null
          request_type: string
          requested_dates?: string[]
          requester_email: string
          requester_name: string
          sla_deadline_at?: string | null
          staff_id?: string | null
          status?: string
          swap_with_email?: string | null
          swap_with_name?: string | null
          target_month: string
          unit_code?: string | null
          updated_at?: string
        }
        Update: {
          approver_email?: string | null
          area?: string
          auto_approve_at?: string | null
          contacted_by?: string | null
          created_at?: string
          details?: string | null
          id?: string
          missed_ot_date?: string | null
          request_type?: string
          requested_dates?: string[]
          requester_email?: string
          requester_name?: string
          sla_deadline_at?: string | null
          staff_id?: string | null
          status?: string
          swap_with_email?: string | null
          swap_with_name?: string | null
          target_month?: string
          unit_code?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "preschedule_requests_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      regular_shift_overrides: {
        Row: {
          area: string
          created_at: string
          id: string
          month: number
          reason: string | null
          regular_shifts: number
          set_by: string | null
          staff_id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          area: string
          created_at?: string
          id?: string
          month: number
          reason?: string | null
          regular_shifts: number
          set_by?: string | null
          staff_id: string
          updated_at?: string
          year: number
        }
        Update: {
          area?: string
          created_at?: string
          id?: string
          month?: number
          reason?: string | null
          regular_shifts?: number
          set_by?: string | null
          staff_id?: string
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "regular_shift_overrides_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      role_assignments: {
        Row: {
          area: string | null
          created_at: string
          end_date: string | null
          granted_by_email: string
          id: string
          reason: string | null
          revoked_at: string | null
          revoked_by_email: string | null
          role_id: string
          staff_id: string
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          created_at?: string
          end_date?: string | null
          granted_by_email: string
          id?: string
          reason?: string | null
          revoked_at?: string | null
          revoked_by_email?: string | null
          role_id: string
          staff_id: string
          start_date?: string | null
        }
        Update: {
          area?: string | null
          created_at?: string
          end_date?: string | null
          granted_by_email?: string
          id?: string
          reason?: string | null
          revoked_at?: string | null
          revoked_by_email?: string | null
          role_id?: string
          staff_id?: string
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "role_assignments_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "role_assignments_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      role_capabilities: {
        Row: {
          capability_key: string
          role_id: string
        }
        ComputedFields: never
        Insert: {
          capability_key: string
          role_id: string
        }
        Update: {
          capability_key?: string
          role_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "role_capabilities_capability_key_fkey"
            columns: ["capability_key"]
            isOneToOne: false
            referencedRelation: "capabilities"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "role_capabilities_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_builtin: boolean
          is_superuser: boolean
          key: string
          label: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_builtin?: boolean
          is_superuser?: boolean
          key: string
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_builtin?: boolean
          is_superuser?: boolean
          key?: string
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      schedule_change_requests: {
        Row: {
          approver_email: string | null
          area: string
          auto_approve_at: string | null
          change_type: Database["public"]["Enums"]["change_type"]
          created_at: string
          details: string | null
          id: string
          requester_email: string
          requester_name: string
          requester_staff_id: string | null
          sla_deadline_at: string | null
          source_shift_id: string
          staff_response: Database["public"]["Enums"]["staff_response"]
          status: Database["public"]["Enums"]["change_status"]
          supervisor_response: Database["public"]["Enums"]["supervisor_response"]
          target_shift_id: string | null
          target_staff_email: string
          target_staff_id: string | null
          target_staff_name: string
        }
        ComputedFields: never
        Insert: {
          approver_email?: string | null
          area: string
          auto_approve_at?: string | null
          change_type: Database["public"]["Enums"]["change_type"]
          created_at?: string
          details?: string | null
          id?: string
          requester_email: string
          requester_name: string
          requester_staff_id?: string | null
          sla_deadline_at?: string | null
          source_shift_id: string
          staff_response?: Database["public"]["Enums"]["staff_response"]
          status?: Database["public"]["Enums"]["change_status"]
          supervisor_response?: Database["public"]["Enums"]["supervisor_response"]
          target_shift_id?: string | null
          target_staff_email: string
          target_staff_id?: string | null
          target_staff_name: string
        }
        Update: {
          approver_email?: string | null
          area?: string
          auto_approve_at?: string | null
          change_type?: Database["public"]["Enums"]["change_type"]
          created_at?: string
          details?: string | null
          id?: string
          requester_email?: string
          requester_name?: string
          requester_staff_id?: string | null
          sla_deadline_at?: string | null
          source_shift_id?: string
          staff_response?: Database["public"]["Enums"]["staff_response"]
          status?: Database["public"]["Enums"]["change_status"]
          supervisor_response?: Database["public"]["Enums"]["supervisor_response"]
          target_shift_id?: string | null
          target_staff_email?: string
          target_staff_id?: string | null
          target_staff_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedule_change_requests_requester_staff_id_fkey"
            columns: ["requester_staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_change_requests_target_staff_id_fkey"
            columns: ["target_staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      schedule_memberships: {
        Row: {
          area: string
          created_at: string
          id: string
          month_start: string
          side: string
          staff_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area: string
          created_at?: string
          id?: string
          month_start: string
          side: string
          staff_id: string
          updated_at?: string
        }
        Update: {
          area?: string
          created_at?: string
          id?: string
          month_start?: string
          side?: string
          staff_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedule_memberships_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      shifts: {
        Row: {
          area: string
          created_at: string
          date: string
          duty: Database["public"]["Enums"]["duty_type"]
          hours: number
          id: string
          is_overtime: boolean
          notes: string | null
          origin: string
          origin_request_id: string | null
          ot_type: Database["public"]["Enums"]["ot_type"]
          prev_duty: Database["public"]["Enums"]["duty_type"] | null
          prev_hours: number | null
          prev_is_overtime: boolean | null
          prev_ot_type: Database["public"]["Enums"]["ot_type"] | null
          prev_shift_type: Database["public"]["Enums"]["shift_type"] | null
          prev_unit_code: string | null
          shift_type: Database["public"]["Enums"]["shift_type"]
          sick_tag: boolean
          sort_order: number
          staff_email: string
          staff_id: string | null
          staff_name: string
          switched_with_name: string | null
          unit_code: string | null
        }
        ComputedFields: never
        Insert: {
          area: string
          created_at?: string
          date: string
          duty?: Database["public"]["Enums"]["duty_type"]
          hours?: number
          id?: string
          is_overtime?: boolean
          notes?: string | null
          origin?: string
          origin_request_id?: string | null
          ot_type?: Database["public"]["Enums"]["ot_type"]
          prev_duty?: Database["public"]["Enums"]["duty_type"] | null
          prev_hours?: number | null
          prev_is_overtime?: boolean | null
          prev_ot_type?: Database["public"]["Enums"]["ot_type"] | null
          prev_shift_type?: Database["public"]["Enums"]["shift_type"] | null
          prev_unit_code?: string | null
          shift_type: Database["public"]["Enums"]["shift_type"]
          sick_tag?: boolean
          sort_order?: number
          staff_email: string
          staff_id?: string | null
          staff_name: string
          switched_with_name?: string | null
          unit_code?: string | null
        }
        Update: {
          area?: string
          created_at?: string
          date?: string
          duty?: Database["public"]["Enums"]["duty_type"]
          hours?: number
          id?: string
          is_overtime?: boolean
          notes?: string | null
          origin?: string
          origin_request_id?: string | null
          ot_type?: Database["public"]["Enums"]["ot_type"]
          prev_duty?: Database["public"]["Enums"]["duty_type"] | null
          prev_hours?: number | null
          prev_is_overtime?: boolean | null
          prev_ot_type?: Database["public"]["Enums"]["ot_type"] | null
          prev_shift_type?: Database["public"]["Enums"]["shift_type"] | null
          prev_unit_code?: string | null
          shift_type?: Database["public"]["Enums"]["shift_type"]
          sick_tag?: boolean
          sort_order?: number
          staff_email?: string
          staff_id?: string | null
          staff_name?: string
          switched_with_name?: string | null
          unit_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shifts_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      staff: {
        Row: {
          area: string | null
          assigned_to: string | null
          badge_id: string | null
          created_at: string
          custom_fields: NonNullable<Json>
          date_of_hire: string | null
          delegated_to_email: string | null
          delegation_active: boolean
          department: string | null
          email: string | null
          email_notifications: boolean
          extension: string | null
          first_name: string | null
          id: string
          is_active: boolean
          last_name: string | null
          name: string
          notes: string | null
          position: string | null
          role: Database["public"]["Enums"]["app_role"]
          shift_base_override: number | null
          status: string
          supervisor: string | null
          supervisor_email: string | null
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          assigned_to?: string | null
          badge_id?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          date_of_hire?: string | null
          delegated_to_email?: string | null
          delegation_active?: boolean
          department?: string | null
          email?: string | null
          email_notifications?: boolean
          extension?: string | null
          first_name?: string | null
          id?: string
          is_active?: boolean
          last_name?: string | null
          name: string
          notes?: string | null
          position?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          shift_base_override?: number | null
          status?: string
          supervisor?: string | null
          supervisor_email?: string | null
        }
        Update: {
          area?: string | null
          assigned_to?: string | null
          badge_id?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          date_of_hire?: string | null
          delegated_to_email?: string | null
          delegation_active?: boolean
          department?: string | null
          email?: string | null
          email_notifications?: boolean
          extension?: string | null
          first_name?: string | null
          id?: string
          is_active?: boolean
          last_name?: string | null
          name?: string
          notes?: string | null
          position?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          shift_base_override?: number | null
          status?: string
          supervisor?: string | null
          supervisor_email?: string | null
        }
        Relationships: []
      }
      staff_custom_columns: {
        Row: {
          created_at: string
          id: string
          key: string
          label: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      staff_secrets: {
        Row: {
          created_at: string
          password_hash: string | null
          staff_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          password_hash?: string | null
          staff_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          password_hash?: string | null
          staff_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_secrets_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: true
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      system_rules: {
        Row: {
          description: string | null
          group: string
          id: string
          key: string
          type: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          group?: string
          id?: string
          key: string
          type?: string
          updated_at?: string
          updated_by?: string | null
          value: NonNullable<Json>
        }
        Update: {
          description?: string | null
          group?: string
          id?: string
          key?: string
          type?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      team_leader_reports: {
        Row: {
          approver_email: string | null
          area: string
          assignment_code: string | null
          comment: string | null
          created_at: string
          id: string
          layer: string
          reporter_email: string
          reporter_name: string
          shift_date: string
          sick_calls: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approver_email?: string | null
          area: string
          assignment_code?: string | null
          comment?: string | null
          created_at?: string
          id?: string
          layer?: string
          reporter_email: string
          reporter_name: string
          shift_date: string
          sick_calls?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          approver_email?: string | null
          area?: string
          assignment_code?: string | null
          comment?: string | null
          created_at?: string
          id?: string
          layer?: string
          reporter_email?: string
          reporter_name?: string
          shift_date?: string
          sick_calls?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      vacation_caps: {
        Row: {
          area: string
          cap_pct: number
          id: string
          updated_at: string
          updated_by: string | null
          warn_pct: number
        }
        ComputedFields: never
        Insert: {
          area: string
          cap_pct?: number
          id?: string
          updated_at?: string
          updated_by?: string | null
          warn_pct?: number
        }
        Update: {
          area?: string
          cap_pct?: number
          id?: string
          updated_at?: string
          updated_by?: string | null
          warn_pct?: number
        }
        Relationships: []
      }
      vacation_change_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_reason: string | null
          id: string
          leave_request_id: string
          new_end_date: string | null
          new_start_date: string | null
          reason: string | null
          requested_by: string
          status: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_reason?: string | null
          id?: string
          leave_request_id: string
          new_end_date?: string | null
          new_start_date?: string | null
          reason?: string | null
          requested_by: string
          status?: string
          type: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_reason?: string | null
          id?: string
          leave_request_id?: string
          new_end_date?: string | null
          new_start_date?: string | null
          reason?: string | null
          requested_by?: string
          status?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacation_change_requests_leave_request_id_fkey"
            columns: ["leave_request_id"]
            isOneToOne: false
            referencedRelation: "leave_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      zone_assignments: {
        Row: {
          area: string
          assignment_no: string
          created_at: string
          id: string
          sort_order: number
          unit: string
          updated_at: string
          zone: string
        }
        ComputedFields: never
        Insert: {
          area: string
          assignment_no: string
          created_at?: string
          id?: string
          sort_order?: number
          unit: string
          updated_at?: string
          zone: string
        }
        Update: {
          area?: string
          assignment_no?: string
          created_at?: string
          id?: string
          sort_order?: number
          unit?: string
          updated_at?: string
          zone?: string
        }
        Relationships: []
      }
      zone_reference: {
        Row: {
          area: string
          assignment_no: string | null
          coverage_weekday: string | null
          coverage_weekend: string | null
          created_at: string
          extension: string | null
          id: string
          label: string | null
          pager: string | null
          role: string | null
          sort_order: number
          unit: string | null
          updated_at: string
          zone: string | null
        }
        ComputedFields: never
        Insert: {
          area: string
          assignment_no?: string | null
          coverage_weekday?: string | null
          coverage_weekend?: string | null
          created_at?: string
          extension?: string | null
          id?: string
          label?: string | null
          pager?: string | null
          role?: string | null
          sort_order?: number
          unit?: string | null
          updated_at?: string
          zone?: string | null
        }
        Update: {
          area?: string
          assignment_no?: string | null
          coverage_weekday?: string | null
          coverage_weekend?: string | null
          created_at?: string
          extension?: string | null
          id?: string
          label?: string | null
          pager?: string | null
          role?: string | null
          sort_order?: number
          unit?: string | null
          updated_at?: string
          zone?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_delete_staff: {
        Args: { _cascade?: boolean; _force?: boolean; _id: string }
        Returns: Json
      }
      apply_absence_to_shifts: {
        Args: {
          _area: string
          _dates: string[]
          _duty: Database["public"]["Enums"]["duty_type"]
          _email: string
          _name: string
          _origin: string
          _req: string
        }
        Returns: undefined
      }
      can: { Args: { _action: string; _area?: string }; Returns: boolean }
      current_email: { Args: Record<PropertyKey, never>; Returns: string }
      derive_leave_area: {
        Args: { _staff_email: string; _staff_id: string }
        Returns: string
      }
      effective_capabilities: {
        Args: { _area?: string; _staff_id: string }
        Returns: {
          capability_key: string
          until: string
          via_area: string
          via_role: string
        }[]
      }
      import_schedule_month: {
        Args: {
          _area: string
          _end: string
          _replace: boolean
          _rows: Json
          _start: string
        }
        Returns: number
      }
      import_schedule_rows: {
        Args: {
          _area: string
          _end: string
          _replace: boolean
          _rows: Json
          _start: string
        }
        Returns: Json
      }
      import_vacations_batch: {
        Args: { _approver: string; _override_reason: string; _rows: Json }
        Returns: Json
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_area_manager_of: { Args: { _area: string }; Returns: boolean }
      is_roster_member: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_supervisor_of: { Args: { _area: string }; Returns: boolean }
      my_area: { Args: Record<PropertyKey, never>; Returns: string }
      my_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["app_role"]
      }
      resolve_approver: { Args: { _area?: string }; Returns: string }
      revert_request_shifts: {
        Args: { _origin: string; _req: string }
        Returns: undefined
      }
      staff_dependents: { Args: { _id: string }; Returns: Json }
      vacation_change_deadline: {
        Args: { _start_date: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "staff" | "supervisor" | "admin" | "team_leader"
      change_status:
        | "Pending Staff"
        | "Pending Supervisor"
        | "Approved"
        | "Rejected"
      change_type: "give_ot" | "switch_area" | "switch_date"
      duty_type: "Day" | "Night" | "Off" | "Vacation" | "Sick" | "Paternity"
      leave_status: "Pending" | "Approved" | "Rejected" | "Cancelled"
      leave_type: "Vacation" | "Sick"
      ot_type: "None" | "BuiltIn" | "Additional" | "MedEvac"
      shift_type: "Morning" | "Evening" | "Night" | "Off"
      staff_response: "Pending" | "Accepted" | "Declined"
      supervisor_response: "Pending" | "Approved" | "Rejected"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["staff", "supervisor", "admin", "team_leader"],
      change_status: [
        "Pending Staff",
        "Pending Supervisor",
        "Approved",
        "Rejected",
      ],
      change_type: ["give_ot", "switch_area", "switch_date"],
      duty_type: ["Day", "Night", "Off", "Vacation", "Sick", "Paternity"],
      leave_status: ["Pending", "Approved", "Rejected", "Cancelled"],
      leave_type: ["Vacation", "Sick"],
      ot_type: ["None", "BuiltIn", "Additional", "MedEvac"],
      shift_type: ["Morning", "Evening", "Night", "Off"],
      staff_response: ["Pending", "Accepted", "Declined"],
      supervisor_response: ["Pending", "Approved", "Rejected"],
    },
  },
} as const
