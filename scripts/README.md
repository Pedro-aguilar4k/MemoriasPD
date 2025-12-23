# Scripts SQL para Supabase

## Como Executar

### Opção 1: Pelo Supabase Dashboard (Recomendado)

1. Acesse [supabase.com](https://supabase.com)
2. Entre no seu projeto
3. Vá em **SQL Editor** no menu lateral
4. Clique em **New Query**
5. Copie e cole o conteúdo de `001_create_tables.sql`
6. Clique em **Run** ou pressione `Ctrl/Cmd + Enter`

### Opção 2: Pelo v0 (se disponível)

Os scripts podem ser executados diretamente do v0 se o projeto estiver conectado ao Supabase.

## Scripts Disponíveis

### 001_create_tables.sql

Cria as tabelas principais do sistema:

- **seasons** - Armazena as temporadas
- **episodes** - Armazena os episódios de cada temporada
- **photos** - Galeria de fotos extras
- **site_config** - Configurações do site (logo, hero image, etc)

**Row Level Security (RLS):**
- ✅ Qualquer pessoa pode **visualizar** (SELECT)
- 🔒 Apenas usuários autenticados podem **adicionar/editar/deletar**

## Verificar se Funcionou

Execute este SQL para verificar:

```sql
-- Ver todas as tabelas criadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Verificar políticas RLS
SELECT * FROM pg_policies WHERE schemaname = 'public';
```

Você deve ver as 4 tabelas: `seasons`, `episodes`, `photos`, `site_config`

## Próximos Passos

Após executar o script:

1. ✅ Crie os usuários em Authentication > Users
2. ✅ Configure as variáveis de ambiente na Vercel
3. ✅ Faça login no site em `/admin`
4. ✅ Comece a adicionar memórias!
