// Adicione os logins autorizados aqui (você e sua namorada)
export const AUTHORIZED_USERS = [
  {
    email: "pedro@exemplo.com",
    password: "senha_pedro_123", // Troque por uma senha segura
    name: "Pedro",
  },
  {
    email: "danielle@exemplo.com",
    password: "senha_danielle_123", // Troque por uma senha segura
    name: "Danielle",
  },
]

// Função para validar credenciais
export function validateCredentials(email: string, password: string) {
  const user = AUTHORIZED_USERS.find((u) => u.email === email && u.password === password)
  return user || null
}
