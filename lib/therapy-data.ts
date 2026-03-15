/**
 * Therapy Recommendation Data
 * 
 * This file contains the rule-based logic data for generating
 * personalized yoga therapy plans. Each condition maps to specific
 * yoga poses, breathing exercises, and duration recommendations.
 * 
 * In a production system, this could be replaced with a database
 * or ML model. For this project, we use structured if-else logic.
 */

export interface TherapyPlan {
  condition: string
  title: string
  description: string
  poses: { name: string; duration: string; benefit: string }[]
  breathingExercises: { name: string; duration: string }[]
  weeklySchedule: string
  totalDuration: string
  precautions: string[]
}

export type HealthCondition =
  | "back_pain"
  | "pcos"
  | "stress"
  | "anxiety"
  | "obesity"
  | "pregnancy"

export type ExperienceLevel = "beginner" | "intermediate" | "advanced"

/**
 * getTherapyPlan - Rule-Based Recommendation Engine
 * 
 * Uses if-else conditions to return personalized yoga therapy plans.
 * Takes the user's health condition and experience level to customize
 * the difficulty and poses returned.
 */
export function getTherapyPlan(
  condition: HealthCondition,
  level: ExperienceLevel
): TherapyPlan {
  // Adjust duration multiplier based on experience level
  const durationMultiplier =
    level === "beginner" ? 1 : level === "intermediate" ? 1.5 : 2

  const formatDuration = (baseMinutes: number) =>
    `${Math.round(baseMinutes * durationMultiplier)} min`

  // Rule-based therapy plans for each condition
  if (condition === "back_pain") {
    return {
      condition: "Back Pain",
      title: "Spinal Health & Back Pain Relief",
      description:
        "This plan focuses on strengthening the core, improving spinal flexibility, and relieving chronic back tension through gentle yet effective yoga poses.",
      poses: [
        {
          name: "Cat-Cow Stretch (Marjaryasana-Bitilasana)",
          duration: formatDuration(5),
          benefit: "Improves spinal flexibility and relieves tension",
        },
        {
          name: "Child's Pose (Balasana)",
          duration: formatDuration(5),
          benefit: "Gently stretches the lower back and hips",
        },
        {
          name: "Cobra Pose (Bhujangasana)",
          duration: formatDuration(3),
          benefit: "Strengthens the spine and opens the chest",
        },
        {
          name: "Bridge Pose (Setu Bandhasana)",
          duration: formatDuration(5),
          benefit: "Strengthens back muscles and glutes",
        },
        {
          name: "Supine Twist (Supta Matsyendrasana)",
          duration: formatDuration(5),
          benefit: "Releases lower back tension and improves mobility",
        },
      ],
      breathingExercises: [
        { name: "Diaphragmatic Breathing", duration: formatDuration(5) },
        { name: "Alternate Nostril Breathing (Nadi Shodhana)", duration: formatDuration(5) },
      ],
      weeklySchedule: level === "beginner" ? "3 days/week" : level === "intermediate" ? "4-5 days/week" : "6 days/week",
      totalDuration: formatDuration(30),
      precautions: [
        "Avoid deep forward bends if pain is acute",
        "Do not push through sharp pain",
        "Consult a doctor if pain persists beyond 2 weeks",
      ],
    }
  }

  if (condition === "pcos") {
    return {
      condition: "PCOS",
      title: "Hormone-Balancing Yoga for PCOS",
      description:
        "Designed to regulate hormones, improve metabolism, and reduce insulin resistance through a combination of strength-building and restorative poses.",
      poses: [
        {
          name: "Butterfly Pose (Baddha Konasana)",
          duration: formatDuration(5),
          benefit: "Stimulates ovaries and improves pelvic circulation",
        },
        {
          name: "Reclining Bound Angle (Supta Baddha Konasana)",
          duration: formatDuration(7),
          benefit: "Opens hips and calms the nervous system",
        },
        {
          name: "Boat Pose (Navasana)",
          duration: formatDuration(3),
          benefit: "Strengthens core and stimulates thyroid",
        },
        {
          name: "Garland Pose (Malasana)",
          duration: formatDuration(3),
          benefit: "Opens hips and improves circulation to pelvic region",
        },
        {
          name: "Bow Pose (Dhanurasana)",
          duration: formatDuration(3),
          benefit: "Stimulates reproductive organs and improves digestion",
        },
      ],
      breathingExercises: [
        { name: "Kapalabhati (Skull Shining Breath)", duration: formatDuration(5) },
        { name: "Bhramari (Bee Breathing)", duration: formatDuration(5) },
      ],
      weeklySchedule: level === "beginner" ? "3-4 days/week" : "5-6 days/week",
      totalDuration: formatDuration(35),
      precautions: [
        "Avoid inversions during menstruation",
        "Practice on an empty stomach",
        "Consult your gynecologist before starting",
      ],
    }
  }

  if (condition === "stress") {
    return {
      condition: "Stress",
      title: "Stress Relief & Deep Relaxation",
      description:
        "A calming sequence combining gentle yoga poses with extended breathing exercises and meditation to activate the parasympathetic nervous system.",
      poses: [
        {
          name: "Legs Up The Wall (Viparita Karani)",
          duration: formatDuration(10),
          benefit: "Calms the nervous system and reduces fatigue",
        },
        {
          name: "Standing Forward Bend (Uttanasana)",
          duration: formatDuration(3),
          benefit: "Relieves tension in spine and calms the brain",
        },
        {
          name: "Corpse Pose (Savasana)",
          duration: formatDuration(10),
          benefit: "Deep relaxation and stress release",
        },
        {
          name: "Child's Pose (Balasana)",
          duration: formatDuration(5),
          benefit: "Calming, grounding effect on the mind",
        },
      ],
      breathingExercises: [
        { name: "4-7-8 Breathing Technique", duration: formatDuration(5) },
        { name: "Deep Belly Breathing", duration: formatDuration(5) },
        { name: "Guided Body Scan Meditation", duration: formatDuration(10) },
      ],
      weeklySchedule: "Daily practice recommended",
      totalDuration: formatDuration(40),
      precautions: [
        "Practice in a quiet, dimly lit space",
        "Avoid checking phone before/after session",
        "If anxiety worsens, seek professional support",
      ],
    }
  }

  if (condition === "anxiety") {
    return {
      condition: "Anxiety",
      title: "Anxiety Management & Grounding Practice",
      description:
        "Focused on grounding techniques, slow-flow movements, and breath control to reduce anxiety symptoms and promote mental clarity.",
      poses: [
        {
          name: "Mountain Pose (Tadasana)",
          duration: formatDuration(3),
          benefit: "Grounding and centering effect",
        },
        {
          name: "Tree Pose (Vrksasana)",
          duration: formatDuration(5),
          benefit: "Improves focus and balance, reduces racing thoughts",
        },
        {
          name: "Seated Forward Bend (Paschimottanasana)",
          duration: formatDuration(5),
          benefit: "Calms the brain and stretches the spine",
        },
        {
          name: "Puppy Pose (Uttana Shishosana)",
          duration: formatDuration(5),
          benefit: "Heart-opening pose that relieves emotional tension",
        },
      ],
      breathingExercises: [
        { name: "Box Breathing (4-4-4-4)", duration: formatDuration(5) },
        { name: "Ujjayi Breath (Ocean Breath)", duration: formatDuration(5) },
        { name: "Progressive Muscle Relaxation", duration: formatDuration(10) },
      ],
      weeklySchedule: "Daily practice recommended",
      totalDuration: formatDuration(35),
      precautions: [
        "Avoid holding breath for too long if feeling dizzy",
        "Modify poses based on comfort level",
        "Seek professional therapy for severe anxiety",
      ],
    }
  }

  if (condition === "obesity") {
    return {
      condition: "Obesity",
      title: "Weight Management & Active Yoga Flow",
      description:
        "An active and metabolically stimulating practice designed to burn calories, build lean muscle, and boost metabolism through power yoga techniques.",
      poses: [
        {
          name: "Sun Salutation (Surya Namaskar)",
          duration: formatDuration(10),
          benefit: "Full-body workout that boosts metabolism",
        },
        {
          name: "Warrior Series (Virabhadrasana I, II, III)",
          duration: formatDuration(8),
          benefit: "Builds leg strength and improves stamina",
        },
        {
          name: "Plank Pose (Phalakasana)",
          duration: formatDuration(3),
          benefit: "Core strengthening and calorie burning",
        },
        {
          name: "Chair Pose (Utkatasana)",
          duration: formatDuration(3),
          benefit: "Strengthens legs, glutes, and core",
        },
        {
          name: "Twisted Chair Pose",
          duration: formatDuration(3),
          benefit: "Aids digestion and tones obliques",
        },
      ],
      breathingExercises: [
        { name: "Kapalabhati (Rapid Exhalation)", duration: formatDuration(5) },
        { name: "Bhastrika (Bellows Breath)", duration: formatDuration(5) },
      ],
      weeklySchedule: level === "beginner" ? "4 days/week" : "5-6 days/week",
      totalDuration: formatDuration(45),
      precautions: [
        "Stay hydrated throughout the practice",
        "Warm up properly before power poses",
        "Consult a doctor if you have joint issues",
      ],
    }
  }

  // condition === "pregnancy"
  return {
    condition: "Pregnancy",
    title: "Prenatal Yoga for Safe & Healthy Pregnancy",
    description:
      "Gentle, safe prenatal yoga sequence designed to ease pregnancy discomfort, prepare for labor, and support emotional well-being.",
    poses: [
      {
        name: "Cat-Cow Stretch",
        duration: formatDuration(5),
        benefit: "Relieves back pain and improves spinal flexibility",
      },
      {
        name: "Modified Warrior II",
        duration: formatDuration(5),
        benefit: "Strengthens legs and opens hips for labor preparation",
      },
      {
        name: "Side-Lying Savasana",
        duration: formatDuration(10),
        benefit: "Deep relaxation safe for pregnancy",
      },
      {
        name: "Pelvic Floor Exercises (Kegels)",
        duration: formatDuration(5),
        benefit: "Strengthens pelvic floor for delivery",
      },
    ],
    breathingExercises: [
      { name: "Deep Belly Breathing", duration: formatDuration(5) },
      { name: "Ujjayi Breath for Labor Preparation", duration: formatDuration(5) },
    ],
    weeklySchedule: "3-4 days/week (with doctor approval)",
    totalDuration: formatDuration(30),
    precautions: [
      "Avoid lying flat on back after first trimester",
      "Do not overstretch or overheat",
      "Always get clearance from your OB-GYN",
      "Stop immediately if you feel dizzy or unwell",
    ],
  }
}
