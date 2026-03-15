"use client"

import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

/**
 * Hero Section
 * - Full-viewport height with gradient background
 * - Primary call-to-action buttons: Get Therapy Plan, Join Classes
 * - Decorative background elements using CSS
 */
export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/20" />
        <div className="absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/4 rounded-full bg-accent/30 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Text Content */}
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-xs font-medium text-primary">
                Personalized Wellness
              </span>
            </div>

            <h1 className="mb-6 font-serif text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">
                Transform Your Health Through{" "}
                <span className="text-primary">Personalized Yoga Therapy</span>
              </span>
            </h1>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Smart wellness solutions designed for your body and mind. Get a
              custom therapy plan based on your unique health profile, powered by
              our intelligent assessment engine.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#therapy">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Get Therapy Plan
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <a href="#classes">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/20 text-foreground hover:bg-primary/5"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Join Classes
                </Button>
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="text-2xl font-bold text-foreground">500+</p>
                <p className="text-xs text-muted-foreground">Active Members</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">15+</p>
                <p className="text-xs text-muted-foreground">Yoga Programs</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">98%</p>
                <p className="text-xs text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right: Visual card with real image */}
          <div className="relative hidden lg:block" style={{ animationDelay: "0.2s" }}>
            <div className="animate-fade-up">
              <div className="relative mx-auto max-w-md">
                {/* Main image */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/hero-yoga.jpg"
                    alt="Yoga practitioner in a serene setting"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 450px"
                    priority
                  />
                  {/* Subtle overlay for contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
                </div>

                {/* Floating info badge */}
                <div className="absolute -bottom-4 -left-4 rounded-2xl bg-card p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    
                    
                    
                  </div>
                </div>

                {/* Floating conditions badge */}
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
