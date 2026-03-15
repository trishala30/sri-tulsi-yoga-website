import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

/**
 * GET /api/therapy-requests
 *
 * Fetch all therapy requests from the database.
 * Used by admin dashboard to display all user submissions.
 *
 * Query params:
 *   - limit: number (default 50)
 *   - offset: number (default 0)
 *
 * Response: { success: boolean, requests: Array<TherapyRequest>, total: number }
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get("limit") || "50")
    const offset = parseInt(searchParams.get("offset") || "0")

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

    // Fetch therapy requests with pagination
    const { data, error, count } = await supabase
      .from("therapy_requests")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      console.error("[v0] Supabase fetch error:", error)
      return NextResponse.json(
        { error: "Failed to fetch therapy requests" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      requests: data,
      total: count || 0,
    })
  } catch (error) {
    console.error("[v0] Therapy Requests API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch therapy requests" },
      { status: 500 }
    )
  }
}
