"use client"

import { useState, useEffect } from "react"
import type { Episode } from "@/lib/data"

interface EpisodeCardProps {
  episode: Episode
  onClick: () => void
}

export function EpisodeCard({ episode, onClick }: EpisodeCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Filter valid gallery images
  const validGallery = (episode.gallery || []).filter(
    (img) => img && typeof img === "string" && img.trim() !== "" && !img.includes("/placeholder.svg"),
  )

  // If there are real gallery images, only use those (ignore coverImage if it's a placeholder)
  // Otherwise, use coverImage if it exists
  const allImages =
    validGallery.length > 0
      ? validGallery
      : episode.coverImage && episode.coverImage.trim() !== "" && !episode.coverImage.includes("/placeholder.svg")
        ? [episode.coverImage]
        : []

  const displayImage = allImages.length > 0 ? allImages[currentImageIndex] : "/placeholder.svg?height=300&width=500"

  useEffect(() => {
    if (allImages.length <= 1) return

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [allImages.length])

  return (
    <button onClick={onClick} className="w-full text-left">
      <div className="relative overflow-hidden rounded-md bg-[#1B1B23] transition-all duration-150 hover:scale-105 hover:z-10">
        <img
          src={displayImage || "/placeholder.svg"}
          alt={episode.title}
          className="w-full h-[140px] md:h-[160px] lg:h-[180px] object-cover transition-opacity duration-500"
        />
        {allImages.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {allImages.map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? "bg-white w-4" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-150" />
        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 translate-y-2 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-150">
          <h3 className="text-white font-semibold text-base md:text-lg">{episode.title}</h3>
        </div>
      </div>
      <div className="mt-2 px-1">
        <h3 className="text-white font-medium text-sm md:text-base line-clamp-1">{episode.title}</h3>
        <p className="text-[#B3B3B3] text-xs md:text-sm mt-1">{episode.date}</p>
      </div>
    </button>
  )
}
