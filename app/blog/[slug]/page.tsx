import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LinkButton } from "@/components/ui/button"
import { BlogPostBody } from "@/components/blog-post-body"
import { cleanDiscourseHtml } from "@/lib/blog-html"
import { EXCLUDED_BLOG_TOPIC_IDS } from "@/lib/blog"
import { OG_IMAGE, SITE_URL } from "@/lib/seo"

export const revalidate = 300

const DISCOURSE_URL = (
  process.env.DISCOURSE_URL ?? "https://community.openql.net"
).replace(/\/$/, "")

type DiscourseTopicPost = {
  cooked: string
  username: string
  created_at: string
  avatar_template?: string
}

type DiscourseTopic = {
  id: number
  slug: string
  title: string
  created_at: string
  post_stream?: { posts?: DiscourseTopicPost[] }
}

async function getTopic(slug: string): Promise<DiscourseTopic | null> {
  try {
    const response = await fetch(
      `${DISCOURSE_URL}/t/${encodeURIComponent(slug)}.json`,
      {
        headers: {
          Accept: "application/json",
          "User-Agent": "openql-website",
        },
        next: { revalidate: 300 },
      }
    )

    if (!response.ok) return null

    return (await response.json()) as DiscourseTopic
  } catch {
    return null
  }
}

function avatarUrl(template?: string) {
  if (!template) return null

  return template.startsWith("http")
    ? template.replace("{size}", "96")
    : `${DISCOURSE_URL}${template.replace("{size}", "96")}`
}

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const topic = await getTopic(slug)

  if (!topic || EXCLUDED_BLOG_TOPIC_IDS.includes(topic.id)) {
    return { title: "Post not found", robots: { index: false, follow: false } }
  }

  const description = `Read ${topic.title} on the openql blog.`

  return {
    title: topic.title,
    description,
    alternates: { canonical: `/blog/${topic.slug}` },
    openGraph: {
      type: "article",
      title: topic.title,
      description,
      url: `/blog/${topic.slug}`,
      publishedTime: topic.created_at,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: topic.title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const topic = await getTopic(slug)

  if (!topic || EXCLUDED_BLOG_TOPIC_IDS.includes(topic.id)) notFound()

  const post = topic.post_stream?.posts?.[0]

  if (!post) notFound()

  const avatar = avatarUrl(post.avatar_template)

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: topic.title,
    datePublished: topic.created_at,
    dateModified: topic.created_at,
    author: {
      "@type": "Person",
      name: post.username,
      url: `https://community.openql.net/u/${post.username}`,
    },
    publisher: {
      "@type": "Organization",
      name: "openql",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/web-app-manifest-512x512.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${topic.slug}`,
    image: `${SITE_URL}/images/background/hero-bg.jpg`,
  }

  return (
    <article className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Blog
          </Link>

          <LinkButton
            href={`${DISCOURSE_URL}/t/${topic.slug}/${topic.id}`}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
            className="h-9 shrink-0"
          >
            View on community
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </LinkButton>
        </div>

        <header className="flex flex-col gap-4">
          <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            {dateFormatter.format(new Date(topic.created_at))}
          </p>

          <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            {topic.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Avatar size="sm">
              <AvatarImage src={avatar ?? undefined} alt="" />
              <AvatarFallback>
                {post.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span>{post.username}</span>
          </div>
        </header>

        <BlogPostBody html={cleanDiscourseHtml(post.cooked)} />
      </div>
    </article>
  )
}
