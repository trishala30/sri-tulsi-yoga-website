import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero"
import { TherapyAssessment } from "@/components/sections/therapy-assessment"
import { ClassesSection } from "@/components/sections/classes"
import { GallerySection } from "@/components/sections/gallery"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"

/**
 * Main Page - Sri Tulsi Yoga
 * 
 * Composes all section components into a single-page application layout.
 * Each section is a standalone component for clean code organization.
 * Navigation uses anchor links for smooth scrolling between sections.
 */
export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TherapyAssessment />
        <ClassesSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
