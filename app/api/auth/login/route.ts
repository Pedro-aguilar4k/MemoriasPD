import { validateCredentials } from "@/lib/auth-config"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // Validar credenciais contra o arquivo de configuração
    const user = validateCredentials(email, password)

    if (!user) {
      return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 })
    }

    // Criar sessão simples com cookie
    const cookieStore = await cookies()
    cookieStore.set("editor-session", JSON.stringify({ email: user.email, name: user.name }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    })

    return NextResponse.json({ success: true, user: { email: user.email, name: user.name } })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Erro no servidor" }, { status: 500 })
  }
}
