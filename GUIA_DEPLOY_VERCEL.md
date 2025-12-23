# Guia Completo de Deploy na Vercel

## Pré-requisitos
- Conta no GitHub
- Conta na Vercel
- Conta no Supabase (já configurada)

## Passo 1: Preparar o Código

### 1.1 - Configurar Credenciais de Login

Edite o arquivo `lib/auth-config.ts` e adicione seus emails e senhas:

```typescript
export const AUTHORIZED_USERS = [
  {
    email: "seu-email@exemplo.com",
    password: "sua-senha-segura",
    name: "Seu Nome"
  },
  {
    email: "email-namorada@exemplo.com",
    password: "senha-dela",
    name: "Nome Dela"
  }
]
```

**IMPORTANTE:** Use senhas fortes e diferentes das suas senhas principais!

### 1.2 - Verificar o Script SQL

O script `scripts/002_fix_rls_policies.sql` DEVE ser executado no Supabase antes do deploy para corrigir as políticas de segurança.

## Passo 2: Executar Script SQL no Supabase

1. Acesse [supabase.com/dashboard](https://supabase.com/dashboard)
2. Selecione seu projeto: **supabase-fuchsia-school**
3. Clique em **SQL Editor** no menu lateral
4. Clique em **New Query**
5. Copie e cole o conteúdo de `scripts/002_fix_rls_policies.sql`
6. Clique em **Run** para executar

Você deve ver a mensagem: "Success. No rows returned"

## Passo 3: Push para o GitHub

```bash
# Inicializar git (se ainda não foi feito)
git init

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "Deploy ready: Fixed auth and removed logo edit button"

# Criar repositório no GitHub e conectar
git remote add origin https://github.com/seu-usuario/seu-repositorio.git

# Enviar para o GitHub
git push -u origin main
```

## Passo 4: Deploy na Vercel

### 4.1 - Importar Projeto

1. Acesse [vercel.com](https://vercel.com/new)
2. Clique em **Import Project**
3. Selecione seu repositório do GitHub
4. A Vercel detecta automaticamente Next.js

### 4.2 - Configurar Variáveis de Ambiente

**ANTES** de clicar em "Deploy", adicione as seguintes variáveis de ambiente:

No Supabase (Settings > API), copie:
- **Project URL** → Use como `NEXT_PUBLIC_SUPABASE_URL`
- **anon public** key → Use como `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Na Vercel, adicione:

```
NEXT_PUBLIC_SUPABASE_URL=https://qapriifmrvnucmicmlkc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
```

### 4.3 - Deploy

1. Clique em **Deploy**
2. Aguarde 2-3 minutos
3. Seu site estará no ar em `https://seu-projeto.vercel.app`

## Passo 5: Testar o Site

### 5.1 - Testar Login

1. Acesse `https://seu-projeto.vercel.app`
2. Clique no botão flutuante de login (canto inferior direito)
3. Faça login com as credenciais do `auth-config.ts`
4. Você deve ver seu nome no canto superior esquerdo

### 5.2 - Testar Edição

Após fazer login, teste:
- ✅ Editar sinopse
- ✅ Adicionar temporada
- ✅ Adicionar episódio
- ✅ Fazer upload de fotos
- ✅ Gerenciar temporadas

### 5.3 - Testar Sincronização

1. Faça uma alteração no PC (adicione uma foto, por exemplo)
2. Abra o site no celular
3. Recarregue a página
4. A foto deve aparecer automaticamente

## Problemas Comuns

### Erro: "row violates row-level security policy"

**Causa:** O script SQL não foi executado no Supabase.

**Solução:**
1. Execute `scripts/002_fix_rls_policies.sql` no SQL Editor do Supabase
2. Faça re-deploy na Vercel (Settings > Deployments > Redeploy)

### Não consigo fazer login após deploy

**Causa:** As credenciais do `auth-config.ts` estão incorretas.

**Solução:**
1. Verifique se o email e senha estão corretos em `lib/auth-config.ts`
2. Faça commit e push para o GitHub
3. A Vercel vai re-deployar automaticamente

### O botão de login não aparece

**Causa:** Você já está logado.

**Solução:** O botão desaparece quando você está autenticado. Seu nome aparece no canto superior esquerdo.

### Dados não sincronizam entre dispositivos

**Causa:** As variáveis de ambiente do Supabase não estão configuradas na Vercel.

**Solução:**
1. Vá em Settings > Environment Variables na Vercel
2. Adicione `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Faça re-deploy

## Atualizações Futuras

### Para atualizar o site após mudanças:

```bash
# Fazer alterações no código
# ...

# Commit e push
git add .
git commit -m "Descrição das mudanças"
git push

# A Vercel detecta automaticamente e faz re-deploy
```

## Segurança

- ✅ Senhas são validadas server-side
- ✅ Sessões usam cookies HTTP-only
- ✅ RLS desabilitado (segurança via autenticação customizada)
- ✅ Apenas usuários em `auth-config.ts` podem editar
- ✅ Visitantes podem apenas visualizar

## Suporte

Se encontrar problemas:
1. Verifique os logs na Vercel (Deployments > View Function Logs)
2. Verifique o console do navegador (F12)
3. Certifique-se de que o script SQL foi executado corretamente

---

Seu site está pronto para o mundo! 🚀💝
