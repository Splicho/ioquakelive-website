import { NextResponse } from "next/server"

import type { BlogPost } from "@/lib/blog"
import { EXCLUDED_BLOG_TOPIC_IDS } from "@/lib/blog"

const DISCOURSE_URL = (
  process.env.DISCOURSE_URL ?? "https://community.ioquakelive.com"
).replace(/\/$/, "")

// Announcements
const CATEGORY_ID = 5
const CATEGORY_TOPICS_URL = `${DISCOURSE_URL}/c/${CATEGORY_ID}/l/latest.json`

type DiscoursePoster = {
  user_id: number
  description?: string
}

type DiscourseTopic = {
  id: number
  title: string
  slug: string
  posts_count?: number
  views?: number
  created_at: string
  category_id?: number
  posters?: DiscoursePoster[]
}

type DiscourseUser = {
  id: number
  username: string
  name?: string | null
  avatar_template?: string
}

type DiscourseCategory = {
  id: number
  name: string
}

export async function GET() {
  const headers: Record<string, string> = { Accept: "application/json" }

  // Public forums don't need auth for reads. If the forum is private, put
  // DISCOURSE_API_KEY and DISCOURSE_API_USERNAME in .env.local (never commit).
  if (process.env.DISCOURSE_API_KEY && process.env.DISCOURSE_API_USERNAME) {
    headers["Api-Key"] = process.env.DISCOURSE_API_KEY
    headers["Api-Username"] = process.env.DISCOURSE_API_USERNAME
  }

  try {
    const [topicsResponse, categoriesResponse] = await Promise.all([
      fetch(CATEGORY_TOPICS_URL, {
        headers,
        next: { revalidate: 300 },
      }),
      fetch(`${DISCOURSE_URL}/categories.json`, {
        headers,
        cache: "no-store",
      }),
    ])

    if (!topicsResponse.ok) {
      return NextResponse.json(
        { error: "The community is not responding." },
        { status: 502 }
      )
    }

    const topicsData = (await topicsResponse.json()) as {
      topic_list?: { topics?: DiscourseTopic[] }
      users?: DiscourseUser[]
    }

    const categoriesData = categoriesResponse.ok
      ? ((await categoriesResponse.json()) as {
          category_list?: { categories?: DiscourseCategory[] }
        })
      : {}

    const users = new Map(
      (topicsData.users ?? []).map((user) => [user.id, user])
    )
    const categories = new Map(
      (categoriesData.category_list?.categories ?? []).map((category) => [
        category.id,
        category.name,
      ])
    )

    const posts: BlogPost[] = (topicsData.topic_list?.topics ?? [])
      .filter((topic) => !EXCLUDED_BLOG_TOPIC_IDS.includes(topic.id))
      .map((topic) => {
        const poster =
          topic.posters?.find((entry) =>
            entry.description?.toLowerCase().includes("original poster")
          ) ?? topic.posters?.[0]

        const user = poster ? users.get(poster.user_id) : undefined
        const avatarTemplate = user?.avatar_template
        const avatar = avatarTemplate
          ? avatarTemplate.startsWith("http")
            ? avatarTemplate.replace("{size}", "96")
            : `${DISCOURSE_URL}${avatarTemplate.replace("{size}", "96")}`
          : null

        return {
          id: topic.id,
          slug: topic.slug,
          title: topic.title,
          url: `${DISCOURSE_URL}/t/${topic.slug}/${topic.id}`,
          createdAt: topic.created_at,
          replies: Math.max((topic.posts_count ?? 1) - 1, 0),
          views: topic.views ?? 0,
          category: topic.category_id
            ? (categories.get(topic.category_id) ?? null)
            : null,
          author: user
            ? {
                username: user.username,
                name: user.name ?? null,
                avatar,
              }
            : null,
        }
      })

    return NextResponse.json({ posts })
  } catch {
    return NextResponse.json(
      { error: "The community is not responding." },
      { status: 502 }
    )
  }
}
