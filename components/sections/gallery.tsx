"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

/**
 * Gallery Section
 * - Responsive grid layout with hover zoom effects
 * - Click to expand image in a modal/lightbox
 * - Uses real generated images for each gallery item
 */

const galleryItems = [
  {
    id: 1,
    title: "Morning Meditation",
    category: "Meditation",
    src: "/images/gallery-1.jpg",
  },
  {
    id: 2,
    title: "Group Hatha Session",
    category: "Classes",
    src: "/images/gallery-2.jpg",
  },
  {
    id: 3,
    title: "Prenatal Care Workshop",
    category: "Workshop",
    src: "/images/gallery-3.jpg",
  },
  {
    id: 4,
    title: "Therapy Yoga Session",
    category: "Therapy",
    src: "/images/gallery-4.jpg",
  },
  {
    id: 5,
    title: "Breathing Exercises",
    category: "Pranayama",
    src: "/images/gallery-5.jpg",
  },
  {
    id: 6,
    title: "Outdoor Yoga Camp",
    category: "Events",
    src: "/images/gallery-6.jpg",
  },
]

export function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section id="gallery" className="bg-muted/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            Gallery
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Moments of Wellness</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Glimpses from our classes, workshops, and therapy sessions.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-xs font-medium text-primary-foreground/80">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-primary-foreground">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-background"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            {(() => {
              const item = galleryItems.find((g) => g.id === selected)
              if (!item) return null
              return (
                <div className="relative aspect-video">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 800px"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/60 via-transparent to-transparent p-6">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-widest text-primary-foreground/80">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-primary-foreground">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              )
            })()}
          </div>
        </div>
      )}
    </section>
  )
}
