import type { Metadata } from "next"
import fs from "node:fs"
import path from "node:path"
import type { ReactElement } from "react"
import { compileMDX } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"

import { Badge } from "@/components/ui/badge"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Every ioquakelive release, with the fixes, features and changes that shipped in it.",
  alternates: { canonical: "/changelogs" },
  openGraph: {
    type: "website",
    url: "/changelogs",
    siteName: SITE_NAME,
    title: "ioquakelive changelog",
    description:
      "Every ioquakelive release, with the fixes, features and changes that shipped in it.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "ioquakelive changelog",
    description:
      "Every ioquakelive release, with the fixes, features and changes that shipped in it.",
    images: [OG_IMAGE.url],
  },
}

type ChangelogFrontmatter = {
  title: string
  date: string
  version: string
  summary?: string
}

type ChangelogEntry = ChangelogFrontmatter & {
  slug: string
  content: ReactElement
}

const CHANGELOG_DIR = path.join(process.cwd(), "content", "changelogs")

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
})

async function getEntries(): Promise<ChangelogEntry[]> {
  const files = fs
    .readdirSync(CHANGELOG_DIR)
    .filter((file) => file.endsWith(".mdx"))

  const entries = await Promise.all(
    files.map(async (file) => {
      const source = fs.readFileSync(path.join(CHANGELOG_DIR, file), "utf8")

      const { content, frontmatter } = await compileMDX<ChangelogFrontmatter>({
        source,
        options: {
          parseFrontmatter: true,
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      })

      return {
        slug: file.replace(/\.mdx$/, ""),
        content,
        ...frontmatter,
      }
    })
  )

  return entries.sort((a, b) => {
    const byDate = new Date(b.date).getTime() - new Date(a.date).getTime()

    if (byDate !== 0) return byDate

    return b.version.localeCompare(a.version, undefined, { numeric: true })
  })
}

export default async function ChangelogPage() {
  const entries = await getEntries()

  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[#309bff]"
          />
          Changelog
        </p>

        <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
          What changed, release by release.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Every ioquakelive build, with the features, fixes and smaller changes
          that went into it.
        </p>
      </div>

      {entries.length === 0 ? (
        <p className="mt-12 text-sm text-muted-foreground">No releases yet.</p>
      ) : (
        <div className="relative mt-12 border-l border-border/70 pl-8 sm:pl-12">
          {entries.map((entry, index) => (
            <article
              key={entry.slug}
              id={entry.slug}
              className="relative scroll-mt-24 pb-16 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-8 size-2.5 -translate-x-1/2 rounded-full bg-[#309bff] ring-4 ring-background sm:-left-12"
              />

              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="secondary" className="h-6 px-2.5">
                  {entry.version}
                </Badge>
                <time
                  dateTime={entry.date}
                  className="text-sm text-muted-foreground"
                >
                  {dateFormatter.format(new Date(entry.date))}
                </time>
                {index === 0 ? (
                  <span className="text-xs font-medium tracking-[0.14em] text-[#309bff] uppercase">
                    Latest
                  </span>
                ) : null}
              </div>

              <h2 className="mt-3 font-heading text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
                {entry.title}
              </h2>

              {entry.summary ? (
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  {entry.summary}
                </p>
              ) : null}

              <div className="typeset mt-6 max-w-[42em]">{entry.content}</div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
