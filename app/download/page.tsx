import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Download as DownloadIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { LinkButton } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Linux, MacOS, Windows } from "@/components/ui/icon"
import {
  getLatestRelease,
  RELEASES_URL,
  type ReleaseAsset,
} from "@/lib/releases"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download the latest ioquakelive build for Windows, macOS and Linux.",
  alternates: { canonical: "/download" },
  openGraph: {
    type: "website",
    url: "/download",
    siteName: SITE_NAME,
    title: "Download ioquakelive",
    description:
      "Download the latest ioquakelive build for Windows, macOS and Linux.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download ioquakelive",
    description:
      "Download the latest ioquakelive build for Windows, macOS and Linux.",
    images: [OG_IMAGE.url],
  },
}

const REPO_URL = "https://github.com/Splicho/ioquakelive"

function formatSize(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function assetExtension(name: string) {
  return name.split(".").pop()?.toUpperCase() ?? "FILE"
}

function archLabel(name: string) {
  if (/arm64/i.test(name)) return "ARM64"
  if (/x86_64/i.test(name)) return "x86_64"
  if (/x64/i.test(name)) return "x64"
  return "Download"
}

function sortAssets(assets: ReleaseAsset[]) {
  return [...assets].sort(
    (a, b) => Number(/arm64/i.test(a.name)) - Number(/arm64/i.test(b.name))
  )
}

export default async function DownloadPage() {
  const release = await getLatestRelease()

  if (!release) {
    return (
      <section className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#309bff]"
            />
            Download
          </p>
          <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
            Couldn&apos;t load the latest release.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            GitHub didn&apos;t respond. You can still grab a build directly from
            the releases page.
          </p>
          <LinkButton
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            variant="gradient"
            size="lg"
            className="mt-2 h-10 w-fit px-4"
          >
            View releases on GitHub
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </LinkButton>
        </div>
      </section>
    )
  }

  const assets = sortAssets(release.assets)
  const platforms = [
    {
      id: "windows",
      label: "Windows",
      note: "Windows 10 and 11",
      icon: Windows,
      sourceHref: `${REPO_URL}#building-from-source`,
      assets: assets.filter((asset) => /windows/i.test(asset.name)),
    },
    {
      id: "macos",
      label: "macOS",
      note: "macOS 12 or later",
      icon: MacOS,
      sourceHref: `${REPO_URL}#macos`,
      assets: assets.filter((asset) => /macos|darwin|osx/i.test(asset.name)),
    },
    {
      id: "linux",
      label: "Linux",
      note: "x86_64 and ARM64",
      icon: Linux,
      sourceHref: `${REPO_URL}#building-from-source`,
      assets: assets.filter((asset) => /linux/i.test(asset.name)),
    },
  ]

  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[#309bff]"
          />
          Download
        </p>

        <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
          Get ioquakelive.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Download the latest stable build for Windows, macOS and Linux.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {platforms.map((platform) => {
          const Icon = platform.icon

          return (
            <Card key={platform.id} className="h-full rounded-3xl">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-muted/60 ring-1 ring-border/60">
                    <Icon
                      aria-hidden="true"
                      className="size-5 text-[#309bff]"
                    />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <CardTitle className="text-lg">{platform.label}</CardTitle>
                    <CardDescription>{platform.note}</CardDescription>
                  </div>
                </div>
                <CardAction>
                  <Badge variant="secondary" className="h-6 px-2.5">
                    {release.tag_name}
                  </Badge>
                </CardAction>
              </CardHeader>

              <CardContent className="flex flex-col gap-2">
                {platform.assets.length > 0 ? (
                  platform.assets.map((asset) => (
                    <div
                      key={asset.name}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background p-3"
                    >
                      <div className="flex min-w-0 flex-col">
                        <span className="text-sm font-medium">
                          {archLabel(asset.name)}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {formatSize(asset.size)} ·{" "}
                          {assetExtension(asset.name)}
                        </span>
                      </div>

                      <LinkButton
                        href={asset.browser_download_url}
                        variant="secondary"
                        size="sm"
                        className="h-8 shrink-0 px-3"
                      >
                        <DownloadIcon
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                        Download
                      </LinkButton>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-border/70 p-4 text-sm leading-relaxed text-muted-foreground">
                    No prebuilt build in this release.{" "}
                    <Link
                      href={platform.sourceHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
                    >
                      Build from source
                    </Link>
                    .
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
