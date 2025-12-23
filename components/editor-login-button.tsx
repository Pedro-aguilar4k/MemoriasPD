"use client"
import { LogIn } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/use-auth"

export function EditorLoginButton() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  // Hide button when user is authenticated
  if (isAuthenticated) {
    return null
  }

  const handleLogin = () => {
    router.push("/auth/login")
  }

  return (
    <button
      onClick={handleLogin}
      className="fixed bottom-6 right-6 z-50 bg-[#E50914] hover:bg-[#F06A6A] text-white p-3 md:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 group"
      aria-label="Login como editor"
    >
      <LogIn className="w-5 h-5 md:w-6 md:h-6" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-black/90 text-white text-xs md:text-sm px-3 py-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Entrar como editor
      </span>
    </button>
  )
}
