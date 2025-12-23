"use client"

import { useState } from "react"
import { X, Pencil, Trash2, Save, Plus } from "lucide-react"
import type { Season } from "@/lib/data"

interface SeasonManagerModalProps {
  seasons: Season[]
  onClose: () => void
  onUpdateSeason: (seasonIndex: number, updates: Partial<Season>) => void
  onDeleteSeason: (seasonIndex: number) => void
  onAddSeason: () => void
}

export function SeasonManagerModal({
  seasons,
  onClose,
  onUpdateSeason,
  onDeleteSeason,
  onAddSeason,
}: SeasonManagerModalProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState("")

  const handleStartEdit = (index: number, currentTitle: string) => {
    setEditingIndex(index)
    setEditTitle(currentTitle)
  }

  const handleSave = (index: number) => {
    if (editTitle.trim()) {
      onUpdateSeason(index, { title: editTitle })
      setEditingIndex(null)
    }
  }

  const handleDelete = (index: number) => {
    if (confirm(`Tem certeza que deseja deletar "${seasons[index].title}"? Todos os episódios serão perdidos.`)) {
      onDeleteSeason(index)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-backdrop-in p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[80vh] bg-[#1B1B23] rounded-lg overflow-hidden shadow-2xl animate-modal-romantic">
        <div className="sticky top-0 bg-[#1B1B23] border-b border-[#E50914]/30 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-white text-xl md:text-2xl font-bold">Gerenciar Temporadas</h2>
          <button
            onClick={onClose}
            className="bg-black/70 hover:bg-black/90 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(80vh-140px)] p-6">
          {seasons.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#B3B3B3] text-lg">Nenhuma temporada criada ainda.</p>
              <p className="text-[#B3B3B3] text-sm mt-2">Clique em "Nova Temporada" abaixo para começar.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {seasons.map((season, index) => (
                <div
                  key={index}
                  className="bg-[#14141A] rounded-lg p-4 flex items-center gap-4 hover:bg-[#14141A]/80 transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#E50914] rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full bg-[#0B0B0F] text-white px-3 py-2 rounded-md border border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSave(index)
                          if (e.key === "Escape") setEditingIndex(null)
                        }}
                      />
                    ) : (
                      <div>
                        <h3 className="text-white font-semibold text-base md:text-lg truncate">{season.title}</h3>
                        <p className="text-[#B3B3B3] text-sm">
                          {season.episodes.length} {season.episodes.length === 1 ? "episódio" : "episódios"}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {editingIndex === index ? (
                      <button
                        onClick={() => handleSave(index)}
                        className="p-2 bg-[#E50914] hover:bg-[#F06A6A] text-white rounded-md transition-all duration-200 hover:scale-110"
                        aria-label="Save"
                      >
                        <Save className="w-5 h-5" />
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => handleStartEdit(index, season.title)}
                          className="p-2 bg-[#0B0B0F] hover:bg-[#E50914] text-[#B3B3B3] hover:text-white rounded-md transition-all duration-200 hover:scale-110"
                          aria-label="Edit season"
                        >
                          <Pencil className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(index)}
                          className="p-2 bg-[#0B0B0F] hover:bg-red-600 text-[#B3B3B3] hover:text-white rounded-md transition-all duration-200 hover:scale-110"
                          aria-label="Delete season"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-[#1B1B23] border-t border-[#E50914]/30 px-6 py-4 space-y-3">
          <button
            onClick={() => {
              onAddSeason()
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-6 py-3 rounded-md font-semibold transition-all duration-200 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Nova Temporada
          </button>
          <p className="text-[#B3B3B3] text-xs text-center">Clique no lápis para editar ou na lixeira para deletar</p>
        </div>
      </div>
    </div>
  )
}
