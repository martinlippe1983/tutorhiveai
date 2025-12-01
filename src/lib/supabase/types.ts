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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ai_model_configs: {
        Row: {
          created_at: string | null
          evaluation_metrics: Json | null
          fine_tuning_dataset: string | null
          id: string
          last_retrained_at: string | null
          model_name: string
          pedagogical_style: string | null
          safety_parameters: Json | null
          version: string
        }
        Insert: {
          created_at?: string | null
          evaluation_metrics?: Json | null
          fine_tuning_dataset?: string | null
          id?: string
          last_retrained_at?: string | null
          model_name: string
          pedagogical_style?: string | null
          safety_parameters?: Json | null
          version: string
        }
        Update: {
          created_at?: string | null
          evaluation_metrics?: Json | null
          fine_tuning_dataset?: string | null
          id?: string
          last_retrained_at?: string | null
          model_name?: string
          pedagogical_style?: string | null
          safety_parameters?: Json | null
          version?: string
        }
        Relationships: []
      }
      ai_recommendations: {
        Row: {
          accepted_by: string | null
          confidence: number | null
          created_at: string | null
          id: string
          implemented_session_id: string | null
          learner_id: string
          objective_id: string | null
          recommendation_type: string
          resource_id: string | null
          source_assessment_id: string | null
          source_session_id: string | null
          status: string | null
          text: string
          updated_at: string | null
        }
        Insert: {
          accepted_by?: string | null
          confidence?: number | null
          created_at?: string | null
          id?: string
          implemented_session_id?: string | null
          learner_id: string
          objective_id?: string | null
          recommendation_type: string
          resource_id?: string | null
          source_assessment_id?: string | null
          source_session_id?: string | null
          status?: string | null
          text: string
          updated_at?: string | null
        }
        Update: {
          accepted_by?: string | null
          confidence?: number | null
          created_at?: string | null
          id?: string
          implemented_session_id?: string | null
          learner_id?: string
          objective_id?: string | null
          recommendation_type?: string
          resource_id?: string | null
          source_assessment_id?: string | null
          source_session_id?: string | null
          status?: string | null
          text?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_recommendations_implemented_session_id_fkey"
            columns: ["implemented_session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_recommendations_learner_id_fkey"
            columns: ["learner_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_recommendations_objective_id_fkey"
            columns: ["objective_id"]
            isOneToOne: false
            referencedRelation: "learning_objectives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_recommendations_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_recommendations_source_assessment_id_fkey"
            columns: ["source_assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_recommendations_source_session_id_fkey"
            columns: ["source_session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_tutor_instances: {
        Row: {
          accuracy_score: number | null
          average_engagement_score: number | null
          base_tutor_id: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          learner_id: string | null
          model_config_id: string | null
          persona_name: string | null
        }
        Insert: {
          accuracy_score?: number | null
          average_engagement_score?: number | null
          base_tutor_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          learner_id?: string | null
          model_config_id?: string | null
          persona_name?: string | null
        }
        Update: {
          accuracy_score?: number | null
          average_engagement_score?: number | null
          base_tutor_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          learner_id?: string | null
          model_config_id?: string | null
          persona_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_tutor_instances_base_tutor_id_fkey"
            columns: ["base_tutor_id"]
            isOneToOne: false
            referencedRelation: "tutors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_tutor_instances_learner_id_fkey"
            columns: ["learner_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_tutor_instances_model_config_id_fkey"
            columns: ["model_config_id"]
            isOneToOne: false
            referencedRelation: "ai_model_configs"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          ai_confidence_index: number | null
          assessment_type: string
          confidence_level: string | null
          created_at: string | null
          id: string
          learner_id: string
          max_score: number | null
          misconceptions: string | null
          objective_id: string | null
          score: number | null
          session_id: string | null
          subject: string | null
        }
        Insert: {
          ai_confidence_index?: number | null
          assessment_type: string
          confidence_level?: string | null
          created_at?: string | null
          id?: string
          learner_id: string
          max_score?: number | null
          misconceptions?: string | null
          objective_id?: string | null
          score?: number | null
          session_id?: string | null
          subject?: string | null
        }
        Update: {
          ai_confidence_index?: number | null
          assessment_type?: string
          confidence_level?: string | null
          created_at?: string | null
          id?: string
          learner_id?: string
          max_score?: number | null
          misconceptions?: string | null
          objective_id?: string | null
          score?: number | null
          session_id?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assessments_learner_id_fkey"
            columns: ["learner_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_objective_id_fkey"
            columns: ["objective_id"]
            isOneToOne: false
            referencedRelation: "learning_objectives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      children: {
        Row: {
          active_flag: boolean | null
          created_at: string | null
          date_of_birth: string | null
          eal_status: string | null
          id: string
          key_stage: string | null
          name: string
          parent_id: string | null
          preferred_learning_style: string | null
          sen_status: string | null
          updated_at: string | null
          user_id: string
          voice_enabled: boolean | null
          year_group: string | null
        }
        Insert: {
          active_flag?: boolean | null
          created_at?: string | null
          date_of_birth?: string | null
          eal_status?: string | null
          id?: string
          key_stage?: string | null
          name: string
          parent_id?: string | null
          preferred_learning_style?: string | null
          sen_status?: string | null
          updated_at?: string | null
          user_id: string
          voice_enabled?: boolean | null
          year_group?: string | null
        }
        Update: {
          active_flag?: boolean | null
          created_at?: string | null
          date_of_birth?: string | null
          eal_status?: string | null
          id?: string
          key_stage?: string | null
          name?: string
          parent_id?: string | null
          preferred_learning_style?: string | null
          sen_status?: string | null
          updated_at?: string | null
          user_id?: string
          voice_enabled?: boolean | null
          year_group?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "children_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "parents"
            referencedColumns: ["id"]
          },
        ]
      }
      engagement_events: {
        Row: {
          ai_response_time_ms: number | null
          attention_flag: boolean | null
          cognitive_load_score: number | null
          created_at: string | null
          duration_ms: number | null
          emotion_detected: string | null
          event_type: string
          id: string
          learner_id: string
          occurred_at: string
          payload: Json | null
          session_id: string
          speech_confidence: number | null
        }
        Insert: {
          ai_response_time_ms?: number | null
          attention_flag?: boolean | null
          cognitive_load_score?: number | null
          created_at?: string | null
          duration_ms?: number | null
          emotion_detected?: string | null
          event_type: string
          id?: string
          learner_id: string
          occurred_at: string
          payload?: Json | null
          session_id: string
          speech_confidence?: number | null
        }
        Update: {
          ai_response_time_ms?: number | null
          attention_flag?: boolean | null
          cognitive_load_score?: number | null
          created_at?: string | null
          duration_ms?: number | null
          emotion_detected?: string | null
          event_type?: string
          id?: string
          learner_id?: string
          occurred_at?: string
          payload?: Json | null
          session_id?: string
          speech_confidence?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "engagement_events_learner_id_fkey"
            columns: ["learner_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_events_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      engagement_metrics: {
        Row: {
          completion_rate: number | null
          engagement_score: number | null
          focus_duration_secs: number | null
          generated_at: string | null
          hint_requests_count: number | null
          id: string
          idle_time_secs: number | null
          learner_id: string
          session_id: string
        }
        Insert: {
          completion_rate?: number | null
          engagement_score?: number | null
          focus_duration_secs?: number | null
          generated_at?: string | null
          hint_requests_count?: number | null
          id?: string
          idle_time_secs?: number | null
          learner_id: string
          session_id: string
        }
        Update: {
          completion_rate?: number | null
          engagement_score?: number | null
          focus_duration_secs?: number | null
          generated_at?: string | null
          hint_requests_count?: number | null
          id?: string
          idle_time_secs?: number | null
          learner_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "engagement_metrics_learner_id_fkey"
            columns: ["learner_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_metrics_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_objectives: {
        Row: {
          code: string | null
          created_at: string | null
          created_by: string | null
          curriculum_area: string
          description: string | null
          difficulty_level: number
          id: string
          is_active: boolean | null
          ks_stage: string
          objective_text: string
          state: string
          tags: string[] | null
          updated_at: string | null
          updated_by: string | null
          version: number
        }
        Insert: {
          code?: string | null
          created_at?: string | null
          created_by?: string | null
          curriculum_area: string
          description?: string | null
          difficulty_level?: number
          id?: string
          is_active?: boolean | null
          ks_stage?: string
          objective_text: string
          state?: string
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
          version?: number
        }
        Update: {
          code?: string | null
          created_at?: string | null
          created_by?: string | null
          curriculum_area?: string
          description?: string | null
          difficulty_level?: number
          id?: string
          is_active?: boolean | null
          ks_stage?: string
          objective_text?: string
          state?: string
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
          version?: number
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          modality: string | null
          role: string
          session_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          modality?: string | null
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          modality?: string | null
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      parents: {
        Row: {
          communication_preference: string | null
          consent_date: string | null
          consent_status: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          communication_preference?: string | null
          consent_date?: string | null
          consent_status?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          communication_preference?: string | null
          consent_date?: string | null
          consent_status?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          id: string
          is_admin: boolean
          plan: string | null
        }
        Insert: {
          created_at?: string | null
          id: string
          is_admin?: boolean
          plan?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_admin?: boolean
          plan?: string | null
        }
        Relationships: []
      }
      progress_reports: {
        Row: {
          assessment_trend: Json | null
          created_by: string | null
          curriculum_coverage: Json | null
          engagement_trend: Json | null
          generated_at: string | null
          id: string
          learner_id: string
          period_end: string
          period_start: string
          recommendations_included: boolean | null
          summary_text: string | null
        }
        Insert: {
          assessment_trend?: Json | null
          created_by?: string | null
          curriculum_coverage?: Json | null
          engagement_trend?: Json | null
          generated_at?: string | null
          id?: string
          learner_id: string
          period_end: string
          period_start: string
          recommendations_included?: boolean | null
          summary_text?: string | null
        }
        Update: {
          assessment_trend?: Json | null
          created_by?: string | null
          curriculum_coverage?: Json | null
          engagement_trend?: Json | null
          generated_at?: string | null
          id?: string
          learner_id?: string
          period_end?: string
          period_start?: string
          recommendations_included?: boolean | null
          summary_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "progress_reports_learner_id_fkey"
            columns: ["learner_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
        ]
      }
      resources: {
        Row: {
          created_at: string | null
          curriculum_tags: Json | null
          difficulty_level: number | null
          id: string
          is_active: boolean | null
          title: string
          type: string | null
          updated_at: string | null
          url_or_path: string | null
        }
        Insert: {
          created_at?: string | null
          curriculum_tags?: Json | null
          difficulty_level?: number | null
          id?: string
          is_active?: boolean | null
          title: string
          type?: string | null
          updated_at?: string | null
          url_or_path?: string | null
        }
        Update: {
          created_at?: string | null
          curriculum_tags?: Json | null
          difficulty_level?: number | null
          id?: string
          is_active?: boolean | null
          title?: string
          type?: string | null
          updated_at?: string | null
          url_or_path?: string | null
        }
        Relationships: []
      }
      scores: {
        Row: {
          child_id: string
          created_at: string | null
          id: string
          score: number | null
          topic: string | null
          total: number | null
          tutor_id: string | null
        }
        Insert: {
          child_id: string
          created_at?: string | null
          id?: string
          score?: number | null
          topic?: string | null
          total?: number | null
          tutor_id?: string | null
        }
        Update: {
          child_id?: string
          created_at?: string | null
          id?: string
          score?: number | null
          topic?: string | null
          total?: number | null
          tutor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scores_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scores_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutors"
            referencedColumns: ["id"]
          },
        ]
      }
      session_objectives: {
        Row: {
          objective_id: string
          session_id: string
        }
        Insert: {
          objective_id: string
          session_id: string
        }
        Update: {
          objective_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "session_objectives_objective_id_fkey"
            columns: ["objective_id"]
            isOneToOne: false
            referencedRelation: "learning_objectives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_objectives_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      sessions: {
        Row: {
          ai_tutor_instance_id: string | null
          attendance_status: string | null
          child_id: string
          created_at: string | null
          end_time: string | null
          engagement_summary: Json | null
          id: string
          recording_url: string | null
          session_feedback: string | null
          start_time: string | null
          transcript_url: string | null
          tutor_id: string
          updated_at: string | null
        }
        Insert: {
          ai_tutor_instance_id?: string | null
          attendance_status?: string | null
          child_id: string
          created_at?: string | null
          end_time?: string | null
          engagement_summary?: Json | null
          id?: string
          recording_url?: string | null
          session_feedback?: string | null
          start_time?: string | null
          transcript_url?: string | null
          tutor_id: string
          updated_at?: string | null
        }
        Update: {
          ai_tutor_instance_id?: string | null
          attendance_status?: string | null
          child_id?: string
          created_at?: string | null
          end_time?: string | null
          engagement_summary?: Json | null
          id?: string
          recording_url?: string | null
          session_feedback?: string | null
          start_time?: string | null
          transcript_url?: string | null
          tutor_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sessions_ai_tutor_instance_id_fkey"
            columns: ["ai_tutor_instance_id"]
            isOneToOne: false
            referencedRelation: "ai_tutor_instances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutors"
            referencedColumns: ["id"]
          },
        ]
      }
      summaries: {
        Row: {
          child_id: string
          created_at: string | null
          id: string
          summary_text: string
          week_start: string
        }
        Insert: {
          child_id: string
          created_at?: string | null
          id?: string
          summary_text: string
          week_start: string
        }
        Update: {
          child_id?: string
          created_at?: string | null
          id?: string
          summary_text?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "summaries_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
        ]
      }
      tutors: {
        Row: {
          created_at: string | null
          id: string
          key_stage: string
          name: string
          subject: string
          system_prompt: string
        }
        Insert: {
          created_at?: string | null
          id: string
          key_stage: string
          name: string
          subject: string
          system_prompt: string
        }
        Update: {
          created_at?: string | null
          id?: string
          key_stage?: string
          name?: string
          subject?: string
          system_prompt?: string
        }
        Relationships: []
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
    Enums: {},
  },
} as const
