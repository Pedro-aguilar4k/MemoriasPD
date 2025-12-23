"use client"

import { useState, useEffect } from "react"
import { Pencil, Check, X, Lock } from "lucide-react"
import { useAuth } from "@/lib/use-auth"
import { useSiteConfig } from "@/hooks/use-site-config"

export function SynopsisSection() {
  const { isAuthenticated } = useAuth()
  const { synopsis, updateSynopsis } = useSiteConfig()
  const [isEditing, setIsEditing] = useState(false)
  const [tempSynopsis, setTempSynopsis] = useState("")
  const [showAuthWarning, setShowAuthWarning] = useState(false)

  useEffect(() => {
    console.log("[v0] Synopsis - isAuthenticated:", isAuthenticated)
  }, [isAuthenticated])

  useEffect(() => {
    setTempSynopsis(synopsis)
  }, [synopsis])

  const handleEditClick = () => {
    if (!isAuthenticated) {
      setShowAuthWarning(true)
      setTimeout(() => setShowAuthWarning(false), 3000)
      return
    }
    setIsEditing(true)
  }

  const handleSave = async () => {
    const success = await updateSynopsis(tempSynopsis)
    if (success) {
      setIsEditing(false)
    } else {
      alert("Erro ao salvar sinopse. Tente novamente.")
    }
  }

  const handleCancel = () => {
    setTempSynopsis(synopsis)
    setIsEditing(false)
  }

  return (
    <section className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12 relative overflow-hidden">
      {showAuthWarning && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#E50914] text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-romantic-fade-in">
          <Lock className="w-5 h-5" />
          <span className="font-medium">Você precisa fazer login para editar o conteúdo</span>
        </div>
      )}

      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-10 right-10 text-[#E50914]/15 text-4xl animate-float">❤</div>
        <div className="absolute bottom-20 left-20 text-[#E50914]/10 text-3xl animate-float-delay">❤</div>
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 md:gap-4 mb-3 md:mb-4">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">Sinopse</h2>
          {!isEditing && (
            <button
              onClick={handleEditClick}
              className="p-2 hover:bg-white/10 rounded-md transition-colors duration-150 flex-shrink-0"
              aria-label="Editar sinopse"
            >
              <Pencil className="w-4 h-4 md:w-5 md:h-5 text-[#B3B3B3]" />
            </button>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-3">
            <textarea
              value={tempSynopsis}
              onChange={(e) => setTempSynopsis(e.target.value)}
              className="w-full bg-[#1A1A1F] text-white p-3 md:p-4 rounded-md border border-[#333] focus:border-[#E50914] focus:outline-none min-h-[120px] md:min-h-[150px] resize-vertical text-sm md:text-base"
              placeholder="Digite a sinopse da sua história..."
            />
            <div className="flex gap-2 md:gap-3">
              <button
                onClick={handleSave}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#F06A6A] text-white px-4 py-2 rounded-md transition-all duration-150 text-sm md:text-base"
              >
                <Check className="w-4 h-4" />
                Salvar
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#333] hover:bg-[#444] text-white px-4 py-2 rounded-md transition-all duration-150 text-sm md:text-base"
              >
                <X className="w-4 h-4" />
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm md:text-base lg:text-lg text-[#B3B3B3] leading-relaxed">{synopsis}</p>
        )}
      </div>
    </section>
  )
}
