"use client"

import { useState } from "react"
import {
  Phone,
  MapPin,
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  MessageCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

/**
 * Contact Section
 * 
 * Features:
 * - Contact form that submits to /api/contact
 * - WhatsApp quick connect button
 * - Embedded Google Map (iframe)
 * - Contact info cards
 */

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Something went wrong")
        return
      }

      setSuccess(true)
      setFormData({ name: "", phone: "", message: "" })
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-primary">
            Get In Touch
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">We Would Love To Hear From You</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Have questions about our therapy programs or want to book a class?
            Reach out to us and we will get back to you within 24 hours.
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          {/* Contact info cards */}
          <div className="mb-12 grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Phone</p>
                <a
  href="tel:+919944650637"
  className="text-sm text-muted-foreground hover:text-primary"
>
  +91 9944650637
</a>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Email</p>
                <a
  href="mailto:sritulsiyogawithtrish@gmail.com"
  className="text-sm text-muted-foreground hover:text-primary"
>
  sritulsiyogawithtrish@gmail.com
</a>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Address</p>
                <p className="text-sm text-muted-foreground">
4/1 Kanji Maa Nagar, Mahalakshmi Garden, Cheran Nagar, Coimbatore, Tamil Nadu 641035
</p>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h3 className="mb-6 font-serif text-xl font-bold text-foreground">
                Send Us a Message
              </h3>

              {success ? (
                <div className="animate-fade-up flex flex-col items-center py-12 text-center">
                  <CheckCircle2 className="mb-4 h-16 w-16 text-primary" />
                  <h4 className="mb-2 font-serif text-xl font-bold text-foreground">
                    Message Sent!
                  </h4>
                  <p className="mb-6 text-sm text-muted-foreground">
                    Thank you for reaching out. We will contact you soon.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSuccess(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                        Full Name
                      </Label>
                      <Input
                        id="contact-name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                        Email
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="sritulsiyogawithtrish@gamail.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="bg-background"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="contact-phone" className="text-sm font-medium text-foreground">
                        Phone Number
                      </Label>
                      <Input
                        id="contact-phone"
                        placeholder="+91 9944650637"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="contact-address" className="text-sm font-medium text-foreground">
                        Address
                      </Label>
                      <Input
                        id="contact-address"
                        placeholder="City, State"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        className="bg-background"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      placeholder="How can we help you?"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      className="bg-background"
                    />
                  </div>

                  {error && (
                    <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                      size="lg"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                    <a
                      href="https://wa.me/9944650637?text=Hi%20Sri%20Tulsi%20Yoga%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        className="w-full border-primary/20 text-foreground hover:bg-primary/5"
                      >
                        <MessageCircle className="mr-2 h-4 w-4 text-primary" />
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </form>
              )}
            </div>

           <div className="overflow-hidden rounded-2xl border border-border">
  <iframe
    title="Sri Tulsi Yoga Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.7514542186163!2d77.017807974021!3d11.057251953953124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba857007af92969%3A0xa1c16e7cfbb5d291!2sSri%20Tulsi%20Yoga!5e0!3m2!1sen!2sin!4v1771981231761!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: 0, minHeight: "400px" }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>
          </div>
        </div>
      </div>
    </section>
  )
}
