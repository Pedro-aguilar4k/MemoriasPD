# Histórico de Mudanças do Projeto - Pedro & Danielle

## Versão 1.0 - Importação Inicial
**Data:** Início do projeto

### Características Iniciais:
- Site estilo Netflix para contar história do casal
- Sistema de temporadas e episódios
- Dados armazenados em `localStorage` (não sincronizava entre dispositivos)
- Hero section com logo e timer do relacionamento
- Intro Netflix com vídeo
- Galeria de fotos extras
- Sistema de favoritos
- Upload de fotos por URL (usando `prompt()`)

### Problemas da V1:
- Dados não sincronizavam entre PC e celular
- Sem sistema de autenticação
- Qualquer um podia editar o conteúdo
- URLs de fotos manuais eram inconvenientes
- Vídeo de intro não funcionava bem no mobile

---

## Versão 2.0 - Sistema de Upload e Gerenciamento
**Mudanças Principais:**

### 1. Sistema de Upload de Fotos
- **ANTES:** Usar URLs diretas via `prompt()`
- **DEPOIS:** Sistema de upload de arquivos com conversão para base64
- Criado utilitário `lib/file-utils.ts` para conversão de arquivos
- Substituído todos os `prompt()` por input de arquivo

### 2. Menu de Gerenciamento de Temporadas
- **NOVO:** Modal completo para gerenciar temporadas
- Componente `season-manager-modal.tsx` criado
- Funcionalidades:
  - Criar nova temporada
  - Editar título de temporadas existentes
  - Deletar temporadas (com confirmação)
- Adicionadas funções `updateSeason()` e `deleteSeason()` no hook `use-seasons.ts`

### 3. Tentativa de Logo Personalizado
- Criado componente `pedro-danielle-logo.tsx` com SVG inline
- Logo estilo manuscrito com pincelada
- Substituído por imagem PNG posteriormente

---

## Versão 3.0 - Melhorias de UX Mobile
**Mudanças Principais:**

### 1. Correções do Vídeo de Intro
- Vídeo não rodava no mobile (autoplay bloqueado)
- **CORREÇÕES:**
  - Adicionado interação por toque para forçar play
  - Melhorado CSS para preencher tela inteira
  - Adicionado spinner de carregamento
  - Fallback automático se vídeo não carregar em 2s
  - Posicionamento absoluto centralizado para todas as proporções

### 2. Sistema de Versionamento de Storage
- Criado `lib/storage-version.ts`
- Sistema para invalidar dados antigos do localStorage
- Meta tags no layout para desabilitar cache no mobile
- Logs de debug adicionados em todos os hooks

### Problemas Identificados na V3:
- Dados ainda não sincronizavam entre dispositivos
- localStorage é específico por navegador/dispositivo

---

## Versão 4.0 - Integração com Supabase (Banco de Dados)
**GRANDE MUDANÇA:** Migração de localStorage para banco de dados real

### 1. Criação do Banco de Dados
- Script SQL criado: `scripts/001_create_tables.sql`
- **Tabelas Criadas:**
  - `seasons` - Temporadas
  - `episodes` - Episódios
  - `episode_photos` - Fotos dos episódios (galeria)
  - `extra_photos` - Fotos extras
  - `favorites` - Favoritos
  - `site_config` - Configurações (hero, logo, sinopse)

### 2. Row Level Security (RLS)
- **LEITURA:** Qualquer pessoa pode ver (visitantes)
- **ESCRITA:** Apenas usuários autenticados podem editar

### 3. Clientes Supabase
- Criado `lib/supabase/client.ts` - Cliente browser
- Criado `lib/supabase/server.ts` - Cliente server
- Criado `lib/supabase/proxy.ts` - Middleware para refresh de tokens
- Arquivo `proxy.ts` criado na raiz (Next.js 16)

### 4. Migração dos Hooks
- **`hooks/use-seasons.ts`:**
  - Substituído localStorage por Supabase
  - Carrega temporadas e episódios do banco
  - Salva automaticamente no Supabase
  - Sincronização em tempo real

- **`hooks/use-photo-gallery.ts`:**
  - Migrado para Supabase
  - Galeria de fotos extras sincronizada

- **`hooks/use-site-config.ts` (NOVO):**
  - Gerencia hero image, logo e sinopse
  - Tudo sincronizado via Supabase

### 5. Páginas de Autenticação (Supabase Auth - Primeira Tentativa)
- Criado `app/auth/login/page.tsx`
- Criado `app/auth/sign-up/page.tsx`
- Criado `app/admin/page.tsx`
- Sistema usando Supabase Auth nativo

---

## Versão 5.0 - Sistema de Autenticação Simplificado
**MUDANÇA:** Removido Supabase Auth, criado sistema próprio com credenciais fixas

### 1. Autenticação Customizada
- **NOVO:** `lib/auth-config.ts` - Arquivo com credenciais fixas
- Logins configurados diretamente no código (você e sua namorada)
- Não precisa mais criar contas pelo site

### 2. API Routes de Autenticação
- `app/api/auth/login/route.ts` - Endpoint de login
- `app/api/auth/logout/route.ts` - Endpoint de logout
- `app/api/auth/me/route.ts` - Verificar usuário atual
- Usa cookies HTTP-only para sessões seguras

### 3. Hook de Autenticação
- **NOVO:** `lib/use-auth.ts`
- Hook React para verificar status de autenticação
- Retorna `user`, `isLoading`, `isAuthenticated`

### 4. Botão de Login Flutuante
- **NOVO:** `components/editor-login-button.tsx`
- Botão flutuante no canto inferior direito
- Ícone de usuário + "Entrar como Editor"
- Redireciona para `/auth/login`

### 5. Atualização da Página de Login
- Atualizado `app/auth/login/page.tsx`
- Usa sistema de autenticação customizado
- Design melhorado estilo Netflix

---

## Versão 6.0 - Proteção de Edição e Sincronização Completa
**MUDANÇA:** Autenticação obrigatória para TODAS as edições

### 1. Sinopse com Autenticação
- **ANTES:** Qualquer um podia editar a sinopse (localStorage)
- **DEPOIS:** 
  - Requer login para editar
  - Sincroniza via Supabase
  - Alerta vermelho se tentar editar sem login: "Você precisa fazer login para editar o conteúdo"

### 2. Autenticação em Todos os Pontos de Edição
Adicionado verificação de autenticação com alerta em:
- **`components/series-status.tsx`** - Gerenciar temporadas
- **`components/season-row.tsx`** - Adicionar episódio, ativar modo edição
- **`components/photo-extras.tsx`** - Adicionar fotos extras
- **`components/netflix-hero.tsx`** - Editar hero, editar logo
- **`components/episode-modal.tsx`** - Editar episódio, adicionar fotos à galeria

### 3. Sistema de Alertas
- Alerta vermelho no topo da tela
- Duração: 3 segundos
- Mensagem: "Você precisa fazer login para editar o conteúdo"
- Aparece sempre que ação não autorizada é tentada

### 4. Header com Info do Usuário
- **NOVO:** `components/user-info-header.tsx`
- Mostra nome do usuário logado no canto superior esquerdo
- Ícone de perfil
- Botão de logout
- Só aparece quando usuário está autenticado

### 5. Correções de Persistência de Autenticação
- Adicionado `credentials: "include"` nas requisições
- Cookies mantém sessão após reload da página
- Logs de debug para troubleshooting
- Verificação automática de sessão ao carregar a página

---

## Resumo das Mudanças Principais

### Armazenamento de Dados:
- **V1:** localStorage (não sincroniza)
- **V6:** Supabase PostgreSQL (sincroniza entre todos os dispositivos)

### Autenticação:
- **V1:** Nenhuma (qualquer um edita)
- **V6:** Sistema completo com credenciais fixas e proteção em todas as ações

### Upload de Fotos:
- **V1:** URLs via prompt()
- **V6:** Upload de arquivos com conversão para base64

### Gerenciamento:
- **V1:** Só podia adicionar temporadas
- **V6:** Criar, editar e deletar temporadas com modal completo

### UX Mobile:
- **V1:** Vídeo de intro não funcionava, dados não sincronizavam
- **V6:** Vídeo otimizado, sincronização completa entre dispositivos

### Sincronização:
- **V1:** Zero sincronização (localStorage local)
- **V6:** Sincronização total em tempo real via Supabase:
  - Temporadas
  - Episódios
  - Fotos (galeria e extras)
  - Hero image
  - Logo
  - Sinopse
  - Favoritos

---

## Arquivos Criados/Modificados

### Novos Arquivos:
```
lib/file-utils.ts
lib/auth-config.ts
lib/use-auth.ts
lib/supabase/client.ts
lib/supabase/server.ts
lib/supabase/proxy.ts
lib/storage-version.ts
hooks/use-site-config.ts
components/season-manager-modal.tsx
components/editor-login-button.tsx
components/user-info-header.tsx
components/pedro-danielle-logo.tsx
app/api/auth/login/route.ts
app/api/auth/logout/route.ts
app/api/auth/me/route.ts
app/auth/login/page.tsx
app/auth/sign-up/page.tsx
app/admin/page.tsx
proxy.ts
scripts/001_create_tables.sql
scripts/README.md
README.md
DEPLOY.md
GUIA_SUPABASE.md
PASSO_A_PASSO_COMPLETO.md
FAQ_SUPABASE.md
.vercelignore
```

### Arquivos Modificados:
```
hooks/use-seasons.ts - Migrado para Supabase
hooks/use-photo-gallery.ts - Migrado para Supabase
components/netflix-hero.tsx - Autenticação + Supabase
components/synopsis-section.tsx - Autenticação + Supabase
components/series-status.tsx - Autenticação
components/season-row.tsx - Autenticação
components/photo-extras.tsx - Autenticação
components/episode-modal.tsx - Autenticação
components/netflix-intro.tsx - Correções mobile
app/page.tsx - Header de usuário
app/layout.tsx - Meta tags anti-cache
```

---

## Tecnologias Utilizadas

### V1:
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- localStorage

### V6 (Atual):
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- **Supabase (PostgreSQL)**
- **Row Level Security (RLS)**
- **Autenticação customizada com cookies HTTP-only**
- **Sincronização em tempo real**

---

## Como Usar o Sistema Atual

### Para Editar o Site:
1. Clique no botão "Entrar como Editor" (canto inferior direito)
2. Digite email e senha configurados em `lib/auth-config.ts`
3. Após login, seu nome aparece no canto superior esquerdo
4. Agora você pode editar qualquer coisa:
   - Sinopse
   - Temporadas e episódios
   - Fotos
   - Hero image
   - Logo
5. Todas as mudanças sincronizam automaticamente entre todos os dispositivos

### Para Adicionar Novos Editores:
1. Abra `lib/auth-config.ts`
2. Adicione novo email e senha ao array `authorizedUsers`
3. Faça deploy novamente

---

## Segurança Implementada

1. **Autenticação obrigatória** para todas as edições
2. **Cookies HTTP-only** (não acessíveis por JavaScript malicioso)
3. **Row Level Security (RLS)** no Supabase
4. **Credenciais fixas server-side** (não expostas ao cliente)
5. **Alertas imediatos** quando ações não autorizadas são tentadas
6. **Leitura pública, escrita privada** (visitantes veem, só editores modificam)

---

## Próximos Passos Sugeridos

1. **Deploy na Vercel** seguindo o `DEPLOY.md`
2. **Configurar domínio personalizado**
3. **Popular banco de dados** com as temporadas e episódios existentes
4. **Testar sincronização** entre PC e celular
5. **Compartilhar com amigos e família**
