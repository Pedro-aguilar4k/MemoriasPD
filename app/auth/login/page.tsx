"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/use-auth"
import { Heart } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const result = await login(email, password)

    if (!result.success) {
      setError(result.error || "Erro ao fazer login")
    }

    setIsLoading(false)
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-b from-[#0B0B0F] to-[#1B1B23] p-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <Heart className="h-12 w-12 text-[#E50914] animate-pulse" />
            <h1 className="text-2xl font-bold text-white">Pedro & Danielle</h1>
            <p className="text-sm text-[#B3B3B3]">Acesso restrito para editores</p>
          </div>
          <Card className="bg-[#1B1B23] border-[#2B2B33]">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Login de Editor</CardTitle>
              <CardDescription className="text-[#B3B3B3]">Entre com suas credenciais configuradas</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin}>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-white">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-[#0B0B0F] border-[#2B2B33] text-white"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password" className="text-white">
                      Senha
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-[#0B0B0F] border-[#2B2B33] text-white"
                    />
                  </div>
                  {error && <p className="text-sm text-[#E50914]">{error}</p>}
                  <Button type="submit" className="w-full bg-[#E50914] hover:bg-[#C00813]" disabled={isLoading}>
                    {isLoading ? "Entrando..." : "Entrar"}
                  </Button>
                  <Link href="/" className="text-center text-sm text-[#B3B3B3] hover:text-white transition-colors">
                    Voltar ao site
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
