export type BlogPostAuthor = {
  username: string
  name: string | null
  avatar: string | null
}

// Discourse creates an "About the <category> category" topic for every
// category. Keep those out of the blog.
export const EXCLUDED_BLOG_TOPIC_IDS: readonly number[] = [7]

export type BlogPost = {
  id: number
  slug: string
  title: string
  url: string
  createdAt: string
  replies: number
  views: number
  category: string | null
  author: BlogPostAuthor | null
}
