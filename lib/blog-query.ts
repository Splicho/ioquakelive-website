import type { BlogPost } from "@/lib/blog"

export const BLOG_POSTS_QUERY_KEY = ["blog-posts"] as const

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  const response = await fetch("/api/blog")

  if (!response.ok) {
    throw new Error("The community is not responding.")
  }

  const data = (await response.json()) as { posts?: BlogPost[] }

  return data.posts ?? []
}
