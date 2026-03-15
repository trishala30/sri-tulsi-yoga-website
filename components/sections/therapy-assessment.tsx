"use client"

import { useState } from "react"
import { Send, Loader2, CheckCircle2, Clock, AlertTriangle, Dumbbell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { TherapyPlan } from "@/lib/therapy-data"

/**
 * Therapy Assessment Section
 * 
 * A dynamic form that collects user health data and sends it to the
 * /api/therapy backend route. The API uses rule-based logic to return
 * a personalized yoga therapy plan, which is displayed in a styled
 * recommendation card below the form.
 */

// Health conditions dropdown options
const healthConditions = [
  { value: "back_pain", label: "Back Pain" },
  { value: "pcos", label: "PCOS" },
  { value: "stress", label: "Stress" },
  { value: "anxiety", label: "Anxiety" },
  { value: "obesity", label: "Obesity" },
  { value: "pregnancy", label: "Pregnancy" },
]

// Experience level options
const experienceLevels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
]

interface FormData {
  name: string
  age: string
  gender: string
  condition: string
  level: string
}

export function TherapyAssessment() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    gender: "",
    condition: "",
    level: "",
  })
  const [loading, setLoading] = useState(false)
  const [plan, setPlan] = useState<TherapyPlan | null>(null)
  const [error, setError] = useState<string | null>(null)

  /**
   * handleSubmit - Sends form data to the therapy API
   * and updates state with the returned therapy plan.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setPlan(null)

    try {
      const response = await fetch("/api/therapy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Something went wrong")
        return
      }

      setPlan(data.plan)
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="therapy" className="bg-muted/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            Smart Assessment
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Get Your Personalized Therapy Plan</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Fill in your details below and our intelligent recommendation engine
            will create a custom yoga therapy plan tailored to your needs.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          {/* Assessment Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="name" className="text-sm font-medium text-foreground">
                  Full Name
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="bg-background"
                />
              </div>

              {/* Age */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="age" className="text-sm font-medium text-foreground">
                  Age
                </Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Your age"
                  min={10}
                  max={100}
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  required
                  className="bg-background"
                />
              </div>

              {/* Gender */}
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium text-foreground">Gender</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) =>
                    setFormData({ ...formData, gender: value })
                  }
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Health Condition */}
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium text-foreground">
                  Health Condition
                </Label>
                <Select
                  value={formData.condition}
                  onValueChange={(value) =>
                    setFormData({ ...formData, condition: value })
                  }
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {healthConditions.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Experience Level */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <Label className="text-sm font-medium text-foreground">
                  Experience Level
                </Label>
                <div className="grid grid-cols-3 gap-3">
                  {experienceLevels.map((lvl) => (
                    <button
                      type="button"
                      key={lvl.value}
                      onClick={() =>
                        setFormData({ ...formData, level: lvl.value })
                      }
                      className={`rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all ${
                        formData.level === lvl.value
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="mt-6">
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 md:w-auto"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Plan...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Get My Therapy Plan
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* ============================
              THERAPY RECOMMENDATION CARD
              ============================ */}
          {plan && (
            <div className="animate-fade-up mt-8 overflow-hidden rounded-2xl border-2 border-primary/20 bg-card shadow-lg">
              {/* Card Header */}
              <div className="bg-primary px-6 py-6 text-primary-foreground md:px-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl font-bold">
                      {plan.title}
                    </h3>
                    <p className="mt-1 text-sm text-primary-foreground/80">
                      Personalized plan for {formData.name} &middot;{" "}
                      {plan.condition}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                {/* Description */}
                <p className="mb-6 leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>

                {/* Quick Stats */}
                <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                  <div className="rounded-xl bg-primary/5 p-4">
                    <Clock className="mb-2 h-5 w-5 text-primary" />
                    <p className="text-xs text-muted-foreground">Session Duration</p>
                    <p className="text-lg font-bold text-foreground">{plan.totalDuration}</p>
                  </div>
                  <div className="rounded-xl bg-primary/5 p-4">
                    <Dumbbell className="mb-2 h-5 w-5 text-primary" />
                    <p className="text-xs text-muted-foreground">Frequency</p>
                    <p className="text-lg font-bold text-foreground">{plan.weeklySchedule}</p>
                  </div>
                  <div className="col-span-2 rounded-xl bg-primary/5 p-4 md:col-span-1">
                    <CheckCircle2 className="mb-2 h-5 w-5 text-primary" />
                    <p className="text-xs text-muted-foreground">Total Poses</p>
                    <p className="text-lg font-bold text-foreground">{plan.poses.length} poses</p>
                  </div>
                </div>

                {/* Yoga Poses */}
                <h4 className="mb-4 font-serif text-lg font-bold text-foreground">
                  Recommended Yoga Poses
                </h4>
                <div className="mb-8 flex flex-col gap-3">
                  {plan.poses.map((pose, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 rounded-xl border border-border bg-background p-4"
                    >
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h5 className="font-medium text-foreground">
                            {pose.name}
                          </h5>
                          <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                            {pose.duration}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {pose.benefit}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Breathing Exercises */}
                <h4 className="mb-4 font-serif text-lg font-bold text-foreground">
                  Breathing Exercises
                </h4>
                <div className="mb-8 grid gap-3 md:grid-cols-2">
                  {plan.breathingExercises.map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
                    >
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">
                        B{i + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{ex.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {ex.duration}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Precautions */}
                <h4 className="mb-4 font-serif text-lg font-bold text-foreground">
                  Precautions
                </h4>
                <div className="flex flex-col gap-2">
                  {plan.precautions.map((prec, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-chart-4" />
                      <span className="text-muted-foreground">{prec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
