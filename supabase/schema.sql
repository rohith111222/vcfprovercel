-- ============================================================
-- VCF Pro — Supabase Schema
-- Run this in the Supabase SQL Editor
-- ============================================================

-- Enable extensions
create extension if not exists "uuid-ossp";

-- ============================================================
-- CATEGORIES
-- ============================================================
create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  created_at timestamptz default now()
);

-- ============================================================
-- POSTS
-- ============================================================
create table if not exists posts (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  content text,
  excerpt text,
  featured_image text,
  category_id uuid references categories(id) on delete set null,
  author_name text default 'Peter Johnson',
  author_role text default 'Writer And Journalist',
  status text not null default 'draft' check (status in ('draft', 'published')),
  reading_time int default 1,
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- TAGS
-- ============================================================
create table if not exists tags (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  created_at timestamptz default now()
);

-- ============================================================
-- POST_TAGS (junction)
-- ============================================================
create table if not exists post_tags (
  post_id uuid references posts(id) on delete cascade,
  tag_id  uuid references tags(id) on delete cascade,
  primary key (post_id, tag_id)
);

-- ============================================================
-- UPDATED_AT trigger
-- ============================================================
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger posts_updated_at
  before update on posts
  for each row execute procedure handle_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table posts     enable row level security;
alter table categories enable row level security;
alter table tags       enable row level security;
alter table post_tags  enable row level security;

-- Public: read published posts
create policy "Public can read published posts"
  on posts for select
  using (status = 'published');

-- Public: read categories + tags
create policy "Public can read categories"
  on categories for select using (true);

create policy "Public can read tags"
  on tags for select using (true);

create policy "Public can read post_tags"
  on post_tags for select using (true);

-- Admin (service role): full access — handled via service-role key in API routes

-- ============================================================
-- SEED DATA — matches original site content exactly
-- ============================================================

-- Default category
insert into categories (name, slug, description) values
  ('Uncategorized', 'uncategorized', 'General posts'),
  ('VMware', 'vmware', 'VMware and VCF topics'),
  ('Technology', 'technology', 'Technology news and insights'),
  ('Tutorials', 'tutorials', 'Step-by-step guides')
on conflict (slug) do nothing;

-- Seed posts from original site
insert into posts (
  title, slug, content, excerpt, status,
  author_name, author_role, reading_time,
  seo_title, seo_description, published_at
) values
(
  'My First Post!',
  'my-first-post',
  '<p>This is my first post on VCF Pro. Welcome to the blog!</p>',
  '',
  'published',
  'Peter Johnson',
  'Writer And Journalist',
  1,
  'My First Post! — VCF Pro',
  'The first post on VCF Pro blog.',
  '2025-07-13T16:48:44+00:00'
),
(
  'Hello world!',
  'hello-world',
  '<p>Welcome to WordPress. This is your first post. Edit or delete it, then start writing!</p>',
  'Welcome to WordPress. This is your first post. Edit or delete it, then start writing!',
  'published',
  'Peter Johnson',
  'Writer And Journalist',
  1,
  'Hello world! — VCF Pro',
  'Welcome to VCF Pro.',
  '2025-07-13T16:33:32+00:00'
)
on conflict (slug) do nothing;
