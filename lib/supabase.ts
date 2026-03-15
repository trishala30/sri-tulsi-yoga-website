/**
 * Supabase Client Initialization
 *
 * This utility provides Supabase client instances for both server and client-side usage.
 * The Supabase client is initialized with environment variables that must be set in .env.local
 *
 * Required Environment Variables:
 * - NEXT_PUBLIC_SUPABASE_URL: Your Supabase project URL
 * - NEXT_PUBLIC_SUPABASE_ANON_KEY: Your Supabase anonymous/public key
 *
 * Usage:
 * import { supabase } from '@/lib/supabase'
 * const { data, error } = await supabase.from('table_name').select('*')
 */

import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.warn(
    "[v0] Warning: Supabase environment variables are not set. Database operations will fail."
  )
}

/**
 * Supabase client instance
 * Use this for client-side operations and API routes
 */
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseKey || "placeholder-key"
)

/**
 * Helper function to check if Supabase is properly configured
 */
export const isSupabaseConfigured = (): boolean => {
  return !!(supabaseUrl && supabaseKey)
}

/**
 * Type definitions for database tables
 * These help with TypeScript autocomplete and type safety
 */

export interface TherapyRequest {
  id: string
  name: string
  age: number
  gender: string
  health_condition: string
  experience_level: string
  recommendation: Record<string, any>
  created_at: string
  updated_at: string
}

export interface ContactMessage {
  id: string
  name: string
  phone: string
  message: string
  status: "new" | "responded" | "archived"
  created_at: string
  updated_at: string
}

export interface YogaClass {
  id: string
  name: string
  description: string
  schedule: string
  capacity: number
  current_enrollment: number
  instructor: string
  created_at: string
  updated_at: string
}

export interface ProgressTracking {
  id: string
  user_email: string
  weight: number
  stress_level: number
  flexibility_score: number
  recorded_at: string
  created_at: string
}
