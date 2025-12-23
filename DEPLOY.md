# 🚀 Guia Rápido de Deploy

## Para Vercel

1. **Push para GitHub:**
   ```bash
   git add .
   git commit -m "Deploy"
   git push
   ```

2. **Conectar na Vercel:**
   - Acesse vercel.com
   - Importe o repositório
   - Deploy automático!

3. **Configurar Supabase:**
   - Execute `scripts/001_create_tables.sql` no SQL Editor do Supabase
   - Adicione as env vars na Vercel (Settings > Environment Variables):
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL`

4. **Criar usuários:**
   - No Supabase: Authentication > Users > Add User
   - Crie contas para você e sua namorada

5. **Pronto!** Acesse seu site e faça login em `/admin`

## Variáveis de Ambiente Necessárias

Já configuradas na sua workspace v0, mas precisam ser adicionadas na Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-aqui
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback
```

## Estrutura de Build

- **Framework:** Next.js 16 (App Router)
- **Build Command:** `npm run build` (automático)
- **Output Directory:** `.next` (automático)
- **Node Version:** 18.x ou superior

## Checklist Pré-Deploy

- [ ] Código no GitHub
- [ ] Script SQL executado no Supabase
- [ ] Variáveis de ambiente configuradas
- [ ] Usuários criados no Supabase
- [ ] Testado localmente com `npm run dev`

## Sincronização Funcionando?

Após o deploy, teste:
1. Faça login no PC
2. Adicione uma foto
3. Abra o site no celular
4. Faça login no celular
5. A foto deve aparecer! 🎉
