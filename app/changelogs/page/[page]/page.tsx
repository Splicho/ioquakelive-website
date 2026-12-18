import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ChangelogFeed } from "@/components/changelog-feed"
import {
  getChangelogEntries,
  getChangelogPageCount,
  getChangelogPageEntries,
} from "@/lib/changelogs"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

const description =
  "Every openql release, with the fixes, features and changes that shipped in it."

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>
}): Promise<Metadata> {
  const { page } = await params
  const pageNumber = Number(page)
  const entries = await getChangelogEntries()
  const totalPages = getChangelogPageCount(entries)

  if (
    !Number.isInteger(pageNumber) ||
    pageNumber < 2 ||
    pageNumber > totalPages
  ) {
    return {
      title: "Changelog",
      robots: { index: false, follow: false },
    }
  }

  const title = `Changelog, page ${pageNumber}`

  return {
    title,
    description,
    alternates: { canonical: `/changelogs/page/${pageNumber}` },
    openGraph: {
      type: "website",
      url: `/changelogs/page/${pageNumber}`,
      siteName: SITE_NAME,
      title: `openql changelog, page ${pageNumber}`,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `openql changelog, page ${pageNumber}`,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

export default async function ChangelogPaginationPage({
  params,
}: {
  params: Promise<{ page: string }>
}) {
  const { page } = await params
  const pageNumber = Number(page)
  const entries = await getChangelogEntries()
  const totalPages = getChangelogPageCount(entries)

  if (
    !Number.isInteger(pageNumber) ||
    pageNumber < 2 ||
    pageNumber > totalPages
  ) {
    notFound()
  }

  return (
    <ChangelogFeed
      entries={getChangelogPageEntries(entries, pageNumber)}
      currentPage={pageNumber}
      totalPages={totalPages}
    />
  )
}
