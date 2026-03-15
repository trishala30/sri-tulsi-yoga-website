"use client"

import { useState } from "react"
import { TrendingUp, Activity, Zap, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

/**
 * Progress Tracker Section
 * 
 * Allows users to input their current wellness metrics:
 *   - Weight (kg)
 *   - Stress level (1-10 scale)
 *   - Flexibility score (1-10 scale)
 * 
 * Calculates and displays a wellness summary card with:
 *   - BMI estimate (if height were provided, simplified here)
 *   - Stress category
 *   - Flexibility category
 *   - Overall wellness score
 */

interface TrackerData {
  weight: string
  stress: number
  flexibility: number
}

function getStressCategory(level: number): { label: string; color: string } {
  if (level <= 3) return { label: "Low Stress", color: "text-primary" }
  if (level <= 6) return { label: "Moderate Stress", color: "text-chart-4" }
  return { label: "High Stress", color: "text-destructive" }
}

function getFlexibilityCategory(score: number): { label: string; color: string } {
  if (score <= 3) return { label: "Needs Improvement", color: "text-destructive" }
  if (score <= 6) return { label: "Moderate", color: "text-chart-4" }
  return { label: "Excellent", color: "text-primary" }
}

function calculateWellnessScore(stress: number, flexibility: number): number {
  // Wellness score: lower stress = better, higher flexibility = better
  // Formula: ((10 - stress) + flexibility) / 20 * 100
  const score = Math.round(((10 - stress + flexibility) / 20) * 100)
  return Math.max(0, Math.min(100, score))
}

export function ProgressTracker() {
  const [data, setData] = useState<TrackerData>({
    weight: "",
    stress: 5,
    flexibility: 5,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!data.weight) return
    setSubmitted(true)
  }

  const stressInfo = getStressCategory(data.stress)
  const flexInfo = getFlexibilityCategory(data.flexibility)
  const wellnessScore = calculateWellnessScore(data.stress, data.flexibility)

  return (
    <section id="tracker" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            Track Progress
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Your Wellness Dashboard</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Input your current metrics to see a personalized wellness summary
            and track your yoga therapy progress over time.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
          >
            <h3 className="mb-6 font-serif text-xl font-bold text-foreground">
              Enter Your Metrics
            </h3>

            {/* Weight */}
            <div className="mb-6 flex flex-col gap-2">
              <Label htmlFor="weight" className="text-sm font-medium text-foreground">
                Weight (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                placeholder="e.g., 65"
                min={20}
                max={200}
                value={data.weight}
                onChange={(e) => setData({ ...data, weight: e.target.value })}
                required
                className="bg-background"
              />
            </div>

            {/* Stress Level */}
            <div className="mb-6 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-foreground">
                  Stress Level
                </Label>
                <span className={`text-sm font-bold ${stressInfo.color}`}>
                  {data.stress}/10 &middot; {stressInfo.label}
                </span>
              </div>
              <Slider
                value={[data.stress]}
                onValueChange={(val) => setData({ ...data, stress: val[0] })}
                min={1}
                max={10}
                step={1}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Calm</span>
                <span>Extremely Stressed</span>
              </div>
            </div>

            {/* Flexibility Score */}
            <div className="mb-8 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-foreground">
                  Flexibility Score
                </Label>
                <span className={`text-sm font-bold ${flexInfo.color}`}>
                  {data.flexibility}/10 &middot; {flexInfo.label}
                </span>
              </div>
              <Slider
                value={[data.flexibility]}
                onValueChange={(val) =>
                  setData({ ...data, flexibility: val[0] })
                }
                min={1}
                max={10}
                step={1}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Very Stiff</span>
                <span>Very Flexible</span>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Calculate Summary
            </Button>
          </form>

          {/* Summary Card */}
          <div
            className={`rounded-2xl border-2 bg-card p-6 shadow-sm transition-all md:p-8 ${
              submitted
                ? "border-primary/30"
                : "border-border"
            }`}
          >
            <h3 className="mb-6 font-serif text-xl font-bold text-foreground">
              Wellness Summary
            </h3>

            {!submitted ? (
              <div className="flex h-64 flex-col items-center justify-center text-center">
                <BarChart3 className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <p className="text-sm text-muted-foreground">
                  Fill in your metrics and click calculate to see your wellness
                  summary.
                </p>
              </div>
            ) : (
              <div className="animate-fade-up flex flex-col gap-6">
                {/* Wellness Score */}
                <div className="flex flex-col items-center rounded-2xl bg-primary/5 p-6 text-center">
                  <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Overall Wellness Score
                  </p>
                  <p className="font-serif text-5xl font-bold text-primary">
                    {wellnessScore}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">out of 100</p>
                  <div className="mt-3 h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-primary/10">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: `${wellnessScore}%` }}
                    />
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-background p-4 text-center">
                    <TrendingUp className="mx-auto mb-2 h-5 w-5 text-primary" />
                    <p className="text-lg font-bold text-foreground">{data.weight} kg</p>
                    <p className="text-xs text-muted-foreground">Weight</p>
                  </div>
                  <div className="rounded-xl bg-background p-4 text-center">
                    <Activity className="mx-auto mb-2 h-5 w-5 text-chart-4" />
                    <p className="text-lg font-bold text-foreground">{data.stress}/10</p>
                    <p className="text-xs text-muted-foreground">Stress</p>
                  </div>
                  <div className="rounded-xl bg-background p-4 text-center">
                    <Zap className="mx-auto mb-2 h-5 w-5 text-chart-2" />
                    <p className="text-lg font-bold text-foreground">{data.flexibility}/10</p>
                    <p className="text-xs text-muted-foreground">Flexibility</p>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                  <p className="text-sm font-medium text-foreground">
                    {wellnessScore >= 70
                      ? "Great progress! Keep up your yoga practice to maintain these results."
                      : wellnessScore >= 40
                        ? "You are on track. Regular therapy sessions can help improve your score further."
                        : "Consider starting with our beginner therapy plan. Small consistent steps lead to big changes."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
