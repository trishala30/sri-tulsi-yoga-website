import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

/**
 * POST /api/contact
 *
 * Contact Form API Endpoint
 *
 * Receives contact form submissions (name, email, phone, address, message)
 * and stores them in the Supabase database for admin review.
 *
 * Request body:
 *   - name: string (required)
 *   - email: string (required)
 *   - phone: string (required)
 *   - address: string (optional)
 *   - message: string (required)
 *
 * Response: { success: boolean, message: string, id: string }
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, address, message } = body

    // --- Input Validation ---
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Name, email, phone, and message are required" },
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

    // Insert contact message into database
    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        name,
        email,
        phone,
        address: address || null, // Optional field
        message,
        status: "new", // Default status for new messages
      })
      .select()

    if (error) {
      console.error("[v0] Supabase insert error:", error)
      return NextResponse.json(
        { error: "Failed to submit contact form to database" },
        { status: 500 }
      )
    }

    console.log("[v0] Contact message saved with ID:", data?.[0]?.id)

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! We will contact you soon.",
      id: data?.[0]?.id,
    })
  } catch (error) {
    console.error("[v0] Contact API Error:", error)
    return NextResponse.json(
      { error: "Failed to submit contact form" },
      { status: 500 }
    )
  }
}
