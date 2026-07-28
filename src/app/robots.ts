import { MetadataRoute } from "next"
import { siteConfig } from "@/config/site.config"

export default function robots(): MetadataRoute.Robots {
	const baseUrl = siteConfig.url

	return {
		rules: [
			{
				userAgent: "*",
				allow: "/",
				disallow: [
					"/api/",
					"/admin/",
					"/*.json$",
					"/_next/",
					"/static/",
					"/lp/",
				],
			},
			{
				userAgent: ["Googlebot", "Bingbot"],
				allow: "/",
				crawlDelay: 0,
			},
		],
		sitemap: `${baseUrl}/sitemap.xml`,
		host: baseUrl,
	}
}
