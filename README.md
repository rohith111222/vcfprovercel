# VCF Pro — Premium Blog Platform

A production-ready, ultra-premium Next.js 14 blog rebuilt from [vcfpro.in](https://vcfpro.in).

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion + GSAP |
| Smooth Scroll | Lenis |
| Rich Text Editor | TipTap |
| Backend / Auth / DB | Supabase |
| Deployment | Vercel |

---

## Features

### Public
- ⚡ Ultra-smooth Lenis scrolling
- 🎬 GSAP + Framer Motion scroll-triggered animations
- 📖 Premium reading typography (Playfair Display + Plus Jakarta Sans)
- 🔍 Instant client-side blog search
- 🗂 Category browsing + filtered views
- 📄 Dynamic post pages with related posts
- 🤌 Glassmorphism navbar with animated mobile menu
- 📊 Reading progress indicator
- 🌙 Dark, grain-textured aesthetic
- 🗺 Auto-generated sitemap + robots.txt
- 🔖 Full SEO metadata + OpenGraph + JSON-LD

### Admin CMS
- 🔐 Supabase Auth (email + password)
- 📝 TipTap rich text editor (bold, italic, headings, lists, blockquote, links, images, code)
- ✏️ Create / Edit / Delete posts
- 📂 Categories + Tags
- 📋 Draft / Published workflow
- 🖼 Featured image URL
- ⏱ Auto reading-time estimation
- 🔗 Auto slug generation
- 🏷 SEO title + meta description fields (with character counters)
- 👁 Live preview link from editor

---

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/vcfpro.git
cd vcfpro
npm install
```

### 2. Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste and run `supabase/schema.sql`
3. Go to **Authentication → Providers** → enable **Email**
4. Go to **Authentication → Users** → create your admin user
5. Copy your project URL and keys from **Settings → API**

### 3. Environment Variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_SITE_URL=https://vcfpro.in
NEXT_PUBLIC_SITE_NAME=VCF Pro
```

### 4. Run Locally

```bash
npm run dev
# → http://localhost:3000
```

Admin panel: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

---

## Project Structure

```
vcfpro/
├── supabase/
│   └── schema.sql              ← Database schema + seed data
├── src/
│   ├── app/
│   │   ├── layout.tsx          ← Root layout (SEO, fonts, providers)
│   │   ├── page.tsx            ← Home page
│   │   ├── blog/
│   │   │   ├── page.tsx        ← Blog listing + search
│   │   │   └── [slug]/page.tsx ← Individual post
│   │   ├── categories/
│   │   │   ├── page.tsx        ← All categories
│   │   │   └── [slug]/page.tsx ← Category posts
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── globals.css         ← Base styles, prose, animations
│   │   ├── admin/
│   │   │   ├── login/page.tsx
│   │   │   ├── dashboard/page.tsx
│   │   │   └── posts/
│   │   │       ├── new/page.tsx
│   │   │       └── [id]/edit/page.tsx
│   │   └── api/
│   │       └── posts/
│   │           ├── route.ts    ← POST /api/posts
│   │           └── [id]/route.ts ← PUT / DELETE
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      ← Glassmorphism nav + mobile menu
│   │   │   └── Footer.tsx      ← 4-column footer
│   │   ├── ui/
│   │   │   ├── SmoothScroll.tsx
│   │   │   ├── ScrollProgress.tsx
│   │   │   ├── BlogCard.tsx    ← Post card + skeleton
│   │   │   ├── AnimatedText.tsx ← Word-reveal + FadeIn
│   │   │   ├── SearchBar.tsx
│   │   │   └── ContactForm.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── SocialFollowSection.tsx
│   │   │   └── AuthorSection.tsx
│   │   └── admin/
│   │       ├── RichTextEditor.tsx
│   │       ├── PostForm.tsx
│   │       ├── AdminDeleteButton.tsx
│   │       └── AdminSignOut.tsx
│   ├── lib/
│   │   ├── supabase.ts         ← Browser client
│   │   ├── supabase-server.ts  ← Server client + data fetchers
│   │   └── utils.ts            ← Helpers, site config, nav
│   ├── types/index.ts
│   └── middleware.ts           ← Admin route protection
```

---

## Database Schema

```
posts          — id, title, slug, content, excerpt, featured_image,
                 category_id, status, reading_time, seo_*, published_at, …
categories     — id, name, slug, description
tags           — id, name, slug
post_tags      — post_id, tag_id  (junction)
```

Row Level Security is enabled. Public users can only read published posts.
Admin operations use the service-role key via API routes.

---

## Deployment (Vercel)

### Option A — One-click script (recommended)

**Windows:** double-click `deploy.bat`

**Mac:**
```bash
chmod +x deploy.sh
./deploy.sh
```

The script installs everything, logs you in, and deploys live in one go.

### Option B — Manual via Vercel CLI

```bash
npm install -g vercel
vercel login
npm install
vercel --prod
```

### Option C — Vercel Dashboard (no CLI)

1. Push the repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo
3. Framework auto-detected as **Next.js**
4. Add environment variables (see below)
5. Click **Deploy**

### Environment Variables

Set these in **Vercel → Project → Settings → Environment Variables**:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | your service role key |
| `NEXT_PUBLIC_SITE_URL` | `https://vcfpro.in` |
| `NEXT_PUBLIC_SITE_NAME` | `VCF Pro` |

When using the CLI, Vercel will prompt you to add these during first deploy.

### Custom Domain

In Vercel → **Project → Settings → Domains** → Add `vcfpro.in`

Update DNS at your registrar:
```
A       @     76.76.21.21
CNAME   www   cname.vercel-dns.com
```

SSL is provisioned automatically.

---

## Adding Posts via Admin

1. Visit `/admin/login` — sign in with your Supabase email/password
2. Click **New Post**
3. Write your content in the TipTap editor
4. Set category, tags, featured image, SEO fields
5. Hit **Publish** — it goes live instantly

---

## Lighthouse Targets

| Metric | Target |
|---|---|
| Performance | 95+ |
| Accessibility | 95+ |
| Best Practices | 100 |
| SEO | 100 |

Achieved through: Next.js ISR, optimised images, lazy-loaded animations, no layout shift, semantic HTML, proper meta tags.

---

## Content Preserved from Original Site

All original text content from vcfpro.in is preserved exactly:

- **Site name:** VCF Pro
- **Navigation:** Home, Blog, Categories, About, Contact
- **Author:** Peter Johnson — Writer And Journalist — @PeterJohnson
- **Blog posts:** "My First Post!" + "Hello world!" (July 13, 2025)
- **About body:** Both lorem ipsum paragraphs verbatim
- **Social section:** "Follow Me On Social Media" — @PeterJohnson
- **Footer brand:** Daily News Blog
- **Footer tagline:** "Sed ut perspiciatis unde omnis iste natus…"
- **Footer links:** Why I write, My Experience, My Journey, My Goals / Home, Shop, Blog, About
- **Address:** 36-56, Kingshold Road, Chingford Mount E9 7BD, Greater London, United Kingdom

---

## License

Copyright 2025 VCF Pro. All rights reserved.
