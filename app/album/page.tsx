"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Play, ArrowLeft, Plus, Trash2, Settings, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useMedia } from "@/contexts/media-context"
import FileUploadModal from "@/components/file-upload-modal"
import BehanceModal from "@/components/behance-modal"
import { Button } from "@/components/ui/button"

export default function AlbumPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "videos" | "photos">("all")
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<number | null>(null)
  const router = useRouter()
  const { isAdmin, signOut, user } = useAuth()
  const { mediaItems, removeMediaItem, isLoading, refreshMedia } = useMedia()

  useEffect(() => {
    refreshMedia()
  }, [])

  const filteredItems = mediaItems.filter((item) => {
    if (activeCategory === "all") return true
    if (activeCategory === "videos") return item.type === "video"
    if (activeCategory === "photos") return item.type === "image"
    return true
  })

  const handleBack = () => {
    router.push("/")
  }

  const handleDeleteMedia = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    if (confirm("Are you sure you want to delete this media item?")) {
      setDeletingId(id)
      try {
        const result = await removeMediaItem(id)
        if (!result.success) {
          alert(result.error || "Failed to delete media item")
        }
      } catch (error) {
        alert("Failed to delete media item")
      } finally {
        setDeletingId(null)
      }
    }
  }

  const handleSignOut = async () => {
    await signOut()
    router.push("/")
  }

  const handleCardClick = (index: number) => {
    setSelectedMediaIndex(index)
  }

  const handleModalClose = () => {
    setSelectedMediaIndex(null)
  }

  const handleModalNavigate = (index: number) => {
    setSelectedMediaIndex(index)
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 space-y-4 sm:space-y-0">
          <button
            onClick={handleBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-black transition-all duration-300 transform hover:scale-105 hover:-translate-x-1 group"
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="text-base sm:text-lg font-medium tracking-wider">BACK</span>
          </button>

          {isAdmin && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <Button
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center justify-center space-x-2 bg-black text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium tracking-wider transition-all duration-300 hover:bg-gray-800 hover:scale-105 text-sm sm:text-base"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>ADD MEDIA</span>
              </Button>
              <button
                onClick={handleSignOut}
                className="flex items-center justify-center space-x-2 text-gray-600 hover:text-black transition-all duration-300 text-sm sm:text-base"
              >
                <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="tracking-wider">SIGN OUT</span>
              </button>
            </div>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-6 sm:mb-8 lg:mb-12 tracking-wider animate-fade-in">
          ALBUM
        </h1>

        {/* Category Filters */}
        <div className="flex justify-center mb-8 sm:mb-12 lg:mb-16">
          <div className="flex flex-row space-x-2 bg-gray-100 p-1 rounded-lg">
            {[
              { key: "all", label: "ALL" },
              { key: "videos", label: "VIDEOS" },
              { key: "photos", label: "PHOTOS" },
            ].map((category) => (
              <Button
                key={category.key}
                onClick={() => setActiveCategory(category.key as any)}
                variant={activeCategory === category.key ? "default" : "ghost"}
                className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-3 text-sm sm:text-base lg:text-lg font-medium tracking-wider transition-all duration-300 ${
                  activeCategory === category.key
                    ? "bg-black text-white shadow-sm"
                    : "text-gray-600 hover:text-black hover:bg-gray-200"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12 sm:py-16">
            <Loader2 className="w-8 h-8 animate-spin text-black" />
            <span className="ml-3 text-gray-600">Loading media...</span>
          </div>
        )}

        {/* Media Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="relative group cursor-pointer overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:scale-[1.02] border border-gray-100"
                onClick={() => handleCardClick(index)}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="relative w-full" style={{ aspectRatio: "16/12" }}>
                  {item.type === "video" ? (
                    <div className="relative w-full h-full">
                      <video
                        src={item.file_url}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                        muted
                        preload="metadata"
                        poster={item.thumbnail_url}
                      />
                      {/* Video Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-500">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white bg-opacity-95 rounded-full flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:bg-opacity-100 shadow-lg">
                          <Play
                            className="w-4 h-4 sm:w-6 sm:h-6 text-black ml-0.5 sm:ml-1 transition-all duration-300"
                            fill="currentColor"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-full">
                      <Image
                        src={item.file_url || "/placeholder.svg"}
                        alt={item.title}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105 rounded-xl"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                  )}

                  {isAdmin && (
                    <button
                      onClick={(e) => handleDeleteMedia(e, item.id)}
                      disabled={deletingId === item.id}
                      className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 hover:scale-100 z-10 disabled:opacity-50 shadow-lg"
                    >
                      {deletingId === item.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end rounded-xl">
                    <div className="p-4 sm:p-6 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      <h3 className="text-base sm:text-xl font-semibold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm mt-1 uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-300">
                        {item.type}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white">
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-1 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wider">{item.type}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && filteredItems.length === 0 && (
          <div className="text-center py-12 sm:py-16">
            <div className="text-gray-600 text-lg sm:text-xl mb-4">
              No {activeCategory === "all" ? "media" : activeCategory} found
            </div>
            {isAdmin && (
              <Button
                onClick={() => setIsUploadModalOpen(true)}
                className="bg-black text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium tracking-wider transition-all duration-300 hover:bg-gray-800 hover:scale-105 text-sm sm:text-base"
              >
                ADD YOUR FIRST MEDIA
              </Button>
            )}
          </div>
        )}
      </div>

      <FileUploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />

      <BehanceModal
        isOpen={selectedMediaIndex !== null}
        onClose={handleModalClose}
        mediaItem={selectedMediaIndex !== null ? filteredItems[selectedMediaIndex] : null}
        allItems={filteredItems}
        currentIndex={selectedMediaIndex || 0}
        onNavigate={handleModalNavigate}
      />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.4s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s ease-out 0.2s both;
        }
      `}</style>
    </div>
  )
}
