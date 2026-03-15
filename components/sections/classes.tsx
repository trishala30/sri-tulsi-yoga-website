"use client"

import { useState } from "react"
import { Clock, Users, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ClassDetailsModal } from "@/components/class-details-modal"

/**
 * Yoga Classes Section
 * 
 * Displays available yoga class types in a responsive card grid.
 * Each card shows class name, description, duration, level, and rating.
 * Clicking "Learn More" opens a modal with full details and enrollment form.
 * All enrollments are saved to Supabase.
 */

const yogaClasses = [
  {
    title: "Hatha Yoga",
    description:
      "Traditional yoga practice focusing on physical postures and breathing techniques. Perfect for building a strong foundation.",
    duration: "60 min",
    level: "All Levels",
    rating: 4.9,
    students: 120,
    icon: "🧘",
    color: "bg-primary/10",
    instructor: "Priya Sharma",
    instructorBio:
      "Certified yoga instructor with 12+ years of experience in traditional Hatha practices.",
    schedule: "Monday, Wednesday, Friday at 7:00 AM & 6:00 PM",
    pricing: "₹299/month or ₹4,999/year",
    syllabus: [
      "Basic asanas and proper alignment techniques",
      "Breathing techniques (Pranayama)",
      "Meditation and mindfulness practices",
      "Understanding the 8 limbs of yoga",
      "Flexibility and strength building",
      "Philosophy and history of yoga",
    ],
    benefits: [
      "Improved physical flexibility and strength",
      "Better posture and body alignment",
      "Reduced stress and anxiety",
      "Enhanced mental clarity and focus",
      "Better sleep quality",
      "Increased energy levels",
    ],
  },
  {
    title: "Prenatal Yoga",
    description:
      "Safe, gentle yoga designed specifically for expecting mothers. Strengthens the body and calms the mind during pregnancy.",
    duration: "45 min",
    level: "Beginner",
    rating: 4.8,
    students: 85,
    icon: "🤰",
    color: "bg-accent/60",
    instructor: "Dr. Meera Verma",
    instructorBio:
      "Certified prenatal yoga specialist and registered nurse with expertise in maternal health.",
    schedule: "Tuesday, Thursday at 10:00 AM & Saturday at 9:00 AM",
    pricing: "₹399/month or ₹5,999/year",
    syllabus: [
      "Safe modifications for each trimester",
      "Pelvic floor strengthening",
      "Pain management techniques",
      "Breathing for labor preparation",
      "Relaxation and visualization",
      "Birth ball exercises",
      "Partner-assisted poses",
    ],
    benefits: [
      "Reduced pregnancy discomfort",
      "Improved flexibility for childbirth",
      "Better breathing control during labor",
      "Stress and anxiety relief",
      "Enhanced blood circulation",
      "Improved sleep during pregnancy",
      "Preparation for postpartum recovery",
    ],
  },
  {
    title: "Postnatal Yoga",
    description:
      "Recovery-focused practice for new mothers. Rebuilds core strength, improves posture, and supports emotional healing.",
    duration: "45 min",
    level: "Beginner",
    rating: 4.7,
    students: 65,
    icon: "👶",
    color: "bg-primary/5",
    instructor: "Anjali Desai",
    instructorBio:
      "Postnatal recovery specialist with 8+ years experience helping new mothers heal and regain strength.",
    schedule: "Monday, Wednesday, Friday at 10:00 AM & 4:00 PM",
    pricing: "₹349/month or ₹5,499/year",
    syllabus: [
      "Gentle core rebuilding exercises",
      "Pelvic floor rehabilitation",
      "Postural correction",
      "Diastasis recti healing",
      "Stress-relieving practices",
      "Safe progression (weeks 6-12 postpartum)",
      "Bonding exercises with baby",
    ],
    benefits: [
      "Rebuilt core strength safely",
      "Improved posture after pregnancy",
      "Relief from back and neck pain",
      "Emotional balance and mood support",
      "Increased energy and vitality",
      "Better pelvic floor function",
      "Prevention of long-term issues",
    ],
  },
  {
    title: "Therapy Yoga",
    description:
      "Condition-specific therapeutic yoga. Personalized practices for back pain, PCOS, stress, anxiety, and more.",
    duration: "60 min",
    level: "Personalized",
    rating: 5.0,
    students: 200,
    icon: "💚",
    color: "bg-accent/40",
    instructor: "Dr. Rajesh Kumar",
    instructorBio:
      "Clinical yoga therapist and Ayurvedic doctor with 15+ years of therapeutic yoga specialization.",
    schedule: "Daily sessions available - Choose your preferred time",
    pricing: "₹499/month or ₹7,999/year",
    syllabus: [
      "Condition-specific assessments",
      "Customized asana sequences",
      "Targeted breathing practices",
      "Mudra and mantra techniques",
      "Nutritional guidance",
      "Lifestyle modifications",
      "Progress tracking and adjustments",
      "Integration of Ayurvedic principles",
    ],
    benefits: [
      "Relief from chronic conditions",
      "Reduced medication dependency",
      "Improved body awareness",
      "Long-term health transformation",
      "Holistic wellness approach",
      "Personalized treatment plan",
      "Better quality of life",
      "Prevention of future issues",
    ],
  },
]

export function ClassesSection() {
  const [selectedClass, setSelectedClass] = useState<(typeof yogaClasses)[0] | null>(null)

  return (
    <>
      <section id="classes" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
              Our Programs
            </span>
            <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              <span className="text-balance">Yoga Classes for Every Journey</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              From traditional Hatha to specialized therapy sessions, find the
              perfect class that aligns with your wellness goals.
            </p>
          </div>

          {/* Classes Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {yogaClasses.map((cls, index) => (
              <div
                key={cls.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${cls.color} text-2xl transition-transform duration-300 group-hover:scale-110`}
                >
                  {cls.icon}
                </div>

                {/* Content */}
                <h3 className="mb-2 font-serif text-xl font-bold text-foreground">
                  {cls.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {cls.description}
                </p>

                {/* Meta info */}
                <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {cls.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {cls.students}+ students
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    {cls.rating}
                  </span>
                </div>

                {/* Level badge */}
                <div className="mb-4">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {cls.level}
                  </span>
                </div>

                {/* CTA - Opens modal with full details */}
                <Button
                  onClick={() => setSelectedClass(cls)}
                  variant="ghost"
                  size="sm"
                  className="group/btn p-0 text-primary hover:bg-transparent"
                >
                  Learn More
                  <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Class Details Modal - Opens when class is selected */}
      {selectedClass && (
        <ClassDetailsModal
          classData={selectedClass}
          isOpen={!!selectedClass}
          onClose={() => setSelectedClass(null)}
        />
      )}
    </>
  )
}
