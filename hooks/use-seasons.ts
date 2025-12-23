"use client"

import { useState, useEffect } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import type { Season, Episode } from "@/lib/data"

export function useSeasons() {
  const [seasons, setSeasons] = useState<Season[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createBrowserClient()

  useEffect(() => {
    loadSeasons()
  }, [])

  const loadSeasons = async () => {
    try {
      const { data: seasonsData, error: seasonsError } = await supabase.from("seasons").select("*").order("position")

      if (seasonsError) throw seasonsError

      const seasonsWithEpisodes = await Promise.all(
        (seasonsData || []).map(async (season) => {
          const { data: episodesData, error: episodesError } = await supabase
            .from("episodes")
            .select("*")
            .eq("season_id", season.id)
            .order("position")

          if (episodesError) throw episodesError

          const episodesWithGallery = await Promise.all(
            (episodesData || []).map(async (episode) => {
              const { data: photosData } = await supabase
                .from("episode_photos")
                .select("photo_url")
                .eq("episode_id", episode.id)
                .order("position")

              return {
                id: episode.id,
                title: episode.title,
                date: episode.date,
                description: episode.description || "",
                coverImage: episode.cover_image,
                gallery: photosData?.map((p) => p.photo_url) || [],
              } as Episode
            }),
          )

          return {
            title: season.title,
            episodes: episodesWithGallery,
          } as Season
        }),
      )

      setSeasons(seasonsWithEpisodes)
      console.log("[v0] Loaded seasons from Supabase:", seasonsWithEpisodes.length, "seasons")
    } catch (error) {
      console.error("[v0] Error loading seasons:", error)
    } finally {
      setLoading(false)
    }
  }

  const addEpisode = async (seasonIndex: number) => {
    try {
      const { data: seasonsData } = await supabase.from("seasons").select("id").order("position")
      const seasonId = seasonsData?.[seasonIndex]?.id

      if (!seasonId) return

      const { data: episodes } = await supabase
        .from("episodes")
        .select("position")
        .eq("season_id", seasonId)
        .order("position", { ascending: false })
        .limit(1)

      const newPosition = (episodes?.[0]?.position || 0) + 1

      const { error } = await supabase.from("episodes").insert({
        season_id: seasonId,
        title: "Novo Episódio",
        date: new Date().toLocaleDateString("pt-BR"),
        description: "Adicione uma descrição para este momento especial...",
        cover_image: "/placeholder.svg?height=300&width=500",
        position: newPosition,
      })

      if (error) throw error
      await loadSeasons()
      console.log("[v0] Added episode to Supabase")
    } catch (error) {
      console.error("[v0] Error adding episode:", error)
    }
  }

  const deleteEpisode = async (seasonIndex: number, episodeId: string) => {
    try {
      const { error } = await supabase.from("episodes").delete().eq("id", episodeId)
      if (error) throw error
      await loadSeasons()
      console.log("[v0] Deleted episode from Supabase")
    } catch (error) {
      console.error("[v0] Error deleting episode:", error)
    }
  }

  const updateEpisode = async (episodeId: string, updates: Partial<Episode>) => {
    try {
      const dbUpdates: any = {}
      if (updates.title) dbUpdates.title = updates.title
      if (updates.date) dbUpdates.date = updates.date
      if (updates.description !== undefined) dbUpdates.description = updates.description
      if (updates.coverImage) dbUpdates.cover_image = updates.coverImage

      const { error } = await supabase.from("episodes").update(dbUpdates).eq("id", episodeId)

      if (error) throw error

      if (updates.gallery) {
        await supabase.from("episode_photos").delete().eq("episode_id", episodeId)

        const photos = updates.gallery.map((url, index) => ({
          episode_id: episodeId,
          photo_url: url,
          position: index,
        }))

        await supabase.from("episode_photos").insert(photos)
      }

      await loadSeasons()
      console.log("[v0] Updated episode in Supabase")
    } catch (error) {
      console.error("[v0] Error updating episode:", error)
    }
  }

  const addSeason = async () => {
    try {
      const { data: lastSeason } = await supabase
        .from("seasons")
        .select("position")
        .order("position", { ascending: false })
        .limit(1)

      const newPosition = (lastSeason?.[0]?.position || 0) + 1

      const { error } = await supabase.from("seasons").insert({
        title: `Temporada ${seasons.length + 1} — Nova temporada`,
        position: newPosition,
      })

      if (error) throw error
      await loadSeasons()
      console.log("[v0] Added season to Supabase")
    } catch (error) {
      console.error("[v0] Error adding season:", error)
    }
  }

  const updateSeason = async (seasonIndex: number, updates: Partial<Season>) => {
    try {
      const { data: seasonsData } = await supabase.from("seasons").select("id").order("position")
      const seasonId = seasonsData?.[seasonIndex]?.id

      if (!seasonId) return

      const { error } = await supabase.from("seasons").update({ title: updates.title }).eq("id", seasonId)

      if (error) throw error
      await loadSeasons()
      console.log("[v0] Updated season in Supabase")
    } catch (error) {
      console.error("[v0] Error updating season:", error)
    }
  }

  const deleteSeason = async (seasonIndex: number) => {
    try {
      const { data: seasonsData } = await supabase.from("seasons").select("id").order("position")
      const seasonId = seasonsData?.[seasonIndex]?.id

      if (!seasonId) return

      const { error } = await supabase.from("seasons").delete().eq("id", seasonId)

      if (error) throw error
      await loadSeasons()
      console.log("[v0] Deleted season from Supabase")
    } catch (error) {
      console.error("[v0] Error deleting season:", error)
    }
  }

  return { seasons, loading, addEpisode, deleteEpisode, updateEpisode, addSeason, updateSeason, deleteSeason }
}
