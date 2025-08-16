import type React from "react"
import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { MediaProvider } from "@/contexts/media-context"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  title: "MSR Graphy - Cinematographer Portfolio",
   icons: {
      icon: { url: '/images/logo.jpg' }, // Or the path to your icon.png or other file
    },
  description:
    "Professional cinematography and visual storytelling services by MSR. Specializing in commercials, music videos, documentaries, and creative visual content.",
  keywords:
    "cinematographer, videographer, filmmaker, commercial production, music videos, documentaries, visual storytelling, MSR Graphy",
  authors: [{ name: "MSR Graphy" }],
  creator: "MSR Graphy",
  publisher: "MSR Graphy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
 
  applicationName: "MSR Graphy Portfolio",
  referrer: "origin-when-cross-origin",
  category: "photography",
  classification: "Business",
  openGraph: {
    title: "MSR Graphy - Professional Cinematographer",
    description: "Professional cinematography and visual storytelling services",
    url: "https://msrgraphy.in",
    siteName: "MSR Graphy",
    locale: "en_US",
    type: "website",
  },
  
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "dark light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${poppins.variable}`}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="MSR Graphy" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#000000" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased font-sans">
        <AuthProvider>
          <MediaProvider>{children}</MediaProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
