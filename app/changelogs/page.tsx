import type { Metadata } from "next"

import { ChangelogFeed } from "@/components/changelog-feed"
import {
  getChangelogEntries,
  getChangelogPageCount,
  getChangelogPageEntries,
} from "@/lib/changelogs"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Every OpenQL release, with the fixes, features and changes that shipped in it.",
  alternates: { canonical: "/changelogs" },
  openGraph: {
    type: "website",
    url: "/changelogs",
    siteName: SITE_NAME,
    title: "OpenQL changelog",
    description:
      "Every OpenQL release, with the fixes, features and changes that shipped in it.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenQL changelog",
    description:
      "Every OpenQL release, with the fixes, features and changes that shipped in it.",
    images: [OG_IMAGE.url],
  },
}

export default async function ChangelogPage() {
  const entries = await getChangelogEntries()

  return (
    <ChangelogFeed
      entries={getChangelogPageEntries(entries, 1)}
      currentPage={1}
      totalPages={getChangelogPageCount(entries)}
    />
  )
}
