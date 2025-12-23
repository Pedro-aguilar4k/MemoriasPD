"use client"

import type React from "react"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Plus, Trash2, Pencil } from "lucide-react"
import { useAuth } from "@/lib/use-auth"

interface PhotoExtrasProps {
  photos: string[]
  onAddPhoto: () => void
  onDeletePhoto: (index: number) => void
}

export function PhotoExtras({ photos, onAddPhoto, onDeletePhoto }: PhotoExtrasProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isEditMode, setIsEditMode] = useState(false)
  const { isAuthenticated } = useAuth()
  const [showAuthAlert, setShowAuthAlert] = useState(false)

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  const handleAddPhoto = () => {
    if (!isAuthenticated) {
      setShowAuthAlert(true)
      setTimeout(() => setShowAuthAlert(false), 3000)
      return
    }
    onAddPhoto()
  }

  const handleToggleEditMode = () => {
    if (!isAuthenticated) {
      setShowAuthAlert(true)
      setTimeout(() => setShowAuthAlert(false), 3000)
      return
    }
    setIsEditMode(!isEditMode)
  }

  const handleDeletePhoto = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm("Tem certeza que deseja deletar esta foto?")) {
      onDeletePhoto(currentIndex)
      if (currentIndex >= photos.length - 1) {
        setCurrentIndex(Math.max(0, photos.length - 2))
      }
    }
  }

  if (photos.length === 0) {
    return (
      <section className="py-12 md:py-16 px-4 md:px-6">
        {showAuthAlert && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#E50914] text-white px-6 py-3 rounded-lg shadow-xl animate-fade-in-up-delay">
            Você precisa fazer login para adicionar fotos
          </div>
        )}

        <div className="text-center">
          <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-4">Extras — Galeria de Fotos</h2>
          <p className="text-[#B3B3B3] mb-6 text-sm md:text-base">Nenhuma foto adicionada ainda.</p>
          <button
            onClick={handleAddPhoto}
            className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-4 md:px-6 py-2 md:py-3 rounded-md transition-all duration-150 hover:scale-105 text-sm md:text-base"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            Adicionar Primeira Foto
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 md:py-16 px-4 md:px-6 relative overflow-hidden">
      {showAuthAlert && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#E50914] text-white px-6 py-3 rounded-lg shadow-xl animate-fade-in-up-delay">
          Você precisa fazer login para editar fotos
        </div>
      )}

      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-20 left-10 text-[#E50914]/20 text-4xl animate-float-slow">❤</div>
        <div className="absolute top-40 right-20 text-[#E50914]/10 text-3xl animate-float-delay">❤</div>
        <div className="absolute bottom-32 left-1/4 text-[#E50914]/15 text-5xl animate-float">❤</div>
        <div className="absolute bottom-20 right-1/3 text-[#E50914]/10 text-4xl animate-float-slow">❤</div>
      </div>

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 md:mb-8">
          <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold">Extras — Galeria de Fotos</h2>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleToggleEditMode}
              className="p-2 hover:bg-white/10 rounded-md transition-all duration-150 hover:scale-110"
              aria-label="Toggle edit mode"
            >
              <Pencil
                className={`w-4 h-4 md:w-5 md:h-5 transition-colors ${isEditMode ? "text-[#E50914]" : "text-[#B3B3B3]"}`}
              />
            </button>
            <button
              onClick={handleAddPhoto}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-3 md:px-4 py-2 rounded-md transition-all duration-150 hover:scale-105 text-sm md:text-base"
            >
              <Plus className="w-4 h-4" />
              <span className="whitespace-nowrap">Adicionar Foto</span>
            </button>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative aspect-[4/3] md:aspect-[16/10] rounded-lg md:rounded-xl overflow-hidden bg-[#1B1B23] shadow-2xl">
            {isEditMode && (
              <button
                onClick={handleDeletePhoto}
                className="absolute top-2 right-2 md:top-4 md:right-4 z-20 bg-[#E50914] hover:bg-red-700 text-white p-2 md:p-3 rounded-full transition-all duration-150 hover:scale-110 shadow-lg"
                aria-label="Delete photo"
              >
                <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            )}

            <img
              key={currentIndex}
              src={photos[currentIndex] || "/placeholder.svg"}
              alt={`Photo ${currentIndex + 1}`}
              className="w-full h-full object-cover animate-photo-slide-in"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#E50914]/5 via-transparent to-[#E50914]/5 pointer-events-none" />
          </div>

          <button
            onClick={prevImage}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-[#E50914] text-white p-2 md:p-4 rounded-full transition-all duration-200 hover:scale-110 shadow-xl group"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5 md:w-7 md:h-7 transition-transform group-hover:-translate-x-0.5" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-[#E50914] text-white p-2 md:p-4 rounded-full transition-all duration-200 hover:scale-110 shadow-xl group"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5 md:w-7 md:h-7 transition-transform group-hover:translate-x-0.5" />
          </button>

          <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2 bg-black/50 backdrop-blur-sm px-3 md:px-4 py-2 md:py-3 rounded-full">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? "bg-[#E50914] w-6 md:w-8 h-1.5 md:h-2 shadow-lg shadow-[#E50914]/50"
                    : "bg-white/40 hover:bg-white/60 w-1.5 md:w-2 h-1.5 md:h-2"
                }`}
                aria-label={`Go to photo ${index + 1}`}
              />
            ))}
          </div>

          <div className="absolute top-3 left-3 md:top-6 md:left-6 bg-black/70 backdrop-blur-sm text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium">
            <span className="text-[#E50914]">{currentIndex + 1}</span> / {photos.length}
          </div>
        </div>

        <div className="mt-4 md:mt-6 flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide px-1 md:px-2 pb-2">
          {photos.map((photo, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`relative flex-shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-md md:rounded-lg overflow-hidden transition-all duration-200 ${
                index === currentIndex
                  ? "ring-2 ring-[#E50914] scale-110 shadow-lg shadow-[#E50914]/30"
                  : "opacity-60 hover:opacity-100 hover:scale-105"
              }`}
            >
              <img
                src={photo || "/placeholder.svg"}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
