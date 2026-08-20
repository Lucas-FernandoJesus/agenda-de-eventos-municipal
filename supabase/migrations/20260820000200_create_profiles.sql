create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_display_name_trimmed_check
    check (
      display_name is null
      or (display_name = btrim(display_name) and display_name <> '')
    ),
  constraint profiles_timestamps_order_check
    check (updated_at >= created_at)
);
