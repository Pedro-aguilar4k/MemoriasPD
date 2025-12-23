"use client"

import { useState } from "react"
import { Plus, Check, X } from "lucide-react"

export function SeasonManager() {
  const [isAdding, setIsAdding] = useState(false)
  const [seasonTitle, setSeasonTitle] = useState("")

  const handleAddSeason = () => {
    if (seasonTitle.trim()) {
      console.log("[v0] Add new season:", seasonTitle)
      // TODO: Implement add season logic
      setSeasonTitle("")
      setIsAdding(false)
    }
  }

  return (
    <section className="py-8 px-6">
      {!isAdding ? (
        <button
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-6 py-3 rounded-md transition-all duration-150 text-base font-semibold"
        >
          <Plus className="w-5 h-5" />
          Adicionar Nova Temporada
        </button>
      ) : (
        <div className="max-w-2xl space-y-3">
          <input
            type="text"
            value={seasonTitle}
            onChange={(e) => setSeasonTitle(e.target.value)}
            placeholder="Ex: Temporada 4 — Novos Desafios"
            className="w-full bg-[#1A1A1F] text-white p-4 rounded-md border border-[#333] focus:border-[#E50914] focus:outline-none"
            autoFocus
          />
          <div className="flex gap-3">
            <button
              onClick={handleAddSeason}
              className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-4 py-2 rounded-md transition-all duration-150"
            >
              <Check className="w-4 h-4" />
              Adicionar
            </button>
            <button
              onClick={() => {
                setIsAdding(false)
                setSeasonTitle("")
              }}
              className="inline-flex items-center gap-2 bg-[#333] hover:bg-[#444] text-white px-4 py-2 rounded-md transition-all duration-150"
            >
              <X className="w-4 h-4" />
              Cancelar
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
