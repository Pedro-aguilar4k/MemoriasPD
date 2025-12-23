"use client"

import { useState, useEffect } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { handleImageUpload } from "@/lib/file-utils"

export function usePhotoGallery() {
  const [photos, setPhotos] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createBrowserClient()

  useEffect(() => {
    loadPhotos()
  }, [])

  const loadPhotos = async () => {
    try {
      const { data, error } = await supabase.from("extra_photos").select("photo_url").order("position")

      if (error) throw error

      setPhotos(data?.map((p) => p.photo_url) || [])
      console.log("[v0] Loaded photos from Supabase:", data?.length || 0, "photos")
    } catch (error) {
      console.error("[v0] Error loading photos:", error)
    } finally {
      setLoading(false)
    }
  }

  const addPhoto = async () => {
    console.log("[v0] Starting photo upload...")
    const base64 = await handleImageUpload()
    if (base64) {
      try {
        const { data: lastPhoto } = await supabase
          .from("extra_photos")
          .select("position")
          .order("position", { ascending: false })
          .limit(1)

        const newPosition = (lastPhoto?.[0]?.position || 0) + 1

        const { error } = await supabase.from("extra_photos").insert({
          photo_url: base64,
          position: newPosition,
        })

        if (error) throw error

        await loadPhotos()
        console.log("[v0] Photo uploaded to Supabase successfully")
      } catch (error) {
        console.error("[v0] Error uploading photo:", error)
      }
    } else {
      console.log("[v0] Photo upload cancelled or failed")
    }
  }

  const deletePhoto = async (index: number) => {
    try {
      const { data } = await supabase.from("extra_photos").select("id").order("position")

      const photoId = data?.[index]?.id
      if (!photoId) return

      const { error } = await supabase.from("extra_photos").delete().eq("id", photoId)

      if (error) throw error
      await loadPhotos()
      console.log("[v0] Deleted photo from Supabase")
    } catch (error) {
      console.error("[v0] Error deleting photo:", error)
    }
  }

  return { photos, loading, addPhoto, deletePhoto }
}
