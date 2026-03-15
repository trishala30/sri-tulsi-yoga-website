import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

/* 
  Fonts: Inter for body (clean, modern), Playfair Display for headings (elegant, premium).
  These are loaded via next/font/google for optimal performance.
*/
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Sri Tulsi Yoga – Personalized Wellness & Therapy Platform",
  description:
    "Transform your health through personalized yoga therapy. Smart wellness solutions designed for your body and mind.",
}

export const viewport: Viewport = {
  themeColor: "#14532d",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
