"use client"

import { useEffect, useState, useRef } from "react"

interface NetflixIntroProps {
  onComplete: () => void
}

export function NetflixIntro({ onComplete }: NetflixIntroProps) {
  const [show, setShow] = useState(true)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          await videoRef.current.play()
          console.log("[v0] Video playing successfully")
        } catch (error) {
          console.log("[v0] Autoplay prevented, waiting for user interaction:", error)
        }
      }
    }

    playVideo()

    // Fallback: pular intro se vídeo não carregar em 2 segundos
    const loadTimeout = setTimeout(() => {
      if (!videoLoaded) {
        console.log("[v0] Video load timeout, skipping intro")
        setShow(false)
        onComplete()
      }
    }, 2000)

    const timer = setTimeout(() => {
      setShow(false)
      setTimeout(onComplete, 500)
    }, 4500)

    return () => {
      clearTimeout(timer)
      clearTimeout(loadTimeout)
    }
  }, [onComplete, videoLoaded])

  const handleInteraction = () => {
    if (videoRef.current && videoRef.current.paused) {
      videoRef.current.play().catch(console.log)
    }
  }

  if (!show) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex items-center justify-center animate-fade-out overflow-hidden"
      onClick={handleInteraction}
      onTouchStart={handleInteraction}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
        onLoadedData={() => {
          console.log("[v0] Video loaded")
          setVideoLoaded(true)
        }}
        onEnded={() => {
          setShow(false)
          setTimeout(onComplete, 500)
        }}
        preload="auto"
      >
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/YTDown.com_YouTube_Netflix-New-Logo-Animation-2019_Media_GV3HUDMQ-F8_001_1080p-fVnR8ZWIAcaSoZg2pqKAzUcMsMet4j.mp4" type="video/mp4" />
      </video>

      {!videoLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  )
}
