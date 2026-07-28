/**
 * Navigation and footer link configuration.
 *
 * Single source of truth for all navigation structures across the site.
 * Update links here and both the navbar and footer will reflect the changes.
 *
 * When adding a new page, add its link to mainNavItems (and/or footerSections)
 * and to src/app/sitemap.ts.
 */

export interface NavLink {
	label: string
	href: string
	external?: boolean
}

export interface NavDropdown {
	label: string
	/** Base path used for active-state detection (e.g. "/services") */
	basePath: string
	items: NavLink[]
}

export type NavItem = NavLink | NavDropdown

export function isDropdown(item: NavItem): item is NavDropdown {
	return "items" in item
}

/** Main navigation bar links (desktop + mobile) */
export const mainNavItems: NavItem[] = [
	{ label: "Home", href: "/" },
	{ label: "About", href: "/about" },
	{ label: "Blog", href: "/blog" },
	{ label: "Contact", href: "/contact" },
]

/** Additional links that appear only in the mobile menu */
export const mobileOnlyLinks: NavLink[] = []

/** Footer column sections */
export interface FooterSection {
	title: string
	links: NavLink[]
}

export const footerSections: FooterSection[] = [
	{
		title: "Company",
		links: [
			{ label: "About", href: "/about" },
			{ label: "Contact", href: "/contact" },
		],
	},
	{
		title: "Resources",
		links: [{ label: "Blog", href: "/blog" }],
	},
]

/** Legal links shown at the bottom of the footer */
export const legalLinks: NavLink[] = [
	{ label: "Privacy Policy", href: "/privacy" },
	{ label: "Terms of Service", href: "/terms" },
	{ label: "Cookie Policy", href: "/cookies" },
]

/** Footer taglines */
export const footerTagline = {
	desktop: "Your footer tagline goes here.",
	mobile: "Your footer tagline.",
}
