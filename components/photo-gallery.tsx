"use client"

import { useState, useEffect, useRef } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Photo {
  src: string
  caption?: string
}

const photos: Photo[] = [
  {
    src: "/romantic-couple-sunset.png",
    caption: "Nosso pôr do sol favorito",
  },
  {
    src: "/couple-laughing.png",
    caption: "Sempre rindo juntos",
  },
  {
    src: "/couple-on-beach.jpg",
    caption: "Praia e momentos perfeitos",
  },
  {
    src: "/romantic-dinner-couple.jpg",
    caption: "Jantar especial",
  },
  {
    src: "/couple-nature-walk.jpg",
    caption: "Explorando a natureza",
  },
  {
    src: "/couple-cityscape.jpg",
    caption: "Aventuras na cidade",
  },
]

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [visiblePhotos, setVisiblePhotos] = useState<Set<number>>(new Set())
  const photoRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisiblePhotos((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.2 },
    )

    photoRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedPhoto) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goToPrevious()
      } else if (e.key === "ArrowRight") {
        goToNext()
      } else if (e.key === "Escape") {
        setSelectedPhoto(null)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedPhoto, selectedIndex])

  const openPhoto = (photo: Photo, index: number) => {
    setSelectedPhoto(photo)
    setSelectedIndex(index)
  }

  const goToNext = () => {
    const nextIndex = (selectedIndex + 1) % photos.length
    setSelectedIndex(nextIndex)
    setSelectedPhoto(photos[nextIndex])
  }

  const goToPrevious = () => {
    const prevIndex = (selectedIndex - 1 + photos.length) % photos.length
    setSelectedIndex(prevIndex)
    setSelectedPhoto(photos[prevIndex])
  }

  return (
    <section className="py-20 px-4 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-accent/40 animate-fall-slow"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              fontSize: `${12 + Math.random() * 12}px`,
            }}
          >
            ❤
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="font-sans text-4xl md:text-5xl font-light text-center mb-16 text-balance">Nossas Memórias</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <button
              key={index}
              ref={(el) => (photoRefs.current[index] = el)}
              data-index={index}
              onClick={() => openPhoto(photo, index)}
              className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-muted group cursor-pointer transition-all duration-700 hover:scale-105 hover:shadow-xl hover:shadow-accent/30 ${
                visiblePhotos.has(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={photo.src || "/placeholder.svg"}
                alt={photo.caption || "Momento especial"}
                className="w-full h-full object-cover transition-all duration-[3000ms] ease-out group-hover:scale-110"
              />
              {photo.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <p className="font-mono text-sm text-white">{photo.caption}</p>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/10 transition-all hover:scale-110 z-50"
            onClick={() => setSelectedPhoto(null)}
          >
            <X className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 transition-all hover:scale-110 z-50"
            onClick={(e) => {
              e.stopPropagation()
              goToPrevious()
            }}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 transition-all hover:scale-110 z-50"
            onClick={(e) => {
              e.stopPropagation()
              goToNext()
            }}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          <div className="max-w-5xl w-full animate-zoom-in" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedPhoto.src || "/placeholder.svg"}
              alt={selectedPhoto.caption || "Momento especial"}
              className="w-full h-auto rounded-lg"
            />
            {selectedPhoto.caption && (
              <p className="font-mono text-center text-white mt-6 text-lg animate-slide-up">{selectedPhoto.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
