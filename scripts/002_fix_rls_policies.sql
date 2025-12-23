-- Remove as políticas RLS antigas que verificam auth.uid()
-- Já que estamos usando autenticação customizada (não Supabase Auth)

-- Remover políticas antigas
DROP POLICY IF EXISTS "seasons_insert_auth" ON public.seasons;
DROP POLICY IF EXISTS "seasons_update_auth" ON public.seasons;
DROP POLICY IF EXISTS "seasons_delete_auth" ON public.seasons;

DROP POLICY IF EXISTS "episodes_insert_auth" ON public.episodes;
DROP POLICY IF EXISTS "episodes_update_auth" ON public.episodes;
DROP POLICY IF EXISTS "episodes_delete_auth" ON public.episodes;

DROP POLICY IF EXISTS "episode_photos_insert_auth" ON public.episode_photos;
DROP POLICY IF EXISTS "episode_photos_update_auth" ON public.episode_photos;
DROP POLICY IF EXISTS "episode_photos_delete_auth" ON public.episode_photos;

DROP POLICY IF EXISTS "extra_photos_insert_auth" ON public.extra_photos;
DROP POLICY IF EXISTS "extra_photos_update_auth" ON public.extra_photos;
DROP POLICY IF EXISTS "extra_photos_delete_auth" ON public.extra_photos;

DROP POLICY IF EXISTS "favorites_insert_auth" ON public.favorites;
DROP POLICY IF EXISTS "favorites_delete_auth" ON public.favorites;

DROP POLICY IF EXISTS "site_config_insert_auth" ON public.site_config;
DROP POLICY IF EXISTS "site_config_update_auth" ON public.site_config;
DROP POLICY IF EXISTS "site_config_delete_auth" ON public.site_config;

-- Criar políticas RLS simples: permitir tudo
-- A autenticação é feita no lado do servidor (API routes)
create policy "seasons_all" on public.seasons for all using (true) with check (true);
create policy "episodes_all" on public.episodes for all using (true) with check (true);
create policy "episode_photos_all" on public.episode_photos for all using (true) with check (true);
create policy "extra_photos_all" on public.extra_photos for all using (true) with check (true);
create policy "favorites_all" on public.favorites for all using (true) with check (true);
create policy "site_config_all" on public.site_config for all using (true) with check (true);
