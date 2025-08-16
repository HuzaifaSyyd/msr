"use client"

import type React from "react"

import { useState, useRef, type DragEvent } from "react"
import { X, Upload, ImageIcon, Video, File, AlertCircle, CheckCircle } from "lucide-react"
import { useMedia } from "@/contexts/media-context"

type FileUploadModalProps = {
  isOpen: boolean
  onClose: () => void
}

type UploadStatus = {
  status: "pending" | "uploading" | "success" | "error"
  error?: string
}

export default function FileUploadModal({ isOpen, onClose }: FileUploadModalProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [titles, setTitles] = useState<{ [key: string]: string }>({})
  const [descriptions, setDescriptions] = useState<{ [key: string]: string }>({})
  const [locations, setLocations] = useState<{ [key: string]: string }>({})
  const [equipment, setEquipment] = useState<{ [key: string]: string }>({})
  const [uploadStatuses, setUploadStatuses] = useState<{ [key: string]: UploadStatus }>({})
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { addMediaItem } = useMedia()

  if (!isOpen) return null

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      handleFiles(files)
    }
  }

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter((file) => {
      const maxSize = 100 * 1024 * 1024 // 100MB

      const isValidType =
        file.type &&
        (file.type.startsWith("image/") ||
          file.type.startsWith("video/") ||
          /\.(jpg|jpeg|png|gif|webp|bmp|tiff|svg|mp4|mov|avi|mkv|webm|flv|wmv|m4v|3gp)$/i.test(file.name))

      return file.size <= maxSize && isValidType
    })

    if (validFiles.length !== files.length) {
      const rejectedCount = files.length - validFiles.length
      alert(`${rejectedCount} file(s) were rejected. Please ensure files are images/videos under 100MB.`)
    }

    setSelectedFiles((prev) => [...prev, ...validFiles])

    validFiles.forEach((_, index) => {
      const fileIndex = selectedFiles.length + index
      setUploadStatuses((prev) => ({
        ...prev,
        [`file-${fileIndex}`]: { status: "pending" },
      }))
    })
  }

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
    setTitles((prev) => {
      const newTitles = { ...prev }
      delete newTitles[`file-${index}`]
      return newTitles
    })
    setDescriptions((prev) => {
      const newDescriptions = { ...prev }
      delete newDescriptions[`file-${index}`]
      return newDescriptions
    })
    setLocations((prev) => {
      const newLocations = { ...prev }
      delete newLocations[`file-${index}`]
      return newLocations
    })
    setEquipment((prev) => {
      const newEquipment = { ...prev }
      delete newEquipment[`file-${index}`]
      return newEquipment
    })
    setUploadStatuses((prev) => {
      const newStatuses = { ...prev }
      delete newStatuses[`file-${index}`]
      return newStatuses
    })
  }

  const handleTitleChange = (index: number, title: string) => {
    setTitles((prev) => ({ ...prev, [`file-${index}`]: title }))
  }

  const handleDescriptionChange = (index: number, description: string) => {
    setDescriptions((prev) => ({ ...prev, [`file-${index}`]: description }))
  }

  const handleLocationChange = (index: number, location: string) => {
    setLocations((prev) => ({ ...prev, [`file-${index}`]: location }))
  }

  const handleEquipmentChange = (index: number, equipmentValue: string) => {
    setEquipment((prev) => ({ ...prev, [`file-${index}`]: equipmentValue }))
  }

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return

    setIsUploading(true)
    let successCount = 0
    let errorCount = 0

    console.log("[v0] Starting upload process for", selectedFiles.length, "files")

    try {
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i]
        const title = titles[`file-${i}`] || file.name.split(".")[0]
        const description = descriptions[`file-${i}`] || ""
        const location = locations[`file-${i}`] || ""
        const equipmentUsed = equipment[`file-${i}`] || ""
        const fileKey = `file-${i}`

        console.log("[v0] Uploading file:", file.name, "Type:", file.type, "Size:", file.size)

        setUploadStatuses((prev) => ({
          ...prev,
          [fileKey]: { status: "uploading" },
        }))

        try {
          const result = await addMediaItem(file, title, description, location, equipmentUsed)
          console.log("[v0] Upload result for", file.name, ":", result)

          if (result.success) {
            setUploadStatuses((prev) => ({
              ...prev,
              [fileKey]: { status: "success" },
            }))
            successCount++
          } else {
            console.error("[v0] Upload failed for", file.name, ":", result.error)
            setUploadStatuses((prev) => ({
              ...prev,
              [fileKey]: { status: "error", error: result.error },
            }))
            errorCount++
          }
        } catch (error) {
          console.error("[v0] Upload error for", file.name, ":", error)
          setUploadStatuses((prev) => ({
            ...prev,
            [fileKey]: { status: "error", error: "Upload failed" },
          }))
          errorCount++
        }
      }

      if (successCount > 0 && errorCount === 0) {
        setTimeout(() => {
          setSelectedFiles([])
          setTitles({})
          setDescriptions({})
          setLocations({})
          setEquipment({})
          setUploadStatuses({})
          onClose()
        }, 1500)
      } else if (errorCount > 0) {
        setTimeout(() => {
          setSelectedFiles((prev) => prev.filter((_, i) => uploadStatuses[`file-${i}`]?.status !== "success"))
          setTitles((prev) => {
            const newTitles = { ...prev }
            Object.keys(uploadStatuses).forEach((key) => {
              if (uploadStatuses[key].status === "success") {
                delete newTitles[key]
              }
            })
            return newTitles
          })
          setDescriptions((prev) => {
            const newDescriptions = { ...prev }
            Object.keys(uploadStatuses).forEach((key) => {
              if (uploadStatuses[key].status === "success") {
                delete newDescriptions[key]
              }
            })
            return newDescriptions
          })
          setLocations((prev) => {
            const newLocations = { ...prev }
            Object.keys(uploadStatuses).forEach((key) => {
              if (uploadStatuses[key].status === "success") {
                delete newLocations[key]
              }
            })
            return newLocations
          })
          setEquipment((prev) => {
            const newEquipment = { ...prev }
            Object.keys(uploadStatuses).forEach((key) => {
              if (uploadStatuses[key].status === "success") {
                delete newEquipment[key]
              }
            })
            return newEquipment
          })
          setUploadStatuses((prev) => {
            const newStatuses = { ...prev }
            Object.keys(prev).forEach((key) => {
              if (prev[key].status === "success") {
                delete newStatuses[key]
              }
            })
            return newStatuses
          })
        }, 2000)
      }
    } finally {
      setIsUploading(false)
    }
  }

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) return <ImageIcon className="w-5 h-5 sm:w-6 sm:h-6" />
    if (file.type.startsWith("video/")) return <Video className="w-5 h-5 sm:w-6 sm:h-6" />
    return <File className="w-5 h-5 sm:w-6 sm:h-6" />
  }

  const getStatusIcon = (status: UploadStatus) => {
    switch (status.status) {
      case "uploading":
        return <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-neutral-900 border border-neutral-700 rounded-xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-neutral-700">
          <div>
            <h2 className="text-2xl font-bold text-white">Upload Media</h2>
            <p className="text-neutral-400 text-sm mt-1">Add photos and videos to your portfolio</p>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white transition-colors duration-200 p-2 hover:bg-neutral-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
              isDragging
                ? "border-white bg-neutral-800/50"
                : "border-neutral-600 hover:border-neutral-500 hover:bg-neutral-800/30"
            }`}
          >
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-neutral-400" />
              </div>
              <h3 className="text-white text-lg font-semibold mb-2">Drop your files here</h3>
              <p className="text-neutral-400 mb-4 max-w-sm">
                Support for images and videos • Any format • Max 100MB per file
              </p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-neutral-100 transition-colors duration-200"
              >
                Browse Files
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*,.jpg,.jpeg,.png,.gif,.webp,.bmp,.tiff,.svg,.mp4,.mov,.avi,.mkv,.webm,.flv,.wmv,.m4v,.3gp"
              onChange={handleFileSelect}
              className="hidden"
              capture="environment"
            />
          </div>

          {selectedFiles.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white text-lg font-semibold">Selected Files ({selectedFiles.length})</h3>
                {selectedFiles.length > 1 && (
                  <button
                    onClick={() => {
                      setSelectedFiles([])
                      setTitles({})
                      setDescriptions({})
                      setLocations({})
                      setEquipment({})
                      setUploadStatuses({})
                    }}
                    className="text-neutral-400 hover:text-red-400 text-sm transition-colors duration-200"
                    disabled={isUploading}
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {selectedFiles.map((file, index) => {
                  const fileKey = `file-${index}`
                  const status = uploadStatuses[fileKey] || { status: "pending" }

                  return (
                    <div key={index} className="bg-neutral-800 border border-neutral-700 rounded-lg p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-neutral-700 rounded-lg flex items-center justify-center">
                          {getFileIcon(file)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <div className="min-w-0 flex-1">
                              <h4 className="text-white font-medium truncate">{file.name}</h4>
                              <p className="text-neutral-400 text-sm">
                                {formatFileSize(file.size)} • {file.type || "Unknown type"}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                              {getStatusIcon(status)}
                              {status.status === "pending" && (
                                <button
                                  onClick={() => removeFile(index)}
                                  className="text-neutral-400 hover:text-red-400 transition-colors duration-200 p-1"
                                  disabled={isUploading}
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>

                          {status.status === "error" && status.error && (
                            <div className="bg-red-900/20 border border-red-800 rounded-lg p-3 mb-4">
                              <p className="text-red-400 text-sm">{status.error}</p>
                            </div>
                          )}
                          {status.status === "success" && (
                            <div className="bg-green-900/20 border border-green-800 rounded-lg p-3 mb-4">
                              <p className="text-green-400 text-sm">Upload successful!</p>
                            </div>
                          )}

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-neutral-300 text-sm font-medium mb-2">Title</label>
                              <input
                                type="text"
                                placeholder="Enter title"
                                value={titles[fileKey] || ""}
                                onChange={(e) => handleTitleChange(index, e.target.value)}
                                disabled={status.status === "uploading" || status.status === "success"}
                                className="w-full bg-neutral-700 border border-neutral-600 text-white px-4 py-2.5 rounded-lg focus:border-white focus:outline-none transition-colors duration-200 disabled:opacity-50"
                              />
                            </div>
                            <div>
                              <label className="block text-neutral-300 text-sm font-medium mb-2">Location</label>
                              <input
                                type="text"
                                placeholder="Enter location"
                                value={locations[fileKey] || ""}
                                onChange={(e) => handleLocationChange(index, e.target.value)}
                                disabled={status.status === "uploading" || status.status === "success"}
                                className="w-full bg-neutral-700 border border-neutral-600 text-white px-4 py-2.5 rounded-lg focus:border-white focus:outline-none transition-colors duration-200 disabled:opacity-50"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-neutral-300 text-sm font-medium mb-2">Equipment Used</label>
                              <input
                                type="text"
                                placeholder="Enter equipment used"
                                value={equipment[fileKey] || ""}
                                onChange={(e) => handleEquipmentChange(index, e.target.value)}
                                disabled={status.status === "uploading" || status.status === "success"}
                                className="w-full bg-neutral-700 border border-neutral-600 text-white px-4 py-2.5 rounded-lg focus:border-white focus:outline-none transition-colors duration-200 disabled:opacity-50"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-neutral-300 text-sm font-medium mb-2">Description</label>
                              <textarea
                                placeholder="Enter description"
                                value={descriptions[fileKey] || ""}
                                onChange={(e) => handleDescriptionChange(index, e.target.value)}
                                disabled={status.status === "uploading" || status.status === "success"}
                                rows={3}
                                className="w-full bg-neutral-700 border border-neutral-600 text-white px-4 py-2.5 rounded-lg focus:border-white focus:outline-none transition-colors duration-200 disabled:opacity-50 resize-none"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-6 border-t border-neutral-700 bg-neutral-900/50">
          <div className="text-neutral-400 text-sm">
            {selectedFiles.length > 0 &&
              `${selectedFiles.length} file${selectedFiles.length !== 1 ? "s" : ""} selected`}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              disabled={isUploading}
              className="px-6 py-2.5 text-neutral-400 hover:text-white transition-colors duration-200 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={selectedFiles.length === 0 || isUploading}
              className="bg-white text-black px-6 py-2.5 rounded-lg font-medium hover:bg-neutral-100 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isUploading && (
                <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              )}
              {isUploading ? "Uploading..." : "Upload Files"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
