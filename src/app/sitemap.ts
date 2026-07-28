import { MetadataRoute } from "next"
import { client } from "@/sanity/client"
import { type SanityDocument } from "next-sanity"
import { siteConfig } from "@/config/site.config"

/**
 * Sitemap generator.
 *
 * Combines static pages (home, about, contact, blog index, legal) with
 * dynamic blog posts fetched from Sanity. Add new static pages below.
 * Campaign landing pages under /lp/ should stay excluded.
 */

const POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
]|order(publishedAt desc){
  "slug": slug.current,
  publishedAt,
  _updatedAt
}`

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = siteConfig.url
	const currentDate = new Date()

	let blogPosts: MetadataRoute.Sitemap = []
	try {
		const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY)
		blogPosts = posts.map(post => ({
			url: `${baseUrl}/blog/${post.slug}`,
			lastModified: new Date(post._updatedAt || post.publishedAt),
			changeFrequency: "weekly" as const,
			priority: 0.7,
		}))
	} catch (error) {
		console.error("Error fetching blog posts for sitemap:", error)
	}

	const staticPages: MetadataRoute.Sitemap = [
		{
			url: baseUrl,
			lastModified: currentDate,
			changeFrequency: "weekly",
			priority: 1.0,
		},
		{
			url: `${baseUrl}/about`,
			lastModified: currentDate,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/contact`,
			lastModified: currentDate,
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog`,
			lastModified: currentDate,
			changeFrequency: "daily",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/rss.xml`,
			lastModified: currentDate,
			changeFrequency: "hourly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/privacy`,
			lastModified: currentDate,
			changeFrequency: "yearly",
			priority: 0.3,
		},
		{
			url: `${baseUrl}/terms`,
			lastModified: currentDate,
			changeFrequency: "yearly",
			priority: 0.3,
		},
		{
			url: `${baseUrl}/cookies`,
			lastModified: currentDate,
			changeFrequency: "yearly",
			priority: 0.3,
		},
	]

	return [...staticPages, ...blogPosts]
}
