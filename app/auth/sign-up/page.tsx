"use client"

import type React from "react"

import { useState } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function SignUpPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()
  const supabase = createBrowserClient()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/admin`,
      },
    })

    setLoading(false)

    if (error) {
      setError(error.message)
    } else if (data.user) {
      setSuccess(true)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center p-4">
        <div className="bg-[#1B1B23] rounded-lg p-8 max-w-md w-full text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Verifique seu email</h2>
          <p className="text-[#B3B3B3]">
            Enviamos um link de confirmação para {email}. Clique no link para ativar sua conta.
          </p>
          <Link
            href="/"
            className="inline-block bg-[#E50914] hover:bg-[#F06A6A] text-white px-6 py-3 rounded-md font-semibold transition-colors"
          >
            Voltar ao Site
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center p-4">
      <div className="bg-[#1B1B23] rounded-lg p-8 max-w-md w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#B3B3B3] hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao Site
        </Link>

        <h1 className="text-3xl font-bold text-white mb-6">Criar Conta de Editor</h1>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#B3B3B3] mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-[#2F2F39] text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E50914]"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#B3B3B3] mb-2">
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full bg-[#2F2F39] text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E50914]"
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md text-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E50914] hover:bg-[#F06A6A] text-white py-3 rounded-md font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Criando conta..." : "Criar Conta"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#B3B3B3]">
          Já tem uma conta?{" "}
          <Link href="/auth/login" className="text-[#E50914] hover:underline">
            Fazer login
          </Link>
        </p>
      </div>
    </div>
  )
}
