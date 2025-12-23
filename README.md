# Pedro & Danielle - Site de Memórias do Casal

Site romântico estilo Netflix para guardar memórias e histórias do casal em formato de temporadas e episódios.

## 🚀 Deploy na Vercel

### Passo 1: Preparar o repositório Git

```bash
# Inicializar git (se ainda não foi feito)
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit"

# Conectar com seu repositório GitHub
git remote add origin https://github.com/seu-usuario/seu-repositorio.git

# Enviar para o GitHub
git push -u origin main
```

### Passo 2: Deploy na Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em "Add New Project"
3. Importe seu repositório do GitHub
4. A Vercel vai detectar automaticamente que é um projeto Next.js
5. Clique em "Deploy"

### Passo 3: Configurar Supabase

#### 3.1 - Executar o Script SQL

1. Acesse seu projeto Supabase em [supabase.com](https://supabase.com)
2. Vá em "SQL Editor"
3. Copie e cole o conteúdo do arquivo `scripts/001_create_tables.sql`
4. Execute o script para criar as tabelas

#### 3.2 - Adicionar Variáveis de Ambiente na Vercel

No painel da Vercel, vá em:
- Settings > Environment Variables

Adicione as seguintes variáveis (você encontra elas no Supabase em Settings > API):

```
NEXT_PUBLIC_SUPABASE_URL=sua-url-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback
```

#### 3.3 - Criar Usuários

1. Vá em Authentication > Users no Supabase
2. Clique em "Add User" 
3. Crie contas para você e sua namorada com email e senha
4. Anote as senhas para fazer login no site

### Passo 4: Acessar o Site

Após o deploy, você terá uma URL como `https://seu-projeto.vercel.app`

- Para visualizar: Acesse a URL principal
- Para administrar: Acesse `https://seu-projeto.vercel.app/admin` e faça login

## 📱 Sincronização entre Dispositivos

Com o Supabase configurado, todas as alterações feitas no PC sincronizam automaticamente com o celular e vice-versa!

## 🔒 Segurança

- Apenas usuários autenticados (você e sua namorada) podem adicionar, editar ou deletar conteúdo
- Todos podem visualizar o site (perfeito para compartilhar com amigos e família)
- As senhas são criptografadas pelo Supabase
- Row Level Security (RLS) protege os dados

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Rodar localmente
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 📂 Estrutura do Projeto

```
├── app/                    # Páginas Next.js
│   ├── page.tsx           # Página principal
│   ├── admin/             # Área administrativa
│   └── auth/              # Login e autenticação
├── components/            # Componentes React
├── hooks/                 # Hooks customizados
├── lib/                   # Utilitários e Supabase
├── scripts/               # Scripts SQL
└── public/                # Arquivos estáticos
```

## 🎨 Funcionalidades

- ✅ Intro estilo Netflix
- ✅ Hero com contagem de tempo juntos
- ✅ Sistema de temporadas e episódios
- ✅ Upload de fotos por arquivo
- ✅ Galeria de fotos extras
- ✅ Edição de episódios com modal
- ✅ Gerenciamento de temporadas
- ✅ Sistema de favoritos
- ✅ Sincronização entre dispositivos
- ✅ Autenticação e segurança
- ✅ Responsivo (mobile e desktop)

## 🐛 Problemas Comuns

### O site não sincroniza entre dispositivos

- Certifique-se de que executou o script SQL no Supabase
- Verifique se as variáveis de ambiente estão corretas na Vercel
- Faça logout e login novamente

### Erro ao fazer upload de fotos

- Verifique se está logado (acesse /admin)
- Certifique-se de que o arquivo é uma imagem válida

### Vídeo da intro não toca no celular

- Toque na tela para forçar a reprodução (alguns navegadores bloqueiam autoplay)

## 💝 Feito com Amor

Este site foi criado para guardar as memórias especiais de Pedro & Danielle.
