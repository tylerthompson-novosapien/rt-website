import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import { siteConfig } from "@/config/site.config"

/**
 * Cookie Policy — SKELETON TEMPLATE.
 *
 * This is a generic placeholder. Replace with a real cookie policy that
 * lists the actual cookies the site sets (essential, analytics, marketing).
 * Consult a lawyer for jurisdiction-specific requirements (GDPR, UK-GDPR,
 * CCPA). Do not ship as-is.
 */

const LAST_UPDATED = "2026-01-01"

export const metadata: Metadata = {
	title: "Cookie Policy",
	description: `Cookie policy for ${siteConfig.name}.`,
	alternates: {
		canonical: `${siteConfig.url}/cookies`,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: `${siteConfig.url}/cookies`,
		siteName: siteConfig.name,
		title: `Cookie Policy | ${siteConfig.name}`,
		description: `Cookie policy for ${siteConfig.name}.`,
		images: [
			{
				url: siteConfig.ogImage.default,
				width: 1200,
				height: 630,
				alt: `${siteConfig.name} Cookie Policy`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: siteConfig.social.twitter,
		creator: siteConfig.social.twitter,
		title: `Cookie Policy | ${siteConfig.name}`,
		description: `Cookie policy for ${siteConfig.name}.`,
		images: [siteConfig.ogImage.default],
	},
}

export default function CookiesPage() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${siteConfig.url}/cookies#webpage`,
		url: `${siteConfig.url}/cookies`,
		name: `Cookie Policy | ${siteConfig.name}`,
		description: `Cookie policy for ${siteConfig.name}.`,
		dateModified: LAST_UPDATED,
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
							items={[{ name: "Home", href: "/" }, { name: "Cookie Policy" }]}
						/>
					</div>

					<h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
						Cookie Policy
					</h1>
					<p className="text-muted-foreground mb-12">
						Last updated: {LAST_UPDATED}
					</p>

					<div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-foreground">
						<p>
							<strong>Placeholder content.</strong> Replace every section below
							with a real cookie policy that lists the actual cookies{" "}
							{siteConfig.name} sets. This template is a starting skeleton only
							and is not legal advice.
						</p>

						<section>
							<h2>1. What are cookies?</h2>
							<p>Brief explanation of what cookies are and how they work.</p>
						</section>

						<section>
							<h2>2. Cookies we use</h2>
							<ul>
								<li>
									<strong>Essential</strong> — required for the site to function
									(session, consent state).
								</li>
								<li>
									<strong>Analytics</strong> — Google Analytics, Microsoft
									Clarity (loaded only after consent).
								</li>
								<li>
									<strong>Marketing</strong> — Google Tag Manager (loaded only
									after consent).
								</li>
							</ul>
						</section>

						<section>
							<h2>3. Managing your preferences</h2>
							<p>
								You can change your cookie preferences at any time via the
								cookie banner that appears on your first visit, or by clearing
								your browser&apos;s cookies for this site.
							</p>
						</section>

						<section>
							<h2>4. Third-party cookies</h2>
							<p>
								Describe any cookies set by third parties and link to their
								privacy policies where relevant.
							</p>
						</section>

						<section>
							<h2>5. Changes to this policy</h2>
							<p>Describe how updates to this policy are communicated.</p>
						</section>

						<section>
							<h2>6. Contact</h2>
							<p>
								For questions about cookies, contact{" "}
								<a
									href={`mailto:${siteConfig.emails.privacy}`}
									className="underline hover:text-foreground"
								>
									{siteConfig.emails.privacy}
								</a>
								.
							</p>
						</section>
					</div>
				</div>
			</main>

			<Footer />
		</div>
	)
}
