-- Jalankan di Supabase Dashboard > SQL Editor
create extension if not exists pgcrypto;
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 30),
  message text not null check (char_length(btrim(message)) between 3 and 500),
  created_at timestamptz not null default now()
);
create index if not exists comments_created_at_idx on public.comments (created_at desc);
alter table public.comments enable row level security;
drop policy if exists "comments_select_public" on public.comments;
drop policy if exists "comments_insert_public" on public.comments;
create policy "comments_select_public" on public.comments for select to anon, authenticated using (true);
create policy "comments_insert_public" on public.comments for insert to anon, authenticated
  with check (char_length(btrim(name)) between 2 and 30 and char_length(btrim(message)) between 3 and 500);
-- Tidak ada policy UPDATE/DELETE: dengan RLS aktif, publik otomatis tidak bisa mengubah/menghapus.
revoke update, delete on public.comments from anon, authenticated;
-- Realtime (opsional)
do $$ begin alter publication supabase_realtime add table public.comments; exception when others then null; end $$;
