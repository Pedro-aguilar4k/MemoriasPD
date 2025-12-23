"use client"

import { useAuth } from "@/lib/use-auth"
import { LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function UserInfoHeader() {
  const { user, logout, isLoading } = useAuth()

  if (isLoading || !user) {
    return null
  }

  return (
    <div className="fixed top-4 left-4 z-50 flex items-center gap-2 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <span className="text-white text-sm font-medium">{user.name}</span>
      </div>

      <Button
        onClick={logout}
        variant="ghost"
        size="sm"
        className="h-8 px-2 text-white/70 hover:text-white hover:bg-white/10"
      >
        <LogOut className="w-4 h-4" />
      </Button>
    </div>
  )
}
