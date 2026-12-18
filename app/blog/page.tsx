import type { Metadata } from "next"

import { BlogFeed } from "@/components/blog-feed"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Blog",
  description: "Project announcements and updates from the OpenQL team.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: SITE_NAME,
    title: "OpenQL announcements",
    description: "Project announcements and updates from the OpenQL team.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenQL announcements",
    description: "Project announcements and updates from the OpenQL team.",
    images: [OG_IMAGE.url],
  },
}

export default function BlogPage() {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-28">
      <div className="max-w-4xl">
        <h1 className="text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
          OpenQL blog
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          Project announcements and updates from the OpenQL team.
        </p>
      </div>

      <BlogFeed />
    </section>
  )
}
