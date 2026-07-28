/**
 * Central site configuration.
 *
 * This is the single source of truth for brand identity, URLs, SEO defaults,
 * analytics IDs, and CMS settings. Update the values below to rebrand the
 * entire site. Environment variables (.env.local) override these defaults in
 * production — see README.md for the full list.
 */

export const siteConfig = {
	/** Brand identity */
	name: "Your Brand",
	nameStyled: {
		prefix: "Your",
		suffix: "Brand",
	},
	tagline: "Your one-line tagline goes here",
	description:
		"Short description of what you do and who you do it for. This text is used as the default meta description and OpenGraph description.",

	/** URLs */
	url: process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com",
	bookingUrl: "https://cal.com/your-handle/30min",

	/** Contact */
	emails: {
		general: "hello@yourdomain.com",
		privacy: "privacy@yourdomain.com",
		team: "team@yourdomain.com",
	},

	/** Social */
	social: {
		twitter: "@yourhandle",
	},

	/** Assets */
	logo: {
		path: "/logo.svg",
		pngPath: "/logo.png",
		alt: "Your Brand Logo",
	},
	ogImage: {
		default: "/og-image.jpg",
		blog: "/og-blog.jpg",
		blogPost: "/og-blog-post.jpg",
	},
	favicon: {
		themeColor: "#000000",
	},

	/** SEO defaults */
	seo: {
		titleTemplate: "%s | Your Brand",
		defaultTitle: "Your Brand — Your one-line tagline goes here",
		keywords: ["keyword one", "keyword two", "keyword three"],
	},

	/** Analytics — set real IDs via .env.local in production */
	analytics: {
		gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
		gaId: process.env.NEXT_PUBLIC_GA_ID || "",
		clarityId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "",
	},

	/**
	 * Sanity CMS — set real IDs via .env.local before shipping.
	 * The "placeholder" default lets `next build` succeed on a fresh clone
	 * without a real Sanity project. Blog pages will render empty until a
	 * real NEXT_PUBLIC_SANITY_PROJECT_ID is configured.
	 */
	sanity: {
		projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder",
		dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
		apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
	},

	/** Copyright */
	copyright: `© ${new Date().getFullYear()} Your Brand. All rights reserved.`,
} as const

export type SiteConfig = typeof siteConfig
