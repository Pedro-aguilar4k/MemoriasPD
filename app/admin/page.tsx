import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogOut, Heart } from "lucide-react"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  async function signOut() {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-gradient-to-b from-[#0B0B0F] to-[#1B1B23] p-6">
      <Heart className="h-16 w-16 text-[#E50914] animate-pulse" />
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">{"Painel de Admin"}</h1>
        <p className="text-[#B3B3B3]">
          {"Logado como:"} {user.email}
        </p>
      </div>
      <form action={signOut}>
        <Button
          type="submit"
          variant="outline"
          className="bg-[#1B1B23] border-[#E50914] text-[#E50914] hover:bg-[#E50914] hover:text-white"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>
      </form>
      <div className="mt-8 text-center">
        <form
          action={async () => {
            "use server"
            redirect("/")
          }}
        >
          <Button type="submit" className="bg-[#E50914] hover:bg-[#C00813]">
            Voltar ao Site
          </Button>
        </form>
      </div>
    </div>
  )
}
