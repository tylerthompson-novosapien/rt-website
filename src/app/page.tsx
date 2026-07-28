import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site.config"

/**
 * Home page — SKELETON.
 *
 * This is a placeholder. Replace hero copy, sections, and CTAs with real
 * content for the brand. The structure (metadata + JSON-LD + Navigation +
 * ThemeToggle + main + Footer) is the required pattern for every page in
 * this template — see CLAUDE.md "Page Pattern" section.
 */

export const metadata: Metadata = {
	title: siteConfig.seo.defaultTitle,
	description: siteConfig.description,
	alternates: {
		canonical: siteConfig.url,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: siteConfig.url,
		siteName: siteConfig.name,
		title: siteConfig.seo.defaultTitle,
		description: siteConfig.description,
		images: [
			{
				url: siteConfig.ogImage.default,
				width: 1200,
				height: 630,
				alt: siteConfig.seo.defaultTitle,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: siteConfig.social.twitter,
		creator: siteConfig.social.twitter,
		title: siteConfig.seo.defaultTitle,
		description: siteConfig.description,
		images: [siteConfig.ogImage.default],
	},
}

export default function HomePage() {
	const organizationSchema = {
		"@context": "https://schema.org",
		"@type": "Organization",
		"@id": `${siteConfig.url}/#organization`,
		name: siteConfig.name,
		url: siteConfig.url,
		logo: `${siteConfig.url}${siteConfig.logo.path}`,
		description: siteConfig.description,
	}

	const webPageSchema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${siteConfig.url}/#webpage`,
		url: siteConfig.url,
		name: siteConfig.seo.defaultTitle,
		description: siteConfig.description,
		isPartOf: { "@id": `${siteConfig.url}/#organization` },
	}

	return (
		<div className="min-h-screen bg-background">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
			/>

			<Navigation />

			<div className="fixed top-4 right-4 z-50 hidden md:block">
				<ThemeToggle />
			</div>

			<main id="main-content" className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4">
				<div className="max-w-5xl mx-auto">
					{/* SKELETON: Hero */}
					<section className="text-center py-16 sm:py-24">
						<h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6">
							{siteConfig.tagline}
						</h1>
						<p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
							{siteConfig.description}
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button asChild size="lg">
								<Link href={siteConfig.bookingUrl}>Get started</Link>
							</Button>
							<Button asChild variant="outline" size="lg">
								<Link href="/about">Learn more</Link>
							</Button>
						</div>
					</section>

					{/* SKELETON: Feature grid — replace with real content */}
					<section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-16">
						{[1, 2, 3].map(i => (
							<div
								key={i}
								className="bg-card border border-border rounded-lg p-6"
							>
								<h2 className="text-xl font-semibold mb-2">Feature {i}</h2>
								<p className="text-muted-foreground">
									Short description of this feature or benefit. Replace with
									real copy.
								</p>
							</div>
						))}
					</section>

					{/* SKELETON: Closing CTA */}
					<section className="text-center py-16">
						<h2 className="text-3xl sm:text-4xl font-bold mb-4">
							Ready to get started?
						</h2>
						<p className="text-lg text-muted-foreground mb-8">
							Replace this with a closing pitch and call to action.
						</p>
						<Button asChild size="lg">
							<Link href="/contact">Contact us</Link>
						</Button>
					</section>
				</div>
			</main>

			<Footer />
		</div>
	)
}
