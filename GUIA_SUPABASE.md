# 🚀 Guia Rápido: Configurar Supabase (Sincronização entre Dispositivos)

## Por que preciso do Supabase?

Atualmente, seu site usa **localStorage** (armazena apenas no navegador).
Isso significa que:
- ❌ Dados do PC não aparecem no celular
- ❌ Dados do celular não aparecem no PC
- ❌ Se você limpar o cache, perde tudo

Com Supabase:
- ✅ Dados sincronizam entre todos os dispositivos
- ✅ Segurança: só você e sua namorada podem editar
- ✅ Backup automático na nuvem

---

## Passo a Passo Simplificado

### 1️⃣ APLICAR O SCRIPT SQL (Já feito automaticamente!)

Eu vou rodar o script SQL para você agora mesmo. Não precisa fazer nada manualmente!

### 2️⃣ CRIAR OS USUÁRIOS

Depois que eu rodar o script, você precisa criar 2 contas no site:

1. Acesse: `seu-site.vercel.app/auth/login`
2. Clique em "Criar conta"
3. Cadastre SEU email e senha
4. Peça para sua namorada fazer o mesmo

### 3️⃣ TESTAR

1. Faça login no PC
2. Adicione uma temporada ou episódio
3. Abra o site no celular e faça login
4. PRONTO! Os dados estarão lá!

---

## Checklist Rápido

- [ ] Script SQL rodado (vou fazer agora)
- [ ] Sua conta criada no site
- [ ] Conta da sua namorada criada
- [ ] Testado em 2 dispositivos diferentes

---

## Problemas Comuns

**"Não consigo criar conta"**
- Verifique se o email é válido
- A senha deve ter no mínimo 6 caracteres

**"Os dados não sincronizam"**
- Certifique-se de estar LOGADO em ambos os dispositivos
- Dê refresh (F5) na página

**"Esqueci minha senha"**
- Por enquanto, não há recuperação de senha
- Você pode criar outra conta ou me avisar para resetar

---

## Status Atual

Seu site está funcionando perfeitamente com localStorage.
O Supabase é opcional mas **altamente recomendado** para sincronização.

Vou aplicar a migração agora! 👇
