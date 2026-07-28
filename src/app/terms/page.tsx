import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import { siteConfig } from "@/config/site.config"

/**
 * Terms of Service — SKELETON TEMPLATE.
 *
 * This is a generic placeholder. Replace with real terms written for the
 * brand's jurisdiction and services. Consult a lawyer — do not ship this
 * as-is. Update the "Last updated" date and every section.
 */

const LAST_UPDATED = "2026-01-01"

export const metadata: Metadata = {
	title: "Terms of Service",
	description: `Terms of service for ${siteConfig.name}.`,
	alternates: {
		canonical: `${siteConfig.url}/terms`,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: `${siteConfig.url}/terms`,
		siteName: siteConfig.name,
		title: `Terms of Service | ${siteConfig.name}`,
		description: `Terms of service for ${siteConfig.name}.`,
		images: [
			{
				url: siteConfig.ogImage.default,
				width: 1200,
				height: 630,
				alt: `${siteConfig.name} Terms of Service`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: siteConfig.social.twitter,
		creator: siteConfig.social.twitter,
		title: `Terms of Service | ${siteConfig.name}`,
		description: `Terms of service for ${siteConfig.name}.`,
		images: [siteConfig.ogImage.default],
	},
}

export default function TermsPage() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${siteConfig.url}/terms#webpage`,
		url: `${siteConfig.url}/terms`,
		name: `Terms of Service | ${siteConfig.name}`,
		description: `Terms of service for ${siteConfig.name}.`,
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
							items={[
								{ name: "Home", href: "/" },
								{ name: "Terms of Service" },
							]}
						/>
					</div>

					<h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
						Terms of Service
					</h1>
					<p className="text-muted-foreground mb-12">
						Last updated: {LAST_UPDATED}
					</p>

					<div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-foreground">
						<p>
							<strong>Placeholder content.</strong> Replace every section below
							with real terms written for {siteConfig.name}. This template is a
							starting skeleton only and is not legal advice.
						</p>

						<section>
							<h2>1. Acceptance</h2>
							<p>
								By accessing the {siteConfig.name} website or services, you
								agree to these terms.
							</p>
						</section>

						<section>
							<h2>2. Services</h2>
							<p>
								Describe what the services are and any eligibility criteria.
							</p>
						</section>

						<section>
							<h2>3. Accounts</h2>
							<p>Describe account responsibilities and security.</p>
						</section>

						<section>
							<h2>4. Acceptable use</h2>
							<p>List prohibited conduct.</p>
						</section>

						<section>
							<h2>5. Intellectual property</h2>
							<p>
								Describe ownership of content and any licenses granted to or by
								users.
							</p>
						</section>

						<section>
							<h2>6. Payment and subscriptions</h2>
							<p>Describe billing terms if applicable.</p>
						</section>

						<section>
							<h2>7. Disclaimers</h2>
							<p>
								Include appropriate disclaimers and limitations of warranty.
							</p>
						</section>

						<section>
							<h2>8. Limitation of liability</h2>
							<p>Describe the liability cap and excluded damages.</p>
						</section>

						<section>
							<h2>9. Termination</h2>
							<p>Describe termination conditions and effects.</p>
						</section>

						<section>
							<h2>10. Governing law</h2>
							<p>Specify the governing law and venue.</p>
						</section>

						<section>
							<h2>11. Changes</h2>
							<p>Describe how changes are made and communicated.</p>
						</section>

						<section>
							<h2>12. Contact</h2>
							<p>
								For questions about these terms, contact{" "}
								<a
									href={`mailto:${siteConfig.emails.general}`}
									className="underline hover:text-foreground"
								>
									{siteConfig.emails.general}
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
