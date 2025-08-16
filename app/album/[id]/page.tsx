"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { ArrowLeft, MapPin, Camera, Calendar, Mail, Phone, MessageCircle } from "lucide-react"
import { useMedia } from "@/contexts/media-context"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"

export default function MediaDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { mediaItems, isLoading } = useMedia()
  const { user } = useAuth()
  const [mediaItem, setMediaItem] = useState<any>(null)
  const [showEnquiryForm, setShowEnquiryForm] = useState(false)
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    if (mediaItems.length > 0 && params.id) {
      const item = mediaItems.find((m) => m.id === params.id)
      setMediaItem(item)
    }
  }, [mediaItems, params.id])

  const handleBack = () => {
    router.push("/album")
  }

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the enquiry to your backend
    alert("Enquiry sent successfully! We'll get back to you soon.")
    setShowEnquiryForm(false)
    setEnquiryForm({ name: "", email: "", message: "" })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-400">Loading media...</p>
        </div>
      </div>
    )
  }

  if (!mediaItem) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Media not found</h1>
          <button
            onClick={handleBack}
            className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Back to Album
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-black transition-all duration-300 transform hover:scale-105 hover:-translate-x-1 group mb-8"
        >
          <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:-translate-x-1" />
          <span className="text-base sm:text-lg font-medium tracking-wider">BACK TO ALBUM</span>
        </button>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* Media Section - Left */}
          <div className="space-y-4">
            <div className="relative bg-gray-50 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              {mediaItem.type === "video" ? (
                <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
                  <video
                    src={mediaItem.file_url}
                    controls
                    className="w-full h-full object-contain rounded-2xl"
                    poster={mediaItem.thumbnail_url}
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              ) : (
                <div className="relative w-full overflow-auto max-h-[80vh] flex items-center justify-center p-4">
                  <Image
                    src={mediaItem.file_url || "/placeholder.svg"}
                    alt={mediaItem.title}
                    width={800}
                    height={600}
                    className="max-w-full h-auto object-contain rounded-xl shadow-sm"
                    style={{ maxWidth: "100%", height: "auto" }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Details Section - Right */}
          <div className="space-y-6 lg:pl-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight text-gray-900">{mediaItem.title}</h1>
              <div className="flex items-center space-x-4 text-gray-600 mb-6">
                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm uppercase tracking-wider font-medium">
                  {mediaItem.type}
                </span>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    {new Date(mediaItem.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            {mediaItem.description && (
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">Description</h3>
                <p className="text-gray-700 leading-relaxed text-base">{mediaItem.description}</p>
              </div>
            )}

            {/* Location */}
            {mediaItem.location && (
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>Location</span>
                </h3>
                <p className="text-gray-700 text-base pl-7">{mediaItem.location}</p>
              </div>
            )}

            {/* Equipment */}
            {mediaItem.equipment && (
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Equipment Used</span>
                </h3>
                <p className="text-gray-700 text-base pl-7">{mediaItem.equipment}</p>
              </div>
            )}

            {/* Enquiry Button */}
            <div className="pt-6 border-t border-gray-200">
              <Button
                onClick={() => setShowEnquiryForm(true)}
                className="w-full bg-black text-white py-4 px-6 rounded-xl font-semibold text-lg tracking-wider transition-all duration-300 hover:bg-gray-800 hover:scale-105 transform"
              >
                MAKE AN ENQUIRY
              </Button>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-50 rounded-xl p-6 space-y-4 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Get in Touch</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3 text-gray-700">
                  <Mail className="w-4 h-4" />
                  <span>info@msrgraphy.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Phone className="w-4 h-4" />
                  <span>+1235 2355 98</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <MessageCircle className="w-4 h-4" />
                  <span>Available for collaborations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      {showEnquiryForm && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Send Enquiry</h3>
            <form onSubmit={handleEnquirySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={enquiryForm.name}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={enquiryForm.email}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  required
                  rows={4}
                  value={enquiryForm.message}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-black focus:ring-1 focus:ring-black resize-none"
                  placeholder={`I'm interested in "${mediaItem.title}"...`}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <Button
                  type="button"
                  onClick={() => setShowEnquiryForm(false)}
                  variant="outline"
                  className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-black text-white hover:bg-gray-800">
                  Send Enquiry
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
