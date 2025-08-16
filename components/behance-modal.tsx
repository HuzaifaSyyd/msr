"use client"

import { useState, useEffect } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

interface BehanceModalProps {
  isOpen: boolean
  onClose: () => void
  mediaItem: any
  allItems: any[]
  currentIndex: number
  onNavigate: (index: number) => void
}

export default function BehanceModal({
  isOpen,
  onClose,
  mediaItem,
  allItems,
  currentIndex,
  onNavigate,
}: BehanceModalProps) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      setIsLoading(true)
      const timer = setTimeout(() => setIsLoading(false), 300)
      return () => clearTimeout(timer)
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen, mediaItem])

  const handlePrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : allItems.length - 1
    onNavigate(newIndex)
  }

  const handleNext = () => {
    const newIndex = currentIndex < allItems.length - 1 ? currentIndex + 1 : 0
    onNavigate(newIndex)
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose()
    if (e.key === "ArrowLeft") handlePrevious()
    if (e.key === "ArrowRight") handleNext()
  }

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown)
      return () => document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, currentIndex])

  if (!isOpen || !mediaItem) return null

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-95 backdrop-blur-sm overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gradient-to-b from-black/90 to-black/60 backdrop-blur-sm">
        <div className="flex items-center justify-between p-4 sm:p-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-white text-lg sm:text-xl font-bold truncate max-w-xs sm:max-w-md">{mediaItem.title}</h2>
            <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              {mediaItem.type}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 transition-colors p-2 hover:bg-white/10 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      {allItems.length > 1 && (
        <>
          <button
            onClick={handlePrevious}
            className="fixed left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:text-gray-300 transition-all duration-300 p-3 hover:bg-white/10 rounded-full hover:scale-110"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={handleNext}
            className="fixed right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:text-gray-300 transition-all duration-300 p-3 hover:bg-white/10 rounded-full hover:scale-110"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}

      <div className="w-full max-w-[80vw] max-h-[80vh] mx-auto px-4 sm:px-8 py-8">
        {/* Media Section */}
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </div>
          )}

          {mediaItem.type === "video" ? (
            <div className="relative w-full flex items-center justify-center">
              <video
                src={mediaItem.file_url}
                controls
                className="w-full max-h-[60vh] sm:max-h-[70vh] object-contain rounded-lg shadow-2xl"
                poster={mediaItem.thumbnail_url}
                onLoadStart={() => setIsLoading(false)}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          ) : (
            <div className="relative w-full flex items-center justify-center">
              <div className="relative w-full overflow-auto rounded-lg shadow-2xl max-h-[60vh] sm:max-h-[70vh]">
                <Image
                  src={mediaItem.file_url || "/placeholder.svg"}
                  alt={mediaItem.title}
                  width={1200}
                  height={800}
                  className="w-full h-auto object-contain rounded-lg"
                  onLoad={() => setIsLoading(false)}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            </div>
          )}
        </div>

        <div style={{ marginTop: "100px" }}>
          <div className="text-center sm:text-left">
            {/* Title */}
            <h3 className="text-white text-xl sm:text-2xl mb-4">{mediaItem.title}</h3>

            {/* Description */}
            {mediaItem.description && (
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                {mediaItem.description}
              </p>
            )}

            {/* Shot by MSR */}
            <p className="text-gray-400 text-sm">Shot by MSR</p>
          </div>
        </div>

        {/* Bottom spacing for mobile */}
        <div className="h-10 sm:h-20"></div>
      </div>
    </div>
  )
}
