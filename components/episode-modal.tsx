"use client"

import { useEffect, useState } from "react"
import { X, Heart, ChevronLeft, ChevronRight, Pencil, Save, Plus, Trash2 } from "lucide-react"
import type { Episode } from "@/lib/data"
import { handleImageUpload } from "@/lib/file-utils"
import { useAuth } from "@/lib/use-auth"

interface EpisodeModalProps {
  episode: Episode | null
  onClose: () => void
  onUpdateEpisode?: (episodeId: string, updates: Partial<Episode>) => void
}

export function EpisodeModal({ episode, onClose, onUpdateEpisode }: EpisodeModalProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isEditMode, setIsEditMode] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [editDate, setEditDate] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editGallery, setEditGallery] = useState<string[]>([])
  const { isAuthenticated } = useAuth()
  const [showAuthAlert, setShowAuthAlert] = useState(false)

  useEffect(() => {
    if (episode) {
      const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
      setIsFavorite(favorites.includes(episode.id))
      setCurrentImageIndex(0)
      setEditTitle(episode.title)
      setEditDate(episode.date)
      setEditDescription(episode.description)
      setEditGallery(episode.gallery || [])
      setIsEditMode(false)
    }
  }, [episode])

  useEffect(() => {
    if (episode) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [episode])

  if (!episode) return null

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
    let newFavorites

    if (favorites.includes(episode.id)) {
      newFavorites = favorites.filter((id: string) => id !== episode.id)
    } else {
      newFavorites = [...favorites, episode.id]
    }

    localStorage.setItem("favorites", JSON.stringify(newFavorites))
    setIsFavorite(!isFavorite)
  }

  const handleSaveEdit = () => {
    if (onUpdateEpisode) {
      onUpdateEpisode(episode.id, {
        title: editTitle,
        date: editDate,
        description: editDescription,
        gallery: editGallery,
      })
    }
    setIsEditMode(false)
  }

  const handleAddPhoto = async () => {
    const base64 = await handleImageUpload()
    if (base64) {
      const newGallery = [...editGallery, base64]
      setEditGallery(newGallery)
    }
  }

  const handleRemovePhoto = (index: number) => {
    const newGallery = editGallery.filter((_, i) => i !== index)
    setEditGallery(newGallery)
  }

  const handleStartEdit = () => {
    if (!isAuthenticated) {
      setShowAuthAlert(true)
      setTimeout(() => setShowAuthAlert(false), 3000)
      return
    }
    setIsEditMode(true)
  }

  const hasGallery = episode.gallery && episode.gallery.length > 0
  const galleryImages = hasGallery ? episode.gallery! : [episode.coverImage]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-backdrop-in p-2 md:p-4">
      {showAuthAlert && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] bg-[#E50914] text-white px-6 py-3 rounded-lg shadow-xl animate-fade-in-up-delay">
          Você precisa fazer login para editar episódios
        </div>
      )}

      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] bg-[#1B1B23] rounded-lg overflow-hidden shadow-2xl animate-modal-romantic">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 md:top-4 md:right-4 z-10 bg-black/70 hover:bg-black/90 text-white p-1.5 md:p-2 rounded-full transition-all duration-200 hover:scale-110"
          aria-label="Close"
        >
          <X className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <div className="overflow-y-auto max-h-[95vh] md:max-h-[90vh] scrollbar-hide">
          {/* Image Gallery */}
          <div className="relative">
            <img
              key={currentImageIndex}
              src={galleryImages[currentImageIndex] || "/placeholder.svg"}
              alt={episode.title}
              className="w-full h-[250px] md:h-[400px] object-cover animate-photo-slide-in"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B23] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#E50914]/10 via-transparent to-transparent" />

            {/* Gallery Navigation */}
            {galleryImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-[#E50914] text-white p-1.5 md:p-2 rounded-full transition-all duration-200 hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-[#E50914] text-white p-1.5 md:p-2 rounded-full transition-all duration-200 hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
                <div className="absolute bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`transition-all duration-200 rounded-full ${
                        index === currentImageIndex
                          ? "bg-[#E50914] w-5 md:w-6 h-1.5 md:h-2"
                          : "bg-white/50 w-1.5 md:w-2 h-1.5 md:h-2 hover:bg-white/70"
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="p-4 md:p-8">
            <div className="flex items-start justify-between gap-3 md:gap-4 mb-3 md:mb-4">
              <div className="flex-1 min-w-0">
                {isEditMode ? (
                  <>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full bg-[#14141A] text-white text-xl md:text-2xl lg:text-3xl font-bold mb-2 px-3 py-2 rounded-md border border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                    />
                    <input
                      type="text"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                      className="w-full bg-[#14141A] text-[#E50914] text-base md:text-lg font-medium px-3 py-1 rounded-md border border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                    />
                  </>
                ) : (
                  <>
                    <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2 line-clamp-2">
                      {episode.title}
                    </h2>
                    <p className="text-[#E50914] text-base md:text-lg font-medium">{episode.date}</p>
                  </>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                {isEditMode ? (
                  <button
                    onClick={handleSaveEdit}
                    className="p-2 md:p-3 rounded-full bg-[#E50914] text-white transition-all duration-200 hover:scale-110"
                    aria-label="Save changes"
                  >
                    <Save className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                ) : (
                  <button
                    onClick={handleStartEdit}
                    className="p-2 md:p-3 rounded-full bg-[#14141A] text-[#B3B3B3] hover:text-white transition-all duration-200 hover:scale-110"
                    aria-label="Edit episode"
                  >
                    <Pencil className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                )}
                <button
                  onClick={toggleFavorite}
                  className={`p-2 md:p-3 rounded-full transition-all duration-200 hover:scale-110 ${
                    isFavorite
                      ? "bg-[#E50914] text-white shadow-lg shadow-[#E50914]/30"
                      : "bg-[#14141A] text-[#B3B3B3] hover:text-white"
                  }`}
                  aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                  <Heart
                    className={`w-5 h-5 md:w-6 md:h-6 transition-all ${isFavorite ? "fill-white animate-heart-beat" : ""}`}
                  />
                </button>
              </div>
            </div>

            {isEditMode ? (
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={5}
                className="w-full bg-[#14141A] text-[#B3B3B3] text-sm md:text-base lg:text-lg leading-relaxed px-3 py-2 rounded-md border border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914] resize-none"
              />
            ) : (
              <p className="text-[#B3B3B3] text-sm md:text-base lg:text-lg leading-relaxed">{episode.description}</p>
            )}

            {isEditMode && (
              <div className="mt-6 border-t border-[#E50914]/30 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white text-lg md:text-xl font-semibold">Galeria de Fotos</h3>
                  <button
                    onClick={handleAddPhoto}
                    className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:scale-105"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar Foto
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {editGallery.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={photo || "/placeholder.svg"}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-24 md:h-32 object-cover rounded-md"
                      />
                      <button
                        onClick={() => handleRemovePhoto(index)}
                        className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        aria-label="Remove photo"
                      >
                        <Trash2 className="w-3 h-3 md:w-4 md:h-4" />
                      </button>
                    </div>
                  ))}
                  {editGallery.length === 0 && (
                    <div className="col-span-2 md:col-span-3 text-center py-8 text-[#B3B3B3] text-sm">
                      Nenhuma foto na galeria. Clique em "Adicionar Foto" para começar.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
