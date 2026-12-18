import fs from "node:fs"
import path from "node:path"
import type { ReactElement } from "react"
import { compileMDX } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"

export type ChangelogFrontmatter = {
  title: string
  date: string
  version: string
  summary?: string
}

export type ChangelogEntry = ChangelogFrontmatter & {
  slug: string
  content: ReactElement
}

export const CHANGELOGS_PER_PAGE = 5

const CHANGELOG_DIR = path.join(process.cwd(), "content", "changelogs")

export async function getChangelogEntries(): Promise<ChangelogEntry[]> {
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

export function getChangelogPageCount(entries: ChangelogEntry[]) {
  return Math.max(1, Math.ceil(entries.length / CHANGELOGS_PER_PAGE))
}

export function getChangelogPageEntries(
  entries: ChangelogEntry[],
  page: number
) {
  const start = (page - 1) * CHANGELOGS_PER_PAGE

  return entries.slice(start, start + CHANGELOGS_PER_PAGE)
}

export function getChangelogPageHref(page: number) {
  return page <= 1 ? "/changelogs" : `/changelogs/page/${page}`
}
