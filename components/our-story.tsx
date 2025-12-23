"use client"

import { useState, useEffect, useRef } from "react"
import { Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"

export function OurStory() {
  const [isEditing, setIsEditing] = useState(false)
  const [story, setStory] = useState(
    `Nossa história começou de uma forma especial e inesperada. Desde o primeiro momento, soubemos que havia algo diferente entre nós.

Cada dia juntos é uma nova aventura, cada momento compartilhado se torna uma memória preciosa que guardamos no coração.

Este espaço é nosso refúgio digital, onde preservamos os momentos que nos definem como casal e celebramos o amor que cresce a cada dia.`,
  )
  const [visibleParagraphs, setVisibleParagraphs] = useState<Set<number>>(new Set())
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([])

  useEffect(() => {
    if (isEditing) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleParagraphs((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.2 },
    )

    paragraphRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [isEditing, story])

  return (
    <section className="py-20 px-4 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5 animate-gradient" />
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.1" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,50 Q250,20 500,50 T1000,50 T1500,50 T2000,50"
            fill="none"
            stroke="url(#wave-gradient)"
            strokeWidth="2"
            className="animate-wave"
          />
          <path
            d="M0,80 Q250,50 500,80 T1000,80 T1500,80 T2000,80"
            fill="none"
            stroke="url(#wave-gradient)"
            strokeWidth="2"
            className="animate-wave-slow"
          />
        </svg>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-sans text-4xl md:text-5xl font-light text-balance">Nossa História</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsEditing(!isEditing)}
            className="shrink-0 transition-all duration-300 hover:scale-110 hover:bg-accent/10 hover:text-accent"
          >
            <Pencil className="h-5 w-5" />
          </Button>
        </div>

        {isEditing ? (
          <textarea
            value={story}
            onChange={(e) => setStory(e.target.value)}
            className="w-full min-h-[300px] p-6 bg-background border border-border rounded-lg font-mono text-base leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
          />
        ) : (
          <div className="space-y-4 font-mono text-base md:text-lg leading-relaxed text-foreground/90 text-pretty">
            {story.split("\n\n").map((paragraph, index) => (
              <p
                key={index}
                ref={(el) => (paragraphRefs.current[index] = el)}
                data-index={index}
                className={`transition-all duration-700 ${
                  visibleParagraphs.has(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
