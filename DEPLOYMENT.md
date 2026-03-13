# TruVis Tech — Deployment Guide

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| CMS | Sanity v3 (headless, embedded Studio at `/studio`) |
| Animations | CSS (scroll-reveal via IntersectionObserver) + hero keyframes |
| Forms | React Hook Form + Zod validation |
| Email | Resend API |
| i18n | next-intl (EN + AR) |
| Hosting | Vercel (recommended) or DigitalOcean App Platform |

---

## 1. Prerequisites

- Node.js 18+
- pnpm / npm / yarn
- A [Sanity.io](https://sanity.io) account (free tier works)
- A [Resend](https://resend.com) account for email

---

## 2. Local Development Setup

```bash
# 1. Clone the repo
git clone <repo-url>
cd truvis-tech

# 2. Install dependencies
npm install

# 3. Copy env example
cp .env.local.example .env.local

# 4. Fill in your env vars (see below)

# 5. Run the dev server
npm run dev
# → http://localhost:3000       (website)
# → http://localhost:3000/studio (Sanity Studio)
```

---

## 3. Sanity CMS Setup

### 3.1 Create a Sanity Project

```bash
# In a new terminal
npx sanity init --project truvis-tech --dataset production
# Note the Project ID shown at the end
```

### 3.2 Set Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_editor_token_here
```

Get your token at: **Sanity Dashboard → Project → API → Tokens → Add API Token** (Editor role)

### 3.3 Populate Content

1. Visit `http://localhost:3000/studio`
2. Navigate to **Homepage** and fill in all sections
3. Add **Services**, **Industries**, **Process Steps**, **Testimonials**, **Offices**
4. Update **Navigation** and **Footer**

> The site automatically falls back to the demo data in `lib/fallback-data.ts` if Sanity is not configured — safe for initial testing.

---

## 4. Email Setup (Resend)

```bash
# .env.local
RESEND_API_KEY=re_your_key_here
CONTACT_EMAIL=tech@truvis.com
```

1. Sign up at [resend.com](https://resend.com)
2. Verify your sending domain (or use their sandbox for testing)
3. Add the API key to your environment

---

## 5. Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables on Vercel

In the Vercel dashboard → Project → Settings → Environment Variables, add:

```
NEXT_PUBLIC_SANITY_PROJECT_ID
NEXT_PUBLIC_SANITY_DATASET
NEXT_PUBLIC_SANITY_API_VERSION
SANITY_API_TOKEN
RESEND_API_KEY
CONTACT_EMAIL
NEXT_PUBLIC_SITE_URL
```

### Sanity CORS

Add your Vercel deployment URL in:
**Sanity Dashboard → Project → API → CORS Origins**

```
https://your-domain.vercel.app
https://truvistech.com
```

---

## 6. Deploy to DigitalOcean App Platform

1. Push code to GitHub/GitLab
2. Create a new App in DigitalOcean App Platform
3. Select your repo
4. Set **Build Command**: `npm run build`
5. Set **Run Command**: `npm run start`
6. Add all environment variables in the App settings
7. Set instance size: Basic ($12/mo) for starter, Professional for production

### Nginx / Custom Server

If using a raw droplet:

```nginx
server {
    listen 80;
    server_name truvistech.com www.truvistech.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name truvistech.com www.truvistech.com;

    ssl_certificate /etc/letsencrypt/live/truvistech.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/truvistech.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Start with PM2
npm install -g pm2
npm run build
pm2 start npm --name "truvis-tech" -- start
pm2 save
pm2 startup
```

---

## 7. Multi-Language (EN / AR)

The project uses `next-intl` with:
- **English**: Default locale at `/`
- **Arabic**: Available at `/ar` with RTL layout

To add more languages:
1. Add locale to `i18n.ts` → `locales` array
2. Create `messages/<locale>.json`
3. Update Sanity content with localised fields (extend schemas)

---

## 8. SEO Checklist

- [x] Next.js Metadata API with per-page `generateMetadata`
- [x] Canonical URLs with `alternates`
- [x] hreflang for EN / AR
- [x] OpenGraph + Twitter Card meta
- [x] Structured security headers
- [ ] Add `sitemap.ts` (recommended)
- [ ] Add `robots.ts` (recommended)
- [ ] Submit sitemap to Google Search Console

### Add Sitemap

```ts
// app/sitemap.ts
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://truvistech.com", lastModified: new Date(), alternates: { languages: { ar: "https://truvistech.com/ar" } } },
  ];
}
```

---

## 9. Performance

- Images: Use Next.js `<Image>` with `cdn.sanity.io` remote pattern
- Fonts: Loaded via `next/font/google` (no FOUT)
- Revalidation: 60s ISR on homepage data
- CMS: Sanity CDN enabled in production

---

## 10. Project Structure

```
truvis-tech/
├── app/
│   ├── globals.css          # Tailwind + custom CSS
│   ├── layout.tsx           # Root layout + fonts
│   ├── [locale]/
│   │   ├── layout.tsx       # Locale layout (next-intl)
│   │   └── page.tsx         # Homepage (SSR + ISR)
│   ├── api/
│   │   └── contact/route.ts # Contact form API
│   └── studio/[[...tool]]/  # Sanity Studio
├── components/
│   ├── layout/
│   │   ├── AnnouncementBar.tsx
│   │   ├── Header.tsx
│   │   ├── MobileMenu.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── TrustStrip.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Industries.tsx
│   │   ├── Process.tsx
│   │   ├── Testimonials.tsx
│   │   ├── WhyTruVis.tsx
│   │   ├── GlobalPresence.tsx
│   │   ├── CtaBand.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── ScrollReveal.tsx  # IntersectionObserver reveal
│       └── SectionEyebrow.tsx
├── sanity/
│   ├── lib/
│   │   ├── client.ts         # Sanity client + fetch helper
│   │   └── queries.ts        # GROQ queries
│   └── schemas/              # All CMS content types
│       ├── index.ts
│       ├── siteSettings.ts
│       ├── homepage.ts
│       ├── navigation.ts
│       ├── footer.ts
│       ├── service.ts
│       ├── industry.ts
│       ├── processStep.ts
│       ├── testimonial.ts
│       └── office.ts
├── lib/
│   ├── fallback-data.ts      # Demo content (pre-CMS)
│   └── utils.ts              # cn() helper
├── messages/
│   ├── en.json               # English strings
│   └── ar.json               # Arabic strings
├── i18n.ts                   # next-intl config
├── middleware.ts             # Locale routing
├── sanity.config.ts          # Sanity Studio config
├── tailwind.config.ts        # Design tokens
└── DEPLOYMENT.md             # This file
```

---

## 11. Content Editing Workflow

1. Go to `https://your-site.com/studio`
2. Log in with your Sanity account
3. Edit any section inline — changes publish instantly
4. For major layout changes, edit the React components directly

**Sanity Studio** supports:
- Rich text editing
- Media uploads
- Ordering (drag & drop for services, industries, etc.)
- Role-based access control (add team members in Sanity dashboard)

---

*Built by TruVis Tech — Abu Dhabi · London · New York · Nairobi*
