create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_slug_unique unique (slug),
  constraint categories_slug_format_check
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint categories_name_trimmed_check
    check (name = btrim(name) and name <> ''),
  constraint categories_timestamps_order_check
    check (updated_at >= created_at)
);

create function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_updated_at() from public;

create trigger categories_set_updated_at
before update on public.categories
for each row
execute function public.set_updated_at();

alter table public.categories enable row level security;

revoke all on table public.categories from anon, authenticated;
grant select on table public.categories to anon, authenticated;

create policy categories_select_active
on public.categories
for select
to anon, authenticated
using (is_active);

insert into public.categories (slug, name)
values
  ('cultura', 'Cultura'),
  ('esportes', 'Esportes'),
  ('educacao', 'Educação')
on conflict (slug) do nothing;
