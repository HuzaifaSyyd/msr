"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-6 right-6 z-40">
      <div className="flex space-x-4">
        <Link
          href="/"
          className={`px-4 py-2 text-sm font-medium tracking-wider transition-all duration-300 ${
            pathname === "/" ? "text-white border-b border-white" : "text-gray-400 hover:text-white"
          }`}
        >
          HOME
        </Link>
        <Link
          href="/album"
          className={`px-4 py-2 text-sm font-medium tracking-wider transition-all duration-300 ${
            pathname === "/album" ? "text-white border-b border-white" : "text-gray-400 hover:text-white"
          }`}
        >
          ALBUM
        </Link>
      </div>
    </nav>
  )
}
