# NS Website Template

A production-ready Next.js 15 website template with analytics, SEO, a Sanity CMS blog, and a full design system — a blank slate ready for any brand, built to be customised with Claude Code.

## What's Included

- Next.js 15 with React 19 and Turbopack
- Full dark/light theme system with Tailwind CSS
- Radix UI primitive component library
- Google Tag Manager, Google Analytics, Microsoft Clarity, Vercel Analytics
- SEO infrastructure — sitemaps, robots, RSS, JSON-LD, breadcrumbs, metadata
- Sanity CMS blog with categories, authors, and Portable Text rendering
- Cookie consent wired to conditional analytics loading
- Mobile-responsive navigation and footer
- Local `.claude/` with a template skill, frontend-design skill, and B2B copywriter agent

## What You Get on a Fresh Clone

- **Skeleton pages** at `/`, `/about`, `/contact` — placeholder copy with the full SEO/metadata/JSON-LD pattern already wired in. Use these as reference implementations for every page you build.
- **Legal templates** at `/privacy`, `/terms`, `/cookies` — generic placeholder content, not legal advice. Replace before launch.
- **Blog platform** at `/blog` and `/author/[slug]` — fully generic Sanity-backed, works once you connect a Sanity project.
- **Placeholder brand** — `"Your Brand"` in `site.config.ts`, generic SVG logo in `public/logo.svg`, neutral grayscale theme.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Claude Code](https://claude.ai/code) (recommended — the template is designed to be customised with Claude)

### Setup

```bash
# 1. Clone this template
git clone <this-repo-url> my-website

# 2. Move into the directory
cd my-website

# 3. Install dependencies
npm install

# 4. Start Claude Code
claude
```

That's it. Claude reads `CLAUDE.md`, knows the entire codebase — what's safe to change, what's infrastructure, and how everything connects. Tell it what you want:

- _"Set up this site for my company Acme Corp"_
- _"Change the colour scheme to dark navy and gold"_
- _"Rewrite the homepage for a B2B cybersecurity company"_
- _"Add a Pricing page"_
- _"Set up my Google Analytics and Sanity CMS"_

### Without Claude Code

You can also customise manually:

1. `src/config/site.config.ts` — Brand name, domain, emails, social, analytics IDs
2. `src/config/navigation.config.ts` — Navigation and footer links
3. `src/config/blog.config.ts` — Blog categories
4. `src/app/globals.css` — Colour palette (CSS variables in `:root` and `[data-theme="dark"]`)
5. `public/` — Logo (`logo.svg`), favicons, OG images
6. Page content in `src/app/*/page.tsx` files

Create `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_PROJECT_ID=your-clarity-id
NEXT_PUBLIC_SANITY_PROJECT_ID=your-sanity-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

These override defaults in `site.config.ts`. In production, set them in your hosting provider's environment settings.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Rules of the Road

The template protects production-tested infrastructure — analytics, SEO, blog platform, theme system, UI primitives. These are locked and must not be modified. Everything that flows _through_ the infrastructure (brand, colours, content, pages, navigation) is yours to change.

Every new page must follow the **page pattern** documented in `CLAUDE.md`: metadata export, JSON-LD schema, `<Navigation />`, `<ThemeToggle />`, `<main id="main-content">`, `<Breadcrumbs />`, `<Footer />`. The skeleton pages are reference implementations.

See `CLAUDE.md` for the complete contributor guide, code conventions, and guardrails.

## Deploy

Deploys to [Vercel](https://vercel.com) (recommended), Netlify, or any Next.js-compatible host. Set environment variables in the hosting provider's dashboard.

## License

MIT
