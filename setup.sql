-- Cole tudo isto no Supabase → SQL Editor → New query → Run

create table if not exists public.site (
  id int primary key,
  dados jsonb not null,
  atualizado_em timestamptz default now()
);

alter table public.site enable row level security;

-- Qualquer pessoa (o site público) pode LER
drop policy if exists "site_leitura_publica" on public.site;
create policy "site_leitura_publica" on public.site
  for select using (true);

-- Só quem fez login no painel pode CRIAR / ALTERAR
drop policy if exists "site_admin_insere" on public.site;
create policy "site_admin_insere" on public.site
  for insert to authenticated with check (id = 1);

drop policy if exists "site_admin_altera" on public.site;
create policy "site_admin_altera" on public.site
  for update to authenticated using (id = 1) with check (id = 1);

-- Permissões de acesso pela API (necessário quando o "Grant API access" automático está desligado)
grant usage on schema public to anon, authenticated;
grant select on public.site to anon, authenticated;
grant insert, update on public.site to authenticated;
