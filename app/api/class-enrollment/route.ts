import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

/**
 * POST /api/class-enrollment
 *
 * Class Enrollment API Endpoint
 *
 * Receives class enrollment form submissions (name, email, phone, message, class_name)
 * and stores them in the Supabase database.
 *
 * Request body:
 *   - name: string (required)
 *   - email: string (required)
 *   - phone: string (required)
 *   - class_name: string (required)
 *   - message: string (optional)
 *
 * Response: { success: boolean, message: string, id: string }
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, class_name, message } = body

    // --- Input Validation ---
    if (!name || !email || !phone || !class_name) {
      return NextResponse.json(
        { error: "Name, email, phone, and class_name are required" },
        { status: 400 }
      )
    }

    // Basic phone validation
    if (phone.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid phone number" },
        { status: 400 }
      )
    }

    // Basic email validation
    if (!email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      )
    }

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

    // Insert class enrollment into database
    const { data, error } = await supabase
      .from("class_enrollments")
      .insert({
        name,
        email,
        phone,
        class_name,
        message: message || null, // Optional field
        status: "pending", // Default status for new enrollments
      })
      .select()

    if (error) {
      console.error("[v0] Supabase insert error:", error)
      return NextResponse.json(
        { error: "Failed to submit enrollment to database" },
        { status: 500 }
      )
    }

    console.log("[v0] Class enrollment saved with ID:", data?.[0]?.id)

    return NextResponse.json({
      success: true,
      message: "Enrollment successful! We will contact you with class details soon.",
      id: data?.[0]?.id,
    })
  } catch (error) {
    console.error("[v0] Class Enrollment API Error:", error)
    return NextResponse.json(
      { error: "Failed to submit class enrollment" },
      { status: 500 }
    )
  }
}
