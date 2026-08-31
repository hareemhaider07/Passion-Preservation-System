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
      profiles: {
        Row: {
          id: string
          email: string | null
          full_name: string | null
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          email?: string | null
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
        }
      }
      passions: {
        Row: {
          id: number
          user_id: string
          name: string
          category: string
          health: number
          status: string
          trend: string
          last_engaged_at: string | null
          created_at: string
        }
        Insert: {
          id?: number
          user_id: string
          name: string
          category: string
          health?: number
          status?: string
          trend?: string
          last_engaged_at?: string | null
          created_at?: string
        }
        Update: {
          id?: number
          user_id?: string
          name?: string
          category?: string
          health?: number
          status?: string
          trend?: string
          last_engaged_at?: string | null
          created_at?: string
        }
      }
      engagement_logs: {
        Row: {
          id: number
          passion_id: number
          user_id: string
          logged_at: string
          satisfaction_level: number
          duration_minutes: number
          notes: string | null
        }
        Insert: {
          id?: number
          passion_id: number
          user_id: string
          logged_at?: string
          satisfaction_level: number
          duration_minutes?: number
          notes?: string | null
        }
        Update: {
          id?: number
          passion_id?: number
          user_id?: string
          logged_at?: string
          satisfaction_level?: number
          duration_minutes?: number
          notes?: string | null
        }
      }
      micro_schedules: {
        Row: {
          id: number
          user_id: string
          schedule_json: Json
          generated_at: string
          is_active: boolean
        }
        Insert: {
          id?: number
          user_id: string
          schedule_json: Json
          generated_at?: string
          is_active?: boolean
        }
        Update: {
          id?: number
          user_id?: string
          schedule_json?: Json
          generated_at?: string
          is_active?: boolean
        }
      }
      identity_drift_snapshots: {
        Row: {
          id: number
          user_id: string
          week_start_date: string
          ideal_hours: number
          actual_hours: number
          gap_hours: number
          snapshot_data: Json | null
          created_at: string
        }
        Insert: {
          id?: number
          user_id: string
          week_start_date: string
          ideal_hours?: number
          actual_hours?: number
          gap_hours?: number
          snapshot_data?: Json | null
          created_at?: string
        }
        Update: {
          id?: number
          user_id?: string
          week_start_date?: string
          ideal_hours?: number
          actual_hours?: number
          gap_hours?: number
          snapshot_data?: Json | null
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
