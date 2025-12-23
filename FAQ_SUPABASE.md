# ❓ Perguntas Frequentes - Supabase

## 🔐 Segurança & Autenticação

### Como faço login no site?
Acesse: `https://couplememorywebsite.vercel.app/auth/login`

### Como crio uma conta?
Acesse: `https://couplememorywebsite.vercel.app/auth/sign-up`

### Preciso estar logado para ver o site?
**Não!** Qualquer pessoa pode visitar e ver todo o conteúdo. Login é apenas para editar.

### Quem pode editar o site?
Apenas usuários autenticados (você e sua namorada).

### Como funciona a segurança RLS?
- **SELECT (ler):** Qualquer pessoa (visitantes)
- **INSERT/UPDATE/DELETE (editar):** Apenas usuários autenticados

---

## 💾 Dados & Sincronização

### Onde os dados ficam salvos agora?
Atualmente no **localStorage** do navegador (local, não sincroniza).

### Como ativar a sincronização?
Precisa migrar os hooks para usar Supabase ao invés do localStorage.

### Os dados antigos vão ser perdidos?
Não! Vou criar uma função de importação que transfere tudo do localStorage para o Supabase.

### Quanto espaço tenho no Supabase?
O plano gratuito do Supabase oferece:
- 500 MB de banco de dados
- 1 GB de transferência por mês
- Projetos ilimitados

---

## 📱 Dispositivos

### Como sincronizar entre PC e celular?
Após migrar para Supabase, basta fazer login no mesmo dispositivo e os dados sincronizam automaticamente!

### Preciso fazer login em todos os dispositivos?
Sim, para editar. Para apenas visualizar, não precisa.

### Os dados atualizam em tempo real?
Não em tempo real, mas quando você recarrega a página ou navega, puxa os dados mais recentes.

---

## 🖼️ Upload de Fotos

### As fotos ficam onde?
São convertidas para base64 e salvas diretamente no banco de dados Supabase.

### Qual o limite de tamanho das fotos?
Recomendo fotos de até 2-3 MB para não deixar o site lento. Fotos muito grandes podem demorar para carregar.

### Posso usar fotos do celular?
Sim! O sistema de upload funciona em qualquer dispositivo.

---

## 🛠️ Desenvolvimento & Deploy

### Como fazer deploy na Vercel?
Siga o guia em `DEPLOY.md` ou `README.md`.

### Preciso configurar variáveis de ambiente?
Sim, as variáveis do Supabase já estão configuradas no projeto v0, mas você precisa configurá-las na Vercel ao fazer deploy.

### Como rodar localmente?
```bash
npm install
npm run dev
```

---

## 🐛 Problemas Comuns

### O site não carrega no celular
- Limpe o cache do navegador
- Tente em modo anônimo
- Verifique sua conexão com internet

### Não consigo fazer login
- Verifique se confirmou o email de cadastro
- Tente resetar a senha
- Verifique se digitou o email corretamente

### As mudanças não aparecem em outro dispositivo
- Recarregue a página
- Verifique se está usando a mesma conta
- Certifique-se de que a migração para Supabase foi feita

### Upload de foto não funciona
- Verifique o tamanho da foto (máximo recomendado: 2-3 MB)
- Tente com uma foto menor
- Verifique se está logado

---

**Mais dúvidas?** É só me chamar! 🚀
