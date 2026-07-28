import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site.config"

/**
 * Contact page — SKELETON.
 *
 * By default this page sends visitors to the brand's booking URL (set in
 * site.config.ts). Replace with a form, additional channels, or a full
 * redirect as needed. Keep the page pattern intact.
 */

export const metadata: Metadata = {
	title: "Contact",
	description: `Get in touch with ${siteConfig.name}.`,
	alternates: {
		canonical: `${siteConfig.url}/contact`,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: `${siteConfig.url}/contact`,
		siteName: siteConfig.name,
		title: `Contact ${siteConfig.name}`,
		description: `Get in touch with ${siteConfig.name}.`,
		images: [
			{
				url: siteConfig.ogImage.default,
				width: 1200,
				height: 630,
				alt: `Contact ${siteConfig.name}`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: siteConfig.social.twitter,
		creator: siteConfig.social.twitter,
		title: `Contact ${siteConfig.name}`,
		description: `Get in touch with ${siteConfig.name}.`,
		images: [siteConfig.ogImage.default],
	},
}

export default function ContactPage() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "ContactPage",
		url: `${siteConfig.url}/contact`,
		name: `Contact ${siteConfig.name}`,
		description: `Get in touch with ${siteConfig.name}.`,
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
				<div className="max-w-2xl mx-auto text-center">
					<div className="mb-8 text-left">
						<Breadcrumbs
							items={[{ name: "Home", href: "/" }, { name: "Contact" }]}
						/>
					</div>

					<h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
						Get in touch
					</h1>
					<p className="text-lg text-muted-foreground mb-8">
						Book a call or email us at{" "}
						<a
							href={`mailto:${siteConfig.emails.general}`}
							className="underline hover:text-foreground"
						>
							{siteConfig.emails.general}
						</a>
						.
					</p>
					<Button asChild size="lg">
						<Link href={siteConfig.bookingUrl}>Book a call</Link>
					</Button>
				</div>
			</main>

			<Footer />
		</div>
	)
}
