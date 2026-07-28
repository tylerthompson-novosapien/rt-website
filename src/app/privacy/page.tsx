import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import { siteConfig } from "@/config/site.config"

/**
 * Privacy Policy — SKELETON TEMPLATE.
 *
 * This is a generic placeholder. Replace with a real privacy policy written
 * for the brand's jurisdiction (GDPR, CCPA, UK-GDPR, etc.). Consult a
 * lawyer — do not ship this as-is. Update the "Last updated" date, contact
 * email, and sections to reflect actual data practices.
 */

const LAST_UPDATED = "2026-01-01"

export const metadata: Metadata = {
	title: "Privacy Policy",
	description: `Privacy policy for ${siteConfig.name}.`,
	alternates: {
		canonical: `${siteConfig.url}/privacy`,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: `${siteConfig.url}/privacy`,
		siteName: siteConfig.name,
		title: `Privacy Policy | ${siteConfig.name}`,
		description: `Privacy policy for ${siteConfig.name}.`,
		images: [
			{
				url: siteConfig.ogImage.default,
				width: 1200,
				height: 630,
				alt: `${siteConfig.name} Privacy Policy`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: siteConfig.social.twitter,
		creator: siteConfig.social.twitter,
		title: `Privacy Policy | ${siteConfig.name}`,
		description: `Privacy policy for ${siteConfig.name}.`,
		images: [siteConfig.ogImage.default],
	},
}

export default function PrivacyPolicyPage() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"@id": `${siteConfig.url}/privacy#webpage`,
		url: `${siteConfig.url}/privacy`,
		name: `Privacy Policy | ${siteConfig.name}`,
		description: `Privacy policy for ${siteConfig.name}.`,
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
							items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]}
						/>
					</div>

					<h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
						Privacy Policy
					</h1>
					<p className="text-muted-foreground mb-12">
						Last updated: {LAST_UPDATED}
					</p>

					<div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-foreground">
						<p>
							<strong>Placeholder content.</strong> Replace every section below
							with a real privacy policy written for {siteConfig.name}. This
							template is a starting skeleton only and is not legal advice.
						</p>

						<section>
							<h2>1. Information we collect</h2>
							<p>
								Describe what personal data you collect (name, email, usage
								data, cookies, etc.) and how it is collected.
							</p>
						</section>

						<section>
							<h2>2. How we use your information</h2>
							<p>
								Describe the purposes for which data is processed (service
								delivery, communication, analytics, legal compliance).
							</p>
						</section>

						<section>
							<h2>3. Cookies and tracking</h2>
							<p>
								Describe cookie usage and link to the{" "}
								<a href="/cookies" className="underline hover:text-foreground">
									Cookie Policy
								</a>
								.
							</p>
						</section>

						<section>
							<h2>4. Data sharing and third parties</h2>
							<p>
								List the categories of third parties who receive data (hosting,
								analytics, payment processors, etc.).
							</p>
						</section>

						<section>
							<h2>5. Your rights</h2>
							<p>
								Describe data subject rights under GDPR, CCPA, UK-GDPR, or other
								applicable law (access, rectification, erasure, portability,
								objection).
							</p>
						</section>

						<section>
							<h2>6. Data retention</h2>
							<p>Describe how long data is retained and why.</p>
						</section>

						<section>
							<h2>7. Security</h2>
							<p>Describe the security measures you take to protect data.</p>
						</section>

						<section>
							<h2>8. Changes to this policy</h2>
							<p>
								Describe how changes will be communicated and when they take
								effect.
							</p>
						</section>

						<section>
							<h2>9. Contact</h2>
							<p>
								For privacy questions, contact{" "}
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
