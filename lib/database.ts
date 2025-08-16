export interface User {
  id: string
  email: string
  password: string
  role: "admin" | "user"
  createdAt: string
}

export interface MediaItem {
  id: string
  title: string
  type: "image" | "video"
  url: string
  file: File
  uploadedBy: string
  createdAt: string
  category: "all" | "photos" | "videos"
}

class LocalDatabase {
  private readonly USERS_KEY = "cinematographer_users"
  private readonly MEDIA_KEY = "cinematographer_media"
  private readonly CURRENT_USER_KEY = "cinematographer_current_user"

  // User Management
  async createUser(email: string, password: string, role: "admin" | "user" = "user"): Promise<User> {
    const users = this.getUsers()

    // Check if user already exists
    if (users.find((u) => u.email === email)) {
      throw new Error("User already exists")
    }

    const user: User = {
      id: crypto.randomUUID(),
      email,
      password, // In real app, this should be hashed
      role,
      createdAt: new Date().toISOString(),
    }

    users.push(user)
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users))
    return user
  }

  async signIn(email: string, password: string): Promise<User> {
    const users = this.getUsers()
    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      throw new Error("Invalid credentials")
    }

    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user))
    return user
  }

  async signOut(): Promise<void> {
    localStorage.removeItem(this.CURRENT_USER_KEY)
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(this.CURRENT_USER_KEY)
    return userStr ? JSON.parse(userStr) : null
  }

  private getUsers(): User[] {
    const usersStr = localStorage.getItem(this.USERS_KEY)
    return usersStr ? JSON.parse(usersStr) : []
  }

  // Media Management
  async addMedia(file: File, title: string, userId: string): Promise<MediaItem> {
    const media = this.getMedia()

    const mediaItem: MediaItem = {
      id: crypto.randomUUID(),
      title,
      type: file.type.startsWith("image/") ? "image" : "video",
      url: URL.createObjectURL(file),
      file,
      uploadedBy: userId,
      createdAt: new Date().toISOString(),
      category: file.type.startsWith("image/") ? "photos" : "videos",
    }

    media.push(mediaItem)
    localStorage.setItem(
      this.MEDIA_KEY,
      JSON.stringify(
        media.map((m) => ({
          ...m,
          file: null, // Don't store file object in localStorage
        })),
      ),
    )

    // Store file separately in IndexedDB for better performance
    await this.storeFileInIndexedDB(mediaItem.id, file)

    return mediaItem
  }

  async getMedia(): Promise<MediaItem[]> {
    const mediaStr = localStorage.getItem(this.MEDIA_KEY)
    const media: MediaItem[] = mediaStr ? JSON.parse(mediaStr) : []

    // Restore file objects from IndexedDB
    for (const item of media) {
      const file = await this.getFileFromIndexedDB(item.id)
      if (file) {
        item.file = file
        item.url = URL.createObjectURL(file)
      }
    }

    return media
  }

  async deleteMedia(id: string): Promise<void> {
    const media = await this.getMedia()
    const filteredMedia = media.filter((m) => m.id !== id)

    localStorage.setItem(
      this.MEDIA_KEY,
      JSON.stringify(
        filteredMedia.map((m) => ({
          ...m,
          file: null,
        })),
      ),
    )

    await this.deleteFileFromIndexedDB(id)
  }

  // IndexedDB for file storage
  private async storeFileInIndexedDB(id: string, file: File): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("CinematographerFiles", 1)

      request.onerror = () => reject(request.error)

      request.onsuccess = () => {
        const db = request.result
        const transaction = db.transaction(["files"], "readwrite")
        const store = transaction.objectStore("files")
        store.put({ id, file })
        transaction.oncomplete = () => resolve()
      }

      request.onupgradeneeded = () => {
        const db = request.result
        if (!db.objectStoreNames.contains("files")) {
          db.createObjectStore("files", { keyPath: "id" })
        }
      }
    })
  }

  private async getFileFromIndexedDB(id: string): Promise<File | null> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("CinematographerFiles", 1)

      request.onerror = () => reject(request.error)

      request.onsuccess = () => {
        const db = request.result
        const transaction = db.transaction(["files"], "readonly")
        const store = transaction.objectStore("files")
        const getRequest = store.get(id)

        getRequest.onsuccess = () => {
          resolve(getRequest.result?.file || null)
        }
      }

      request.onupgradeneeded = () => {
        const db = request.result
        if (!db.objectStoreNames.contains("files")) {
          db.createObjectStore("files", { keyPath: "id" })
        }
      }
    })
  }

  private async deleteFileFromIndexedDB(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("CinematographerFiles", 1)

      request.onerror = () => reject(request.error)

      request.onsuccess = () => {
        const db = request.result
        const transaction = db.transaction(["files"], "readwrite")
        const store = transaction.objectStore("files")
        store.delete(id)
        transaction.oncomplete = () => resolve()
      }
    })
  }

  // Initialize with admin user if none exists
  async initializeAdmin(): Promise<void> {
    const users = this.getUsers()
    if (users.length === 0) {
      await this.createUser("admin@msrgraphy.com", "admin123", "admin")
    }
  }
}

export const db = new LocalDatabase()
