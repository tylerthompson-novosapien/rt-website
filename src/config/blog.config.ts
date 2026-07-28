/**
 * Blog configuration.
 *
 * Single source of truth for blog categories. Categories power the category
 * filter on the blog index and the `category` field on each Sanity post.
 * Replace the placeholder categories below with the ones that fit the brand.
 */

export interface BlogCategory {
	/** URL-friendly slug used in Sanity and query params */
	value: string
	/** Human-readable display label */
	label: string
}

export const blogCategories: BlogCategory[] = [
	{ value: "news", label: "News" },
	{ value: "guides", label: "Guides" },
	{ value: "insights", label: "Insights" },
]

/** Look up a category's display label by its value. Falls back to the raw value. */
export function getCategoryLabel(category: string): string {
	const cat = blogCategories.find(c => c.value === category)
	return cat?.label || category
}
