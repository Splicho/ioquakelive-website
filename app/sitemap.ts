import type { MetadataRoute } from "next"

import { EXCLUDED_BLOG_TOPIC_IDS } from "@/lib/blog"
import { SITE_URL } from "@/lib/seo"

const DISCOURSE_CATEGORY_URL = "https://community.openql.net/c/5/l/latest.json"

type DiscourseTopic = {
  id: number
  slug: string
  created_at: string
  bumped_at?: string
}

async function getBlogEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await fetch(DISCOURSE_CATEGORY_URL, {
      headers: {
        Accept: "application/json",
        "User-Agent": "openql-website",
      },
      next: { revalidate: 3600 },
    })

    if (!response.ok) return []

    const data = (await response.json()) as {
      topic_list?: { topics?: DiscourseTopic[] }
    }

    return (data.topic_list?.topics ?? [])
      .filter((topic) => !EXCLUDED_BLOG_TOPIC_IDS.includes(topic.id))
      .map((topic) => ({
        url: `${SITE_URL}/blog/${topic.slug}`,
        lastModified: new Date(topic.bumped_at ?? topic.created_at),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }))
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/features`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/download`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/changelogs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ]

  return [...staticRoutes, ...(await getBlogEntries())]
}
