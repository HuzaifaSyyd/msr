"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Camera, User } from "lucide-react"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
  <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden group-hover:scale-110 transition-transform duration-300">
    <img
      src="/images/logo.jpg" // Replace with your logo path
      alt="MSR Graphy Logo"
      className="w-full h-full object-cover"
    />
  </div>
</Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">
              Home
            </Link>
            <Link href="/album" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">
              Album
            </Link>
            <Link href="/#contact" className="text-white hover:text-gray-300 transition-colors duration-300 font-medium">
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/admin/signin"
              className="group relative px-6 py-2.5 bg-black-900 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105"
            >
              
              <div className="relative flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </div>
            </Link>

        
          </div>
          {/* </CHANGE> */}
        </div>
      </div>
    </nav>
  )
}
