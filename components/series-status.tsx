"use client"

import { Settings } from "lucide-react"
import { useAuth } from "@/lib/use-auth"
import { useState, useEffect } from "react"

interface SeriesStatusProps {
  seasonCount: number
  episodeCount: number
  onManageSeasons: () => void
}

export function SeriesStatus({ seasonCount, episodeCount, onManageSeasons }: SeriesStatusProps) {
  const { isAuthenticated } = useAuth()
  const [showAuthAlert, setShowAuthAlert] = useState(false)

  useEffect(() => {
    console.log("[v0] SeriesStatus - isAuthenticated:", isAuthenticated)
  }, [isAuthenticated])

  const handleManageSeasons = () => {
    console.log("[v0] ManageSeasons clicked, isAuthenticated:", isAuthenticated)
    if (!isAuthenticated) {
      setShowAuthAlert(true)
      setTimeout(() => setShowAuthAlert(false), 3000)
      return
    }
    onManageSeasons()
  }

  return (
    <section className="py-12 px-4 md:px-6 bg-[#14141A]">
      {showAuthAlert && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#E50914] text-white px-6 py-3 rounded-lg shadow-xl animate-fade-in-up-delay">
          Você precisa fazer login para gerenciar temporadas
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex-1">
            <p className="text-[#B3B3B3] text-sm uppercase tracking-wider mb-1">Status da Série</p>
            <p className="text-white text-xl md:text-2xl font-bold">No ar desde 25/10/2025</p>
            <button
              onClick={handleManageSeasons}
              className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-4 py-2 rounded-md transition-all duration-150 text-sm mt-4"
            >
              <Settings className="w-4 h-4" />
              Gerenciar Temporadas
            </button>
          </div>
          <div className="flex gap-6 md:gap-8">
            <div>
              <p className="text-[#E50914] text-2xl md:text-3xl font-bold">{seasonCount}</p>
              <p className="text-[#B3B3B3] text-sm">Temporadas</p>
            </div>
            <div>
              <p className="text-[#E50914] text-2xl md:text-3xl font-bold">{episodeCount}</p>
              <p className="text-[#B3B3B3] text-sm">Episódios</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
