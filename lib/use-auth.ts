"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface User {
  email: string
  name: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    console.log("[v0] useAuth hook mounted")
    checkAuth()
  }, [])

  const checkAuth = async () => {
    console.log("[v0] Checking auth status...")
    try {
      const response = await fetch("/api/auth/me", {
        credentials: "include",
      })
      console.log("[v0] Auth API response status:", response.status)
      const data = await response.json()
      console.log("[v0] Auth response data:", data)

      const authenticatedUser = data.user
      setUser(authenticatedUser)

      if (authenticatedUser) {
        console.log("[v0] ✅ User authenticated:", authenticatedUser.name, "Email:", authenticatedUser.email)
        console.log("[v0] Auth check complete. isAuthenticated: true")
      } else {
        console.log("[v0] ❌ User NOT authenticated")
        console.log("[v0] Auth check complete. isAuthenticated: false")
      }
    } catch (error) {
      console.error("[v0] ❌ Error checking auth:", error)
      setUser(null)
      console.log("[v0] Auth check complete. isAuthenticated: false")
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Erro ao fazer login")
      }

      console.log("[v0] Login successful:", data.user)
      setUser(data.user)

      await new Promise((resolve) => setTimeout(resolve, 100))

      router.push("/")
      router.refresh()
      return { success: true }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : "Erro desconhecido" }
    }
  }

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      })
      console.log("[v0] User logged out")
      setUser(null)
      router.push("/")
      router.refresh()
    } catch (error) {
      console.error("[v0] Error logging out:", error)
    }
  }

  return { user, isLoading, login, logout, isAuthenticated: !!user }
}
