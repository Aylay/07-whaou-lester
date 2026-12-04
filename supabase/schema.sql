-- Schéma Supabase du jeu Whaou! / Le Ster
-- À coller une fois dans Supabase > SQL Editor > Run.

create table if not exists public.participations (
	id bigint generated always as identity primary key,
	created_at timestamptz not null default now(),
	-- Jour de participation à l'heure de Paris : sert à la règle "1 participation par jour"
	participation_day date not null default ((now() at time zone 'Europe/Paris')::date),
	first_name text not null,
	last_name text not null,
	email text not null,
	ean_code text not null,
	proof_key text not null,
	proof_url text not null
);

-- 1 participation par jour et par email
create unique index if not exists participations_email_day
	on public.participations (lower(email), participation_day);

-- 1 participation par jour et par prénom + nom
create unique index if not exists participations_name_day
	on public.participations (lower(btrim(first_name)), lower(btrim(last_name)), participation_day);

-- Pour les exports filtrés par date
create index if not exists participations_day_idx
	on public.participations (participation_day, id);

-- Aucun accès public : seul le serveur (clé secret) lit et écrit.
alter table public.participations enable row level security;

-- Droits du serveur (clé secret = rôle service_role). Les projets Supabase récents ne les donnent
-- plus automatiquement aux nouvelles tables.
grant select, insert, delete on public.participations to service_role;

-- Participations que la vérification anti-robot (BotID) n'a pas pu confirmer : enregistrées, à vérifier.
alter table public.participations add column if not exists bot_suspect boolean not null default false;
