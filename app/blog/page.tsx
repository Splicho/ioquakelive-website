import type { Metadata } from "next"

import { BlogFeed } from "@/components/blog-feed"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Blog",
  description: "Project announcements and updates from the ioquakelive team.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: SITE_NAME,
    title: "ioquakelive announcements",
    description: "Project announcements and updates from the ioquakelive team.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "ioquakelive announcements",
    description: "Project announcements and updates from the ioquakelive team.",
    images: [OG_IMAGE.url],
  },
}

export default function BlogPage() {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[#309bff]"
          />
          Blog
        </p>

        <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
          Project announcements.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Updates and announcements from the ioquakelive team.
        </p>
      </div>

      <BlogFeed />
    </section>
  )
}
