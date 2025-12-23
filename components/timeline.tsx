"use client"

import { useEffect, useRef, useState } from "react"
import { Calendar } from "lucide-react"

interface TimelineEvent {
  date: string
  title: string
  description: string
}

const events: TimelineEvent[] = [
  {
    date: "25/10/2025",
    title: "Primeiro Encontro",
    description: "O dia em que tudo começou. Nossos olhares se cruzaram e nada mais foi o mesmo.",
  },
  {
    date: "Dezembro 2025",
    title: "Primeira Viagem Juntos",
    description: "Exploramos lugares novos e criamos memórias que levaremos para sempre.",
  },
  {
    date: "Janeiro 2026",
    title: "Primeiro Aniversário",
    description: "Celebrando nossos primeiros meses juntos com alegria e gratidão.",
  },
]

export function Timeline() {
  const [visibleEvents, setVisibleEvents] = useState<Set<number>>(new Set())
  const [lineProgress, setLineProgress] = useState(0)
  const eventRefs = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleEvents((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.3 },
    )

    eventRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const section = sectionRef.current
      const sectionTop = section.offsetTop
      const sectionHeight = section.offsetHeight
      const scrollPosition = window.scrollY + window.innerHeight / 2

      if (scrollPosition > sectionTop && scrollPosition < sectionTop + sectionHeight) {
        const progress = ((scrollPosition - sectionTop) / sectionHeight) * 100
        setLineProgress(Math.min(progress, 100))
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-sans text-4xl md:text-5xl font-light text-center mb-16 text-balance">
          Momentos Importantes
        </h2>

        <div className="space-y-12 md:space-y-16 relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border/30 md:left-1/2 md:-translate-x-1/2" />
          <div
            className="absolute left-4 top-0 w-px bg-accent md:left-1/2 md:-translate-x-1/2 transition-all duration-300 shadow-[0_0_10px_rgba(var(--accent),0.5)]"
            style={{ height: `${lineProgress}%` }}
          />

          {events.map((event, index) => (
            <div key={index} ref={(el) => (eventRefs.current[index] = el)} data-index={index} className="relative">
              <div
                className={`flex flex-col md:flex-row md:items-center gap-6 md:gap-12 transition-all duration-700 ${
                  visibleEvents.has(index)
                    ? "opacity-100 translate-x-0"
                    : `opacity-0 ${index % 2 === 0 ? "-translate-x-8" : "translate-x-8"}`
                }`}
              >
                <div className={`md:w-1/2 ${index % 2 === 0 ? "md:text-right" : "md:order-2"}`}>
                  <div className="inline-flex items-center gap-2 text-muted-foreground font-mono text-sm mb-3 transition-colors hover:text-accent">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="p-6 rounded-lg bg-card/50 border border-border transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20 hover:border-accent/50 hover:-translate-y-1 group">
                    <h3 className="font-sans text-2xl md:text-3xl font-light mb-3 text-balance group-hover:text-accent transition-colors">
                      {event.title}
                    </h3>
                    <p className="font-mono text-base leading-relaxed text-muted-foreground text-pretty">
                      {event.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`absolute left-4 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-accent border-4 border-background transition-all duration-500 ${
                    visibleEvents.has(index)
                      ? "scale-100 shadow-[0_0_20px_rgba(var(--accent),0.6)] animate-pulse-glow"
                      : "scale-0"
                  }`}
                />

                <div className="md:w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
