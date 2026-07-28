---
description: Scaffold a new page in the website template following the required page pattern. Use when the user says "add a page", "create a [X] page", "I need a pricing page", "build a services page", or similar. Instruction-driven — given a route, title, and purpose, writes page.tsx with full SEO/metadata/JSON-LD pattern and updates sitemap + navigation config. Enforces the page pattern documented in CLAUDE.md.
---

> **Invoke with:** `/page-builder` | **Keywords:** add page, new page, create page, build a page

## Purpose

New pages in this template MUST follow the page pattern (metadata + JSON-LD + Navigation + ThemeToggle + main#main-content + Breadcrumbs + Footer). This skill scaffolds a page that conforms and wires it into sitemap.ts and navigation.config.ts automatically.

## When to use

- User asks for a new page (pricing, services, team, case studies, etc.)
- User wants a landing page (non-campaign — campaign pages go under `/lp/` and are intentionally excluded from sitemap/nav)

**Skip if** the user wants to modify an existing page — just edit it directly.

## Inputs needed

If the user hasn't provided these, ask for them in one short message (not one by one):

1. **Route** — e.g., `pricing`, `services/consulting`, `case-studies`. The route becomes the directory under `src/app/`.
2. **Page title** — short title for `<h1>` and metadata (e.g., "Pricing").
3. **Description** — one-sentence meta description.
4. **Add to nav?** — Main nav, mobile-only, footer section (which one), or none. Default: main nav.
5. **Add to sitemap?** — Default yes. Skip for internal pages.
6. **Breadcrumbs parent?** — Default "Home". If the page belongs under another section (e.g., `services/consulting` under "Services"), specify.

## Output

### 1. Create `src/app/<route>/page.tsx`

Scaffold from this template, substituting the inputs:

```tsx
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import { siteConfig } from "@/config/site.config"

/**
 * <PAGE TITLE> page — SKELETON.
 *
 * Replace the placeholder content below with real copy.
 */

export const metadata: Metadata = {
	title: "<PAGE TITLE>",
	description: "<DESCRIPTION>",
	alternates: {
		canonical: `${siteConfig.url}/<ROUTE>`,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: `${siteConfig.url}/<ROUTE>`,
		siteName: siteConfig.name,
		title: "<PAGE TITLE> | <brand>",
		description: "<DESCRIPTION>",
		images: [
			{
				url: siteConfig.ogImage.default,
				width: 1200,
				height: 630,
				alt: "<PAGE TITLE>",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: siteConfig.social.twitter,
		creator: siteConfig.social.twitter,
		title: "<PAGE TITLE>",
		description: "<DESCRIPTION>",
		images: [siteConfig.ogImage.default],
	},
}

export default function <PascalRoute>Page() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		url: `${siteConfig.url}/<ROUTE>`,
		name: "<PAGE TITLE>",
		description: "<DESCRIPTION>",
		publisher: {
			"@type": "Organization",
			name: siteConfig.name,
			url: siteConfig.url,
		},
	}

	return (
		<div className="min-h-screen bg-background">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
			/>

			<Navigation />

			<div className="fixed top-4 right-4 z-50 hidden md:block">
				<ThemeToggle />
			</div>

			<main id="main-content" className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4">
				<div className="max-w-3xl mx-auto">
					<div className="mb-8">
						<Breadcrumbs
							items={[{ name: "Home", href: "/" }, { name: "<PAGE TITLE>" }]}
						/>
					</div>

					<h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
						<PAGE TITLE>
					</h1>
					<p className="text-lg text-muted-foreground mb-6">
						Replace this placeholder with real content.
					</p>
				</div>
			</main>

			<Footer />
		</div>
	)
}
```

Notes:
- Route with slashes → nested folder structure. `services/consulting` → `src/app/services/consulting/page.tsx`.
- Breadcrumbs with a parent: `[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Consulting" }]`.
- Use a more specific schema.org `@type` if one fits (`AboutPage`, `ContactPage`, `Service`, `FAQPage`) — default to `WebPage`.

### 2. Update `src/app/sitemap.ts`

Add a new entry in `staticPages`:

```ts
{
	url: `${baseUrl}/<ROUTE>`,
	lastModified: currentDate,
	changeFrequency: "monthly",
	priority: 0.7,
},
```

Priority: homepage is 1.0, key marketing pages 0.8, blog 0.9, legal 0.3, everything else 0.7.

### 3. Update `src/config/navigation.config.ts`

If the user chose main nav:

```ts
export const mainNavItems: NavItem[] = [
	// …existing items
	{ label: "<PAGE TITLE>", href: "/<ROUTE>" },
]
```

If the user chose a footer section, add to that section's `links`. If they chose none, skip this file.

## Validation checklist

- [ ] Page file includes all 7 pattern elements (metadata, JSON-LD, Navigation, ThemeToggle, main#main-content, Breadcrumbs, Footer)
- [ ] All URLs use `siteConfig.url` — never hardcoded
- [ ] All brand strings use `siteConfig.name` — never hardcoded
- [ ] Route added to sitemap (unless user explicitly skipped)
- [ ] Nav updated (unless user chose "none")
- [ ] Tabs not spaces, trailing commas, double quotes (Prettier-compatible)
- [ ] Run `npm run build` in your head — imports resolve, no syntax errors

## What NOT to do

- Do not skip any element of the page pattern, ever. Even an internal-only page needs it.
- Do not hardcode brand strings, URLs, or colours. Use `siteConfig` and theme tokens (`bg-primary`, `text-foreground`).
- Do not add a new UI component just for this page — use Radix primitives from `src/components/ui/`.
- Do not edit `src/app/layout.tsx`, `sitemap.ts` structure (only add to the list), or anything else outside the three files above.
- Do not commit. Leave the user to review.

## Example turn

> **User:** Add a pricing page.
>
> **Agent:** Got it. Quick inputs: title "Pricing"; short description; add to main nav? (default yes); anything I should know about the structure? One line is fine.
