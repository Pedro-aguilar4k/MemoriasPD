"use client"

import type React from "react"

import { useEffect, useState } from "react"

interface TimeLeft {
  years: number
  months: number
  days: number
  hours: number
}

export function RelationshipTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
  })
  const [prevTime, setPrevTime] = useState<TimeLeft>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
  })
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [animatedTime, setAnimatedTime] = useState<TimeLeft>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
  })

  useEffect(() => {
    const calculateTime = () => {
      const startDate = new Date("2025-10-25T00:00:00")
      const now = new Date()

      let years = now.getFullYear() - startDate.getFullYear()
      let months = now.getMonth() - startDate.getMonth()
      let days = now.getDate() - startDate.getDate()
      let hours = now.getHours() - startDate.getHours()

      if (hours < 0) {
        days--
        hours += 24
      }

      if (days < 0) {
        months--
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
        days += prevMonth.getDate()
      }

      if (months < 0) {
        years--
        months += 12
      }

      const newTime = { years, months, days, hours }

      setPrevTime((current) => {
        setTimeLeft(newTime)
        return current
      })
    }

    calculateTime()
    const interval = setInterval(calculateTime, 3600000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (isInitialLoad && timeLeft.years >= 0) {
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      let step = 0
      const animationInterval = setInterval(() => {
        step++
        const progress = step / steps

        setAnimatedTime({
          years: Math.floor(timeLeft.years * progress),
          months: Math.floor(timeLeft.months * progress),
          days: Math.floor(timeLeft.days * progress),
          hours: Math.floor(timeLeft.hours * progress),
        })

        if (step >= steps) {
          setAnimatedTime(timeLeft)
          setIsInitialLoad(false)
          clearInterval(animationInterval)
        }
      }, stepDuration)

      return () => clearInterval(animationInterval)
    } else if (!isInitialLoad) {
      setAnimatedTime(timeLeft)
    }
  }, [timeLeft, isInitialLoad])

  const displayTime = isInitialLoad ? animatedTime : timeLeft

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-center text-muted-foreground text-lg mb-8 animate-fade-in">Estamos juntos há</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <TimeUnit
            value={displayTime.years}
            label="Anos"
            hasChanged={prevTime.years !== timeLeft.years && !isInitialLoad}
          />
          <TimeUnit
            value={displayTime.months}
            label="Meses"
            hasChanged={prevTime.months !== timeLeft.months && !isInitialLoad}
          />
          <TimeUnit
            value={displayTime.days}
            label="Dias"
            hasChanged={prevTime.days !== timeLeft.days && !isInitialLoad}
          />
          <TimeUnit
            value={displayTime.hours}
            label="Horas"
            hasChanged={prevTime.hours !== timeLeft.hours && !isInitialLoad}
          />
        </div>
      </div>
    </section>
  )
}

function TimeUnit({ value, label, hasChanged }: { value: number; label: string; hasChanged: boolean }) {
  const [showParticles, setShowParticles] = useState(false)

  useEffect(() => {
    if (hasChanged) {
      setShowParticles(true)
      setTimeout(() => setShowParticles(false), 1000)
    }
  }, [hasChanged])

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-card rounded-lg border border-border transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20 hover:border-accent/50 group">
      {showParticles && (
        <>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-accent rounded-full animate-particle"
              style={
                {
                  left: "50%",
                  top: "50%",
                  "--angle": `${i * 45}deg`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      <span
        className={`font-sans text-5xl md:text-6xl font-light text-accent tabular-nums transition-transform duration-500 ${hasChanged ? "animate-flip" : "animate-bounce-subtle"}`}
      >
        {value}
      </span>
      <span className="font-mono text-sm text-muted-foreground mt-2 uppercase tracking-wider group-hover:text-accent transition-colors">
        {label}
      </span>
    </div>
  )
}
