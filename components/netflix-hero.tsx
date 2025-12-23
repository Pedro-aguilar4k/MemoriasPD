"use client"

import { useState, useEffect } from "react"
import { Play, ImageIcon } from "lucide-react"
import { handleImageUpload } from "@/lib/file-utils"
import { PedroDanielleLogo } from "./pedro-danielle-logo"
import { useSiteConfig } from "@/hooks/use-site-config"
import { useAuth } from "@/lib/use-auth"

export function NetflixHero() {
  const [timeText, setTimeText] = useState("")
  const { heroImage, logoImage, updateHeroImage } = useSiteConfig()
  const { isAuthenticated } = useAuth()
  const [showAuthAlert, setShowAuthAlert] = useState(false)

  useEffect(() => {
    const calculateTime = () => {
      const startDate = new Date("2025-10-25T00:00:00")
      const now = new Date()

      let years = now.getFullYear() - startDate.getFullYear()
      let months = now.getMonth() - startDate.getMonth()
      let days = now.getDate() - startDate.getDate()

      if (days < 0) {
        months--
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
        days += prevMonth.getDate()
      }

      if (months < 0) {
        years--
        months += 12
      }

      const parts = []
      if (years > 0) parts.push(`${years} ${years === 1 ? "ano" : "anos"}`)
      if (months > 0) parts.push(`${months} ${months === 1 ? "mês" : "meses"}`)
      if (days > 0) parts.push(`${days} ${days === 1 ? "dia" : "dias"}`)

      setTimeText(parts.join(", "))
    }

    calculateTime()
    const interval = setInterval(calculateTime, 3600000)
    return () => clearInterval(interval)
  }, [])

  const handleChangeHeroImage = async () => {
    if (!isAuthenticated) {
      setShowAuthAlert(true)
      setTimeout(() => setShowAuthAlert(false), 3000)
      return
    }
    const base64 = await handleImageUpload()
    if (base64) {
      await updateHeroImage(base64)
    }
  }

  const scrollToSeasons = () => {
    const seasonsElement = document.getElementById("seasons")
    if (seasonsElement) {
      seasonsElement.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative h-[70vh] md:h-screen w-full flex items-center justify-center overflow-hidden">
      {showAuthAlert && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#E50914] text-white px-6 py-3 rounded-lg shadow-xl animate-fade-in-up-delay">
          Você precisa fazer login para alterar imagens
        </div>
      )}

      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={handleChangeHeroImage}
          className="bg-black/70 hover:bg-[#E50914] text-white p-2 md:p-3 rounded-full transition-all duration-200 hover:scale-110"
          aria-label="Change hero image"
        >
          <ImageIcon className="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
        <div className="absolute top-1/4 left-1/4 text-[#E50914]/20 text-6xl animate-float">❤</div>
        <div className="absolute top-1/3 right-1/4 text-[#E50914]/15 text-5xl animate-float-delay">❤</div>
        <div className="absolute bottom-1/4 left-1/3 text-[#E50914]/10 text-7xl animate-float-slow">❤</div>
        <div className="absolute bottom-1/3 right-1/3 text-[#E50914]/20 text-4xl animate-float">❤</div>
      </div>

      <div className="absolute inset-0">
        <img
          src={heroImage || "/placeholder.svg"}
          alt="Hero background"
          className="w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0F]/80 via-transparent to-[#0B0B0F]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#E50914/10,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center space-y-3 md:space-y-6 animate-romantic-fade-in">
        <div className="flex justify-center">
          {logoImage ? (
            <img
              src={logoImage || "/placeholder.svg"}
              alt="Pedro & Danielle"
              className="w-48 md:w-80 lg:w-96 h-auto animate-title-glow drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]"
            />
          ) : (
            <PedroDanielleLogo className="w-48 md:w-80 lg:w-[500px] h-auto animate-title-glow drop-shadow-2xl" />
          )}
        </div>

        <p className="text-base md:text-xl lg:text-2xl text-[#B3B3B3] font-medium animate-fade-in-up-delay">
          Uma história em temporadas
        </p>

        <button
          onClick={scrollToSeasons}
          className="inline-flex items-center gap-2 md:gap-3 bg-[#E50914] hover:bg-[#F06A6A] text-white px-5 md:px-8 py-2.5 md:py-4 rounded-md text-sm md:text-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-[#E50914]/30 mt-4 md:mt-8 animate-button-pulse"
        >
          <Play className="w-4 h-4 md:w-6 md:h-6 fill-white" />
          Ver episódios
        </button>

        <p className="text-xs md:text-sm lg:text-base text-[#B3B3B3] mt-3 md:mt-6 animate-fade-in-up-delay-2">
          No ar há {timeText || "..."}
        </p>
      </div>
    </section>
  )
}
