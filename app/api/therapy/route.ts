import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import {
  getTherapyPlan,
  type HealthCondition,
  type ExperienceLevel,
} from "@/lib/therapy-data"

/**
 * POST /api/therapy
 *
 * Therapy Recommendation API Endpoint
 *
 * Accepts user health profile, generates a personalized yoga therapy plan,
 * and saves the request to Supabase database.
 *
 * Request body:
 *   - name: string
 *   - age: number
 *   - gender: string
 *   - condition: HealthCondition
 *   - level: ExperienceLevel
 *
 * Response: { success: boolean, user: {...}, plan: {...}, id: string }
 *
 * The rule-based recommendation engine generates customized poses and duration
 * based on health condition and experience level. Results are persisted in Supabase.
 */

const validConditions: HealthCondition[] = [
  "back_pain",
  "pcos",
  "stress",
  "anxiety",
  "obesity",
  "pregnancy",
]

const validLevels: ExperienceLevel[] = ["beginner", "intermediate", "advanced"]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, age, gender, condition, level } = body

    // --- Input Validation ---
    if (!name || !age || !gender || !condition || !level) {
      return NextResponse.json(
        { error: "All fields are required: name, age, gender, condition, level" },
        { status: 400 }
      )
    }

    if (!validConditions.includes(condition)) {
      return NextResponse.json(
        { error: `Invalid condition. Must be one of: ${validConditions.join(", ")}` },
        { status: 400 }
      )
    }

    if (!validLevels.includes(level)) {
      return NextResponse.json(
        { error: `Invalid level. Must be one of: ${validLevels.join(", ")}` },
        { status: 400 }
      )
    }

    // --- Generate personalized therapy plan ---
    const plan = getTherapyPlan(condition, level)

    // --- Supabase Database Integration ---
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      console.error("[v0] Supabase credentials missing in environment variables")
      return NextResponse.json(
        { error: "Database configuration error" },
        { status: 500 }
      )
    }

    // Initialize Supabase client
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Insert therapy request into database
    const { data, error } = await supabase
      .from("therapy_requests")
      .insert({
        name,
        age: parseInt(age),
        gender,
        health_condition: condition,
        experience_level: level,
        recommendation: plan,
      })
      .select()

    if (error) {
      console.error("[v0] Supabase insert error:", error)
      return NextResponse.json(
        { error: "Failed to save therapy request to database" },
        { status: 500 }
      )
    }

    console.log("[v0] Therapy request saved with ID:", data?.[0]?.id)

    return NextResponse.json({
      success: true,
      user: { name, age, gender, condition, level },
      plan,
      id: data?.[0]?.id,
    })
  } catch (error) {
    console.error("[v0] Therapy API Error:", error)
    return NextResponse.json(
      { error: "Failed to process therapy request" },
      { status: 500 }
    )
  }
}
