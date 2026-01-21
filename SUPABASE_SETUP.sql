-- 2026 To-Do App - Supabase Database Schema
-- Run this in your Supabase SQL Editor

-- Items table
create table items (
  id uuid primary key default gen_random_uuid(),
  bucket text not null check (bucket in ('kids', 'me', 'family')),
  title text not null,
  due_date date,
  is_complete boolean not null default false,
  created_at timestamptz not null default now()
);

-- Steps table
create table steps (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references items(id) on delete cascade,
  title text not null,
  description text,
  due_date date,
  is_complete boolean not null default false,
  created_at timestamptz not null default now()
);

-- Index for faster queries
create index idx_items_bucket on items(bucket);
create index idx_steps_item_id on steps(item_id);
