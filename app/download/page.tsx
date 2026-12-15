import type { Metadata } from "next"
import { ArrowUpRight, Download as DownloadIcon } from "lucide-react"

import { LinkButton } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Linux, MacOS, Windows } from "@/components/ui/icon"
import {
  getLatestPrerelease,
  getLatestRelease,
  RELEASES_URL,
  type ReleaseAsset,
} from "@/lib/releases"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download the latest stable openql build or the latest preview for Windows, macOS and Linux.",
  alternates: { canonical: "/download" },
  openGraph: {
    type: "website",
    url: "/download",
    siteName: SITE_NAME,
    title: "Download openql",
    description:
      "Download the latest stable openql build or the latest preview for Windows, macOS and Linux.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download openql",
    description:
      "Download the latest stable openql build or the latest preview for Windows, macOS and Linux.",
    images: [OG_IMAGE.url],
  },
}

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

type Platform = {
  id: string
  label: string
  note: string
  icon: typeof Windows
  assets: ReleaseAsset[]
}

type PreviewDownloads = {
  tag: string
  htmlUrl: string
  platforms: Platform[]
} | null

function buildPlatforms(assets: ReleaseAsset[]): Platform[] {
  const sorted = sortAssets(assets)

  return [
    {
      id: "windows",
      label: "Windows",
      note: "Windows 10 and 11",
      icon: Windows,
      assets: sorted.filter((asset) => /windows/i.test(asset.name)),
    },
    {
      id: "macos",
      label: "macOS",
      note: "macOS 12 or later",
      icon: MacOS,
      assets: sorted.filter((asset) => /macos|darwin|osx/i.test(asset.name)),
    },
    {
      id: "linux",
      label: "Linux",
      note: "x86_64 and ARM64",
      icon: Linux,
      assets: sorted.filter((asset) => /linux/i.test(asset.name)),
    },
  ]
}

function AssetRow({ asset }: { asset: ReleaseAsset }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background p-3">
      <div className="flex min-w-0 flex-col">
        <span className="text-sm font-medium">{archLabel(asset.name)}</span>
        <span className="truncate text-xs text-muted-foreground">
          {formatSize(asset.size)} · {assetExtension(asset.name)}
        </span>
      </div>

      <LinkButton
        href={asset.browser_download_url}
        variant="secondary"
        size="sm"
        className="h-8 shrink-0 px-3"
      >
        <DownloadIcon data-icon="inline-start" aria-hidden="true" />
        Download
      </LinkButton>
    </div>
  )
}

function PlatformCards({
  platforms,
  preview,
}: {
  platforms: Platform[]
  preview: PreviewDownloads
}) {
  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-3">
      {platforms.map((platform) => {
        const Icon = platform.icon
        const previewAssets =
          preview?.platforms.find((item) => item.id === platform.id)?.assets ?? []

        return (
          <Card key={platform.id} className="h-full rounded-3xl">
            <CardHeader>
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-muted/60 ring-1 ring-border/60">
                  <Icon aria-hidden="true" className="size-5 text-[#309bff]" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <CardTitle className="text-lg">{platform.label}</CardTitle>
                  <CardDescription>{platform.note}</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex flex-col gap-2">
              {platform.assets.length > 0 ? (
                platform.assets.map((asset) => (
                  <AssetRow key={asset.name} asset={asset} />
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-border/70 p-4 text-sm leading-relaxed text-muted-foreground">
                  No prebuilt build in this release.
                </div>
              )}

              {preview && previewAssets.length > 0 ? (
                <div className="mt-2 flex flex-col gap-2 border-t border-border/70 pt-3">
                  <p className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-amber-400"
                    />
                    Preview
                    <a
                      href={preview.htmlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="normal-case tracking-normal underline-offset-4 hover:underline"
                    >
                      {preview.tag}
                    </a>
                  </p>
                  {previewAssets.map((asset) => (
                    <AssetRow key={asset.name} asset={asset} />
                  ))}
                </div>
              ) : null}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export default async function DownloadPage() {
  const [release, preview] = await Promise.all([
    getLatestRelease(),
    getLatestPrerelease(),
  ])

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

  const platforms = buildPlatforms(release.assets)
  const previewDownloads: PreviewDownloads = preview
    ? {
        tag: preview.tag_name,
        htmlUrl: preview.html_url,
        platforms: buildPlatforms(preview.assets),
      }
    : null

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
          Get openql.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Download the latest stable build for Windows, macOS and Linux. Each
          card also lists the latest preview build below the stable one.
        </p>
      </div>

      <PlatformCards platforms={platforms} preview={previewDownloads} />
    </section>
  )
}
