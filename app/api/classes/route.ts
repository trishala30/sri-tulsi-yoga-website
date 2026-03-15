import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

/**
 * GET /api/classes
 *
 * Fetch all yoga classes from the database.
 *
 * Response: { success: boolean, classes: Array<YogaClass> }
 */
export async function GET(request: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      console.error("[v0] Supabase credentials missing")
      return NextResponse.json(
        { error: "Database configuration error" },
        { status: 500 }
      )
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    // Fetch all yoga classes
    const { data, error } = await supabase
      .from("yoga_classes")
      .select("*")
      .order("created_at", { ascending: true })

    if (error) {
      console.error("[v0] Supabase fetch error:", error)
      return NextResponse.json(
        { error: "Failed to fetch classes" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      classes: data,
    })
  } catch (error) {
    console.error("[v0] Classes API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch classes" },
      { status: 500 }
    )
  }
}
