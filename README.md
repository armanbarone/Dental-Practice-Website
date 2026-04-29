# Dental Website — Master Template

A **Next.js 16.2.4** dental clinic website platform. One codebase, infinite clients.
Each clinic gets its own URL via slug-based routing. Push to GitHub → Vercel deploys automatically.

---

## Architecture

```
clients.js          ← Single source of truth for all client data
  └── slug: "brighton-dental"

/brighton-dental    ← Vercel renders this from clients.js
/another-clinic     ← Different data, same codebase
```

## Quick Start

```bash
npm install
npm run dev
# Visit http://localhost:3000/brighton-dental
```

## Adding a New Client

1. Open `clients.js`
2. Add a new object to the `clients` array with a unique `slug`
3. Fill in all required fields (name, phone, services, doctors, etc.)
4. Commit & push → Vercel rebuilds and your new URL is live

## Client Object Fields

| Field | Type | Description |
|-------|------|-------------|
| `slug` | string | URL slug: `/your-slug` |
| `name` | string | Practice name |
| `tagline` | string | Subtitle/tagline |
| `phone` | string | Main phone number |
| `appointmentUrl` | string | Booking link (Calendly, Jane App, etc.) |
| `logo` | string | Logo URL or `/logos/yourfile.svg` |
| `primaryColor` | string | Hex color (e.g. `#1a6b8a`) |
| `accentColor` | string | Accent hex (e.g. `#d4af37`) |
| `heroImage` | string | Hero background image URL |
| `doctors` | array | Doctor objects with name, image, bio, specialties |
| `services` | array | Service objects with slug, title, image, description |
| `testimonials` | array | Patient review objects |

## Pages Generated Per Client

| Route | Description |
|-------|-------------|
| `/[slug]` | Homepage |
| `/[slug]/about` | About + Technology |
| `/[slug]/doctors` | Meet the Doctors |
| `/[slug]/services` | All Services |
| `/[slug]/services/[serviceSlug]` | Individual service |
| `/[slug]/patient-center` | Forms, Insurance, Financing |
| `/[slug]/contact` | Contact + Callback Form |

## Deploy to Vercel

1. Push this repo to GitHub
2. Connect repo in Vercel dashboard
3. No env vars required by default
4. Each push auto-deploys

## Tech Stack

- **Next.js 16.2.4** (App Router)
- **React 19**
- **Playfair Display** + **DM Sans** (Google Fonts)
- **Lucide React** (icons)
- No external CSS framework — pure CSS custom properties
- Mobile-first, responsive, WCAG-accessible
