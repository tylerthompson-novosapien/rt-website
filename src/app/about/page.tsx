import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import { siteConfig } from "@/config/site.config"

/**
 * About page — SKELETON.
 *
 * Replace the copy below with the brand's story, team, values, etc.
 * Keep the Metadata + JSON-LD + Navigation + Breadcrumbs + main + Footer
 * structure — this is the required pattern for every page.
 */

export const metadata: Metadata = {
	title: "About",
	description: `Learn more about ${siteConfig.name}.`,
	alternates: {
		canonical: `${siteConfig.url}/about`,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: `${siteConfig.url}/about`,
		siteName: siteConfig.name,
		title: `About ${siteConfig.name}`,
		description: `Learn more about ${siteConfig.name}.`,
		images: [
			{
				url: siteConfig.ogImage.default,
				width: 1200,
				height: 630,
				alt: `About ${siteConfig.name}`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: siteConfig.social.twitter,
		creator: siteConfig.social.twitter,
		title: `About ${siteConfig.name}`,
		description: `Learn more about ${siteConfig.name}.`,
		images: [siteConfig.ogImage.default],
	},
}

export default function AboutPage() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "AboutPage",
		url: `${siteConfig.url}/about`,
		name: `About ${siteConfig.name}`,
		description: `Learn more about ${siteConfig.name}.`,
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
							items={[{ name: "Home", href: "/" }, { name: "About" }]}
						/>
					</div>

					{/* SKELETON: Page content — replace with real copy */}
					<h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
						About {siteConfig.name}
					</h1>
					<p className="text-lg text-muted-foreground mb-6">
						Replace this with a short paragraph introducing the brand — who you
						are, what you do, and why you exist.
					</p>
					<p className="text-lg text-muted-foreground mb-6">
						Add more sections as needed: mission, values, team, story.
					</p>
				</div>
			</main>

			<Footer />
		</div>
	)
}
