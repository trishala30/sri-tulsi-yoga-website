import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

/**
 * GET /api/contact-messages
 *
 * Fetch all contact messages from the database.
 * Used by admin dashboard to display all contact form submissions.
 *
 * Query params:
 *   - limit: number (default 50)
 *   - offset: number (default 0)
 *   - status: string (optional - filter by status: new, responded, archived)
 *
 * Response: { success: boolean, messages: Array<ContactMessage>, total: number }
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get("limit") || "50")
    const offset = parseInt(searchParams.get("offset") || "0")
    const status = searchParams.get("status")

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

    // Build query
    let query = supabase
      .from("contact_messages")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })

    // Add status filter if provided
    if (status) {
      query = query.eq("status", status)
    }

    // Apply pagination
    const { data, error, count } = await query.range(offset, offset + limit - 1)

    if (error) {
      console.error("[v0] Supabase fetch error:", error)
      return NextResponse.json(
        { error: "Failed to fetch contact messages" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      messages: data,
      total: count || 0,
    })
  } catch (error) {
    console.error("[v0] Contact Messages API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch contact messages" },
      { status: 500 }
    )
  }
}
