"use client"

import { useState, useEffect } from "react"
import { createBrowserClient } from "@/lib/supabase/client"

export function useSiteConfig() {
  const [heroImage, setHeroImage] = useState("/placeholder.svg?height=1080&width=1920")
  const [logoImage, setLogoImage] = useState<string | null>("/images/75b68915-9fb7-4493-a5ac-24820ff29643.png")
  const [synopsis, setSynopsis] = useState(
    "Pedro e Danielle, dois corações que se encontraram no momento certo. Uma história de amor que começou com um olhar e se transformou em uma jornada inesquecível, cheia de aventuras, desafios superados e momentos mágicos. Cada episódio da nossa vida juntos é uma nova página desta história que continuamos a escrever com amor, cumplicidade e muita felicidade.",
  )
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createBrowserClient()

  // Load config from Supabase
  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    try {
      console.log("[v0] Loading site config from Supabase...")
      const { data, error } = await supabase
        .from("site_config")
        .select("*")
        .in("key", ["hero-image", "logo-image", "synopsis"])

      if (error) {
        console.error("[v0] Error loading config:", error)
        return
      }

      if (data) {
        data.forEach((config) => {
          if (config.key === "hero-image" && config.value) {
            setHeroImage(config.value)
            console.log("[v0] Loaded hero image from Supabase")
          }
          if (config.key === "logo-image" && config.value) {
            setLogoImage(config.value)
            console.log("[v0] Loaded logo image from Supabase")
          }
          if (config.key === "synopsis" && config.value) {
            setSynopsis(config.value)
            console.log("[v0] Loaded synopsis from Supabase")
          }
        })
      }
    } catch (err) {
      console.error("[v0] Error loading config:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const updateHeroImage = async (imageBase64: string) => {
    try {
      console.log("[v0] Updating hero image in Supabase...")
      const { error } = await supabase
        .from("site_config")
        .upsert({ key: "hero-image", value: imageBase64 }, { onConflict: "key" })

      if (error) {
        console.error("[v0] Error updating hero image:", error)
        return false
      }

      setHeroImage(imageBase64)
      console.log("[v0] Hero image updated successfully")
      return true
    } catch (err) {
      console.error("[v0] Error updating hero image:", err)
      return false
    }
  }

  const updateLogoImage = async (imageBase64: string) => {
    try {
      console.log("[v0] Updating logo image in Supabase...")
      const { error } = await supabase
        .from("site_config")
        .upsert({ key: "logo-image", value: imageBase64 }, { onConflict: "key" })

      if (error) {
        console.error("[v0] Error updating logo image:", error)
        return false
      }

      setLogoImage(imageBase64)
      console.log("[v0] Logo image updated successfully")
      return true
    } catch (err) {
      console.error("[v0] Error updating logo image:", err)
      return false
    }
  }

  const updateSynopsis = async (text: string) => {
    try {
      console.log("[v0] Updating synopsis in Supabase...")
      const { error } = await supabase
        .from("site_config")
        .upsert({ key: "synopsis", value: text }, { onConflict: "key" })

      if (error) {
        console.error("[v0] Error updating synopsis:", error)
        return false
      }

      setSynopsis(text)
      console.log("[v0] Synopsis updated successfully")
      return true
    } catch (err) {
      console.error("[v0] Error updating synopsis:", err)
      return false
    }
  }

  return {
    heroImage,
    logoImage,
    synopsis,
    isLoading,
    updateHeroImage,
    updateLogoImage,
    updateSynopsis,
  }
}
