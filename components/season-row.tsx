"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Plus, Pencil, Trash2 } from "lucide-react"
import type { Season } from "@/lib/data"
import { EpisodeCard } from "./episode-card"
import { useAuth } from "@/lib/use-auth"

interface SeasonRowProps {
  season: Season
  seasonIndex: number
  onEpisodeClick: (episodeId: string) => void
  onAddEpisode: (seasonIndex: number) => void
  onDeleteEpisode: (seasonIndex: number, episodeId: string) => void
}

export function SeasonRow({ season, seasonIndex, onEpisodeClick, onAddEpisode, onDeleteEpisode }: SeasonRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const { isAuthenticated } = useAuth()
  const [showAuthAlert, setShowAuthAlert] = useState(false)

  useEffect(() => {
    console.log("[v0] SeasonRow - isAuthenticated:", isAuthenticated)
  }, [isAuthenticated])

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  const handleAddEpisode = () => {
    if (!isAuthenticated) {
      setShowAuthAlert(true)
      setTimeout(() => setShowAuthAlert(false), 3000)
      return
    }
    onAddEpisode(seasonIndex)
  }

  const handleDeleteEpisode = (episodeId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm("Tem certeza que deseja deletar este episódio?")) {
      onDeleteEpisode(seasonIndex, episodeId)
    }
  }

  const handleToggleEditMode = () => {
    if (!isAuthenticated) {
      setShowAuthAlert(true)
      setTimeout(() => setShowAuthAlert(false), 3000)
      return
    }
    setIsEditMode(!isEditMode)
  }

  return (
    <div className="py-6 md:py-8 relative overflow-hidden">
      {showAuthAlert && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#E50914] text-white px-6 py-3 rounded-lg shadow-xl animate-fade-in-up-delay">
          Você precisa fazer login para editar episódios
        </div>
      )}

      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-10 left-[15%] text-[#E50914]/10 text-3xl animate-float-slow">❤</div>
        <div className="absolute bottom-10 right-[20%] text-[#E50914]/15 text-4xl animate-float">❤</div>
      </div>

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 px-4 md:px-6">
          <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold">{season.title}</h2>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleToggleEditMode}
              className="p-2 hover:bg-white/10 rounded-md transition-colors duration-150"
              aria-label="Toggle edit mode"
            >
              <Pencil className={`w-4 h-4 md:w-5 md:h-5 ${isEditMode ? "text-[#E50914]" : "text-[#B3B3B3]"}`} />
            </button>
            <button
              onClick={handleAddEpisode}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-3 md:px-4 py-2 rounded-md transition-all duration-150 text-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="whitespace-nowrap">Adicionar Episódio</span>
            </button>
          </div>
        </div>

        <div className="relative group">
          <button
            onClick={() => scroll("left")}
            className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-r opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide scroll-smooth-horizontal px-4 md:px-6"
          >
            {season.episodes.map((episode) => (
              <div key={episode.id} className="relative flex-shrink-0 w-[240px] md:w-[280px] lg:w-[320px] group/card">
                {isEditMode && (
                  <button
                    onClick={(e) => handleDeleteEpisode(episode.id, e)}
                    className="absolute top-2 right-2 z-30 bg-[#E50914] hover:bg-red-700 text-white p-2 rounded-full transition-colors duration-150 shadow-lg"
                    aria-label="Delete episode"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <EpisodeCard episode={episode} onClick={() => onEpisodeClick(episode.id)} />
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-l opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  )
}
