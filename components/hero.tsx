"use client"

import { useEffect, useState } from "react"

export function Hero() {
  const [displayedText, setDisplayedText] = useState("")
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number }>>([])
  const fullText = "Pedro Aguilar & Danielle Tavares"

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(interval)
        setShowSubtitle(true)
        const newPetals = Array.from({ length: 20 }, (_, i) => ({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 2,
        }))
        setPetals(newPetals)
      }
    }, 80)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent animate-pulse-slow" />
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute w-4 h-4 text-accent/40 animate-fall pointer-events-none"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
          }}
        >
          ❤
        </div>
      ))}

      <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
        <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-balance min-h-[120px] md:min-h-[180px]">
          {displayedText}
          <span className="animate-blink">|</span>
        </h1>

        {showSubtitle && (
          <>
            <p
              className="font-mono text-xl md:text-2xl text-muted-foreground font-light tracking-wide animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
            >
              Nossa história em momentos
            </p>
            <p
              className="font-mono text-base md:text-lg text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
            >
              Um espaço para guardar nossas lembranças
            </p>
          </>
        )}
      </div>
    </section>
  )
}
