-- ============================================================
-- ESQUEMA DE BASE DE DATOS - POLLA MUNDIAL MES DE OCCIDENTE
-- ============================================================
-- INSTRUCCIONES:
-- 1. Entra a tu proyecto en https://supabase.com
-- 2. Ve a "SQL Editor" en el menu izquierdo
-- 3. Pega TODO este archivo y dale click a "Run"
-- 4. Listo, las tablas ya existen y la app puede usarlas
-- ============================================================

-- Tabla de partidos (fase de grupos del Mundial 2026)
create table if not exists matches (
  id text primary key,
  fase text not null default 'grupos',
  grupo text not null,
  fecha date not null,
  local text not null,
  visita text not null,
  goles_local integer,
  goles_visita integer
);

-- Tabla de pronosticos de cada trabajador
create table if not exists predictions (
  id uuid default gen_random_uuid() primary key,
  user_name text not null,
  match_id text not null references matches(id),
  goles_local integer,
  goles_visita integer,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_name, match_id)
);

-- Tabla de premios configurados por el admin
create table if not exists premios (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  descripcion text,
  orden integer default 0,
  created_at timestamptz default now()
);

-- Indices para acelerar consultas frecuentes
create index if not exists idx_predictions_user on predictions(user_name);
create index if not exists idx_predictions_match on predictions(match_id);
create index if not exists idx_matches_grupo on matches(grupo);

-- Habilitar Row Level Security (RLS) pero con politicas abiertas
-- ya que el control de acceso (admin vs jugador) se maneja en la app
alter table matches enable row level security;
alter table predictions enable row level security;
alter table premios enable row level security;

-- Politicas: cualquiera con la anon key puede leer y escribir
-- (esto es intencional para esta app interna de la empresa)
create policy "Lectura publica matches" on matches for select using (true);
create policy "Escritura publica matches" on matches for all using (true);

create policy "Lectura publica predictions" on predictions for select using (true);
create policy "Escritura publica predictions" on predictions for all using (true);

create policy "Lectura publica premios" on premios for select using (true);
create policy "Escritura publica premios" on premios for all using (true);
