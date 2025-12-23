-- Tabela de temporadas
create table if not exists public.seasons (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  position integer not null,
  created_at timestamp with time zone default now()
);

-- Tabela de episódios
create table if not exists public.episodes (
  id uuid primary key default gen_random_uuid(),
  season_id uuid references public.seasons(id) on delete cascade,
  title text not null,
  date text not null,
  description text,
  cover_image text,
  position integer not null,
  created_at timestamp with time zone default now()
);

-- Tabela de fotos dos episódios (galeria)
create table if not exists public.episode_photos (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references public.episodes(id) on delete cascade,
  photo_url text not null,
  position integer not null,
  created_at timestamp with time zone default now()
);

-- Tabela de fotos extras
create table if not exists public.extra_photos (
  id uuid primary key default gen_random_uuid(),
  photo_url text not null,
  position integer not null,
  created_at timestamp with time zone default now()
);

-- Tabela de favoritos
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references public.episodes(id) on delete cascade,
  created_at timestamp with time zone default now(),
  unique(episode_id)
);

-- Tabela de configurações (hero, logo, sinopse)
create table if not exists public.site_config (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value text,
  created_at timestamp with time zone default now()
);

-- Habilitar RLS (Row Level Security)
alter table public.seasons enable row level security;
alter table public.episodes enable row level security;
alter table public.episode_photos enable row level security;
alter table public.extra_photos enable row level security;
alter table public.favorites enable row level security;
alter table public.site_config enable row level security;

-- Políticas RLS: Permitir leitura para todos, mas apenas usuários autenticados podem editar
-- LEITURA: Qualquer um pode ver (para visitantes)
create policy "seasons_select_all" on public.seasons for select using (true);
create policy "episodes_select_all" on public.episodes for select using (true);
create policy "episode_photos_select_all" on public.episode_photos for select using (true);
create policy "extra_photos_select_all" on public.extra_photos for select using (true);
create policy "favorites_select_all" on public.favorites for select using (true);
create policy "site_config_select_all" on public.site_config for select using (true);

-- ESCRITA: Apenas usuários autenticados (você e sua namorada)
create policy "seasons_insert_auth" on public.seasons for insert with check (auth.uid() is not null);
create policy "seasons_update_auth" on public.seasons for update using (auth.uid() is not null);
create policy "seasons_delete_auth" on public.seasons for delete using (auth.uid() is not null);

create policy "episodes_insert_auth" on public.episodes for insert with check (auth.uid() is not null);
create policy "episodes_update_auth" on public.episodes for update using (auth.uid() is not null);
create policy "episodes_delete_auth" on public.episodes for delete using (auth.uid() is not null);

create policy "episode_photos_insert_auth" on public.episode_photos for insert with check (auth.uid() is not null);
create policy "episode_photos_update_auth" on public.episode_photos for update using (auth.uid() is not null);
create policy "episode_photos_delete_auth" on public.episode_photos for delete using (auth.uid() is not null);

create policy "extra_photos_insert_auth" on public.extra_photos for insert with check (auth.uid() is not null);
create policy "extra_photos_update_auth" on public.extra_photos for update using (auth.uid() is not null);
create policy "extra_photos_delete_auth" on public.extra_photos for delete using (auth.uid() is not null);

create policy "favorites_insert_auth" on public.favorites for insert with check (auth.uid() is not null);
create policy "favorites_delete_auth" on public.favorites for delete using (auth.uid() is not null);

create policy "site_config_insert_auth" on public.site_config for insert with check (auth.uid() is not null);
create policy "site_config_update_auth" on public.site_config for update using (auth.uid() is not null);
create policy "site_config_delete_auth" on public.site_config for delete using (auth.uid() is not null);
