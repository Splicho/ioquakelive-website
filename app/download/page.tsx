import type { Metadata } from "next"
import { ArrowUpRight, Download as DownloadIcon } from "lucide-react"

import { LinkButton } from "@/components/ui/button"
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

function AssetLinks({ assets }: { assets: ReleaseAsset[] }) {
  if (assets.length === 0) {
    return (
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        No prebuilt build in this release.
      </p>
    )
  }

  return (
    <ul className="mt-3 flex flex-col">
      {assets.map((asset) => (
        <li key={asset.name} className="border-t border-foreground/10">
          <LinkButton
            href={asset.browser_download_url}
            variant="ghost"
            size="lg"
            className="h-auto min-h-11 w-full justify-between gap-4 px-2.5! py-2.5 text-left whitespace-normal hover:bg-foreground hover:text-background"
          >
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-medium">
                {archLabel(asset.name)}
              </span>
              <span className="text-xs text-muted-foreground group-hover/button:text-background/70">
                {formatSize(asset.size)} · {assetExtension(asset.name)}
              </span>
            </span>
            <DownloadIcon data-icon="inline-end" aria-hidden="true" />
          </LinkButton>
        </li>
      ))}
    </ul>
  )
}

function PlatformDownloads({
  platforms,
  preview,
}: {
  platforms: Platform[]
  preview: PreviewDownloads
}) {
  return (
    <div className="mt-10 grid max-w-5xl gap-x-10 gap-y-10 lg:mt-14 lg:grid-cols-3">
      {platforms.map((platform) => {
        const Icon = platform.icon
        const previewAssets =
          preview?.platforms.find((item) => item.id === platform.id)?.assets ??
          []

        return (
          <section
            key={platform.id}
            className="border-t border-foreground/20 pt-4"
          >
            <div className="flex items-center gap-2">
              <Icon
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              <h2 className="text-lg font-semibold tracking-tight">
                {platform.label}
              </h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {platform.note}
            </p>

            <AssetLinks assets={platform.assets} />

            {preview && previewAssets.length > 0 ? (
              <div className="mt-5 border-t border-foreground/20 pt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-medium">Preview (beta)</h3>
                  <a
                    href={preview.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm text-xs text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    {preview.tag}
                  </a>
                </div>
                <AssetLinks assets={previewAssets} />
              </div>
            ) : null}
          </section>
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
      <section className="mx-auto w-full max-w-[1920px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-28">
        <div className="max-w-4xl">
          <h1 className="text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
            Download OpenQL
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
            GitHub didn&apos;t respond. You can still grab a build directly from
            the releases page.
          </p>
          <LinkButton
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            size="lg"
            className="mt-6 h-11 px-4"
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
    <section className="mx-auto w-full max-w-[1920px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-28">
      <div className="max-w-4xl">
        <h1 className="text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
          Download OpenQL
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          Latest stable and preview builds for Windows, macOS and Linux.
        </p>
      </div>

      <PlatformDownloads platforms={platforms} preview={previewDownloads} />
    </section>
  )
}
