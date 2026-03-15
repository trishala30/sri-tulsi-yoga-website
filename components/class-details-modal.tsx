"use client"

import { useState } from "react"
import {
  X,
  Clock,
  Users,
  Star,
  CheckCircle2,
  Send,
  Loader2,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

/**
 * Class Details Modal Component
 *
 * Displays detailed information about a yoga class and includes
 * an enrollment form that saves to Supabase.
 * Features:
 * - Class description, syllabus, and instructor info
 * - Enrollment form (name, email, phone)
 * - Success/error handling
 */

interface ClassDetails {
  title: string
  icon: string
  description: string
  duration: string
  level: string
  rating: number
  students: number
  instructor: string
  instructorBio: string
  syllabus: string[]
  benefits: string[]
  schedule: string
  pricing: string
  color: string
}

interface ClassDetailsModalProps {
  classData: ClassDetails
  isOpen: boolean
  onClose: () => void
}

export function ClassDetailsModal({
  classData,
  isOpen,
  onClose,
}: ClassDetailsModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Save class enrollment to Supabase via API
      const response = await fetch("/api/class-enrollment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          class_name: classData.title,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Failed to enroll")
        return
      }

      setSuccess(true)
      setFormData({ name: "", email: "", phone: "", message: "" })
      // Close modal after 2 seconds
      setTimeout(onClose, 2000)
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 right-0 z-10 float-right m-4 flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-muted/80"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="mb-6 flex items-start gap-4">
            <div
              className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl ${classData.color} text-3xl`}
            >
              {classData.icon}
            </div>
            <div className="flex-1">
              <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                {classData.title}
              </h2>
              <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {classData.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  {classData.rating} ({classData.students}+ students)
                </span>
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {classData.level}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8 border-b border-border pb-8">
            <p className="mb-4 text-base leading-relaxed text-muted-foreground">
              {classData.description}
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>Schedule:</strong> {classData.schedule}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              <strong>Pricing:</strong> {classData.pricing}
            </p>
          </div>

          {/* Instructor */}
          <div className="mb-8 border-b border-border pb-8">
            <h3 className="mb-3 font-serif text-lg font-bold text-foreground">
              Your Instructor
            </h3>
            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg">
                🧑‍🏫
              </div>
              <div>
                <p className="font-medium text-foreground">{classData.instructor}</p>
                <p className="text-sm text-muted-foreground">
                  {classData.instructorBio}
                </p>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-8 border-b border-border pb-8">
            <h3 className="mb-3 font-serif text-lg font-bold text-foreground">
              Benefits
            </h3>
            <div className="flex flex-col gap-2">
              {classData.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="text-sm text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus */}
          <div className="mb-8 border-b border-border pb-8">
            <h3 className="mb-3 font-serif text-lg font-bold text-foreground">
              What You'll Learn
            </h3>
            <ol className="flex flex-col gap-2">
              {classData.syllabus.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Enrollment Form */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold text-foreground">
              Enroll Now
            </h3>

            {success ? (
              <div className="flex flex-col items-center rounded-lg bg-primary/5 py-8 text-center">
                <CheckCircle2 className="mb-4 h-12 w-12 text-primary" />
                <h4 className="font-serif text-lg font-bold text-foreground">
                  Enrollment Successful!
                </h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  We'll contact you soon with class details and next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="enroll-name" className="text-sm font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="enroll-name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="bg-background"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="enroll-email" className="text-sm font-medium">
                      Email
                    </Label>
                    <Input
                      id="enroll-email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="enroll-phone" className="text-sm font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="enroll-phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                    className="bg-background"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="enroll-message" className="text-sm font-medium">
                    Special Requests (Optional)
                  </Label>
                  <Textarea
                    id="enroll-message"
                    placeholder="Any questions or special needs?"
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="bg-background"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" />
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enrolling...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Enroll for {classData.title}
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
