"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "./auth-context"

export type MediaItem = {
  id: string
  type: "image" | "video"
  file_url: string
  thumbnail_url?: string
  title: string
  description?: string
  location?: string
  equipment?: string
  file_size: number
  mime_type: string
  created_at: string
  updated_at: string
  created_by: string
}

type MediaContextType = {
  mediaItems: MediaItem[]
  isLoading: boolean
  addMediaItem: (
    file: File,
    title: string,
    description?: string,
    location?: string,
    equipment?: string,
  ) => Promise<{ success: boolean; error?: string }>
  removeMediaItem: (id: string) => Promise<{ success: boolean; error?: string }>
  refreshMedia: () => Promise<void>
}

const MediaContext = createContext<MediaContextType | undefined>(undefined)

export function MediaProvider({ children }: { children: ReactNode }) {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchMediaItems()
  }, [])

  const fetchMediaItems = async () => {
    try {
      setIsLoading(true)
      const { data, error } = await supabase.from("media").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching media:", error)
        return
      }

      setMediaItems(data || [])
    } catch (error) {
      console.error("Error fetching media items:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const refreshMedia = async () => {
    await fetchMediaItems()
  }

  const generateThumbnail = async (file: File): Promise<string | null> => {
    if (file.type.startsWith("image/")) {
      return null // Use the original image as thumbnail
    }

    if (file.type.startsWith("video/")) {
      return new Promise((resolve) => {
        const video = document.createElement("video")
        const canvas = document.createElement("canvas")
        const ctx = canvas.getContext("2d")

        video.addEventListener("loadedmetadata", () => {
          canvas.width = video.videoWidth
          canvas.height = video.videoHeight
          video.currentTime = 1 // Seek to 1 second for thumbnail
        })

        video.addEventListener("seeked", () => {
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
            canvas.toBlob(
              (blob) => {
                if (blob) {
                  const thumbnailUrl = URL.createObjectURL(blob)
                  resolve(thumbnailUrl)
                } else {
                  resolve(null)
                }
              },
              "image/jpeg",
              0.8,
            )
          } else {
            resolve(null)
          }
        })

        video.addEventListener("error", () => {
          resolve(null)
        })

        video.src = URL.createObjectURL(file)
        video.load()
      })
    }

    return null
  }

  const uploadFileToStorage = async (
    file: File,
    fileName: string,
  ): Promise<{ success: boolean; url?: string; error?: string }> => {
    try {
      const { data, error } = await supabase.storage.from("media-files").upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      })

      if (error) {
        return { success: false, error: error.message }
      }

      const { data: urlData } = supabase.storage.from("media-files").getPublicUrl(data.path)

      return { success: true, url: urlData.publicUrl }
    } catch (error) {
      return { success: false, error: "Upload failed" }
    }
  }

  const addMediaItem = async (
    file: File,
    title: string,
    description?: string,
    location?: string,
    equipment?: string,
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    try {
      const isVideo = file.type.startsWith("video/")
      const isImage = file.type.startsWith("image/")

      if (!isVideo && !isImage) {
        return { success: false, error: "File must be an image or video" }
      }

      const timestamp = Date.now()
      const fileExtension = file.name.split(".").pop()
      const fileName = `${timestamp}-${Math.random().toString(36).substring(7)}.${fileExtension}`

      const uploadResult = await uploadFileToStorage(file, fileName)
      if (!uploadResult.success) {
        return { success: false, error: uploadResult.error }
      }

      let thumbnailUrl: string | undefined

      if (isVideo) {
        const thumbnailBlob = await generateThumbnail(file)
        if (thumbnailBlob) {
          const response = await fetch(thumbnailBlob)
          const blob = await response.blob()
          const thumbnailFileName = `thumb-${fileName.replace(/\.[^/.]+$/, ".jpg")}`

          const thumbnailUpload = await uploadFileToStorage(
            new File([blob], thumbnailFileName, { type: "image/jpeg" }),
            thumbnailFileName,
          )
          if (thumbnailUpload.success) {
            thumbnailUrl = thumbnailUpload.url
          }

          URL.revokeObjectURL(thumbnailBlob)
        }
      }

      const { data, error } = await supabase
        .from("media")
        .insert({
          title: title || file.name,
          description: description || null,
          location: location || null,
          equipment: equipment || null,
          type: isVideo ? "video" : "image",
          file_url: uploadResult.url!,
          thumbnail_url: thumbnailUrl,
          file_size: file.size,
          mime_type: file.type,
          created_by: user.id,
        })
        .select()
        .single()

      if (error) {
        return { success: false, error: error.message }
      }

      setMediaItems((prev) => [data, ...prev])
      return { success: true }
    } catch (error) {
      console.error("Error adding media item:", error)
      return { success: false, error: "Failed to add media item" }
    }
  }

  const removeMediaItem = async (id: string): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    try {
      const mediaItem = mediaItems.find((item) => item.id === id)
      if (!mediaItem) {
        return { success: false, error: "Media item not found" }
      }

      const url = new URL(mediaItem.file_url)
      const filePath = url.pathname.split("/").pop()

      if (filePath) {
        await supabase.storage.from("media-files").remove([filePath])

        if (mediaItem.thumbnail_url) {
          const thumbnailUrl = new URL(mediaItem.thumbnail_url)
          const thumbnailPath = thumbnailUrl.pathname.split("/").pop()
          if (thumbnailPath) {
            await supabase.storage.from("media-files").remove([thumbnailPath])
          }
        }
      }

      const { error } = await supabase.from("media").delete().eq("id", id)

      if (error) {
        return { success: false, error: error.message }
      }

      setMediaItems((prev) => prev.filter((item) => item.id !== id))
      return { success: true }
    } catch (error) {
      console.error("Error removing media item:", error)
      return { success: false, error: "Failed to remove media item" }
    }
  }

  return (
    <MediaContext.Provider
      value={{
        mediaItems,
        isLoading,
        addMediaItem,
        removeMediaItem,
        refreshMedia,
      }}
    >
      {children}
    </MediaContext.Provider>
  )
}

export function useMedia() {
  const context = useContext(MediaContext)
  if (context === undefined) {
    throw new Error("useMedia must be used within a MediaProvider")
  }
  return context
}
