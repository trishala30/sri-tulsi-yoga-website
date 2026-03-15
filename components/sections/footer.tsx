import { Leaf } from "lucide-react"

/**
 * Footer Component
 * - Company info, navigation links, social icons, and copyright
 * - Responsive grid layout
 */

const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Twitter", href: "#" },
]

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Therapy Plans", href: "#therapy" },
  { label: "Classes", href: "#classes" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

const services = [
  "Hatha Yoga",
  "Prenatal Yoga",
  "Postnatal Yoga",
  "Therapy Yoga",
  "Corporate Wellness",
  "Online Classes",
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/10">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-primary-foreground">
                  Sri Tulsi Yoga
                </span>
              </div>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-primary-foreground/70">
              Transform your health through personalized yoga therapy. We
              combine ancient wisdom with modern wellness science.
            </p>
            <div className="text-sm text-primary-foreground/70">
             
              <p>4/1 Kanji Maa Nagar, Mahalakshmi Garden,
Cheran Nagar, Coimbatore, Tamil Nadu 641035</p>
              <p className="mt-2">+91 9944650637</p>
              <p>sritulsiyogawithtrish@gmail.com</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground">
              Services
            </h4>
            <ul className="flex flex-col gap-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-primary-foreground/70">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + Newsletter teaser */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground">
              Follow Us
            </h4>
            <div className="mb-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/10 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/20"
                  aria-label={social.label}
                >
                  {social.label[0]}
                </a>
              ))}
            </div>
            <p className="text-sm text-primary-foreground/70">
              Join our community for weekly wellness tips, class updates, and
              exclusive therapy insights.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-sm text-primary-foreground/50">
            &copy; {new Date().getFullYear()} Sri Tulsi Yoga. All rights
            reserved. Built as a Full-Stack College Project.
          </p>
        </div>
      </div>
    </footer>
  )
}
