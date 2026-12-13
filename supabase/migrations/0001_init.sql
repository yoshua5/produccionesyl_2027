-- Producciones YL · esquema inicial
-- Todo el acceso a datos ocurre en el servidor con la service role key.
-- RLS queda activado SIN políticas públicas: la clave anónima no puede leer ni escribir nada.

create table if not exists public.site_content (
  id text primary key,
  draft jsonb,
  published jsonb,
  updated_at timestamptz not null default now(),
  published_at timestamptz
);
alter table public.site_content enable row level security;

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text default '',
  email text not null,
  phone text not null,
  event_date date,
  city text default '',
  guests text default '',
  event_type text default '',
  services jsonb not null default '[]',
  message text default '',
  lang text default 'es',
  status text not null default 'new' check (status in ('new','contacted','closed'))
);
alter table public.quotes enable row level security;
create index if not exists quotes_created_idx on public.quotes (created_at desc);

-- Bucket público de lectura para fotos y videos (escritura solo vía URLs firmadas del servidor).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 209715200,
  array['image/jpeg','image/png','image/webp','image/avif','image/gif','image/svg+xml','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
