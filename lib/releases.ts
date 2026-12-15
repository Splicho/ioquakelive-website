export type PlatformId = "windows" | "macos" | "linux"

export type ReleaseAsset = {
  name: string
  size: number
  browser_download_url: string
}

export type Release = {
  tag_name: string
  name: string
  html_url: string
  published_at: string
  prerelease: boolean
  draft: boolean
  assets: ReleaseAsset[]
}

export type DownloadLink = {
  href: string
  filename: string
  size: number
}

export type DownloadLinks = Record<PlatformId, DownloadLink | null>

const REPO_URL = "https://github.com/Splicho/openql"

export const RELEASES_URL = `${REPO_URL}/releases`

const RELEASE_API_URL =
  "https://api.github.com/repos/Splicho/openql/releases/latest"

const RELEASES_API_URL =
  "https://api.github.com/repos/Splicho/openql/releases?per_page=30"

const platformPatterns: Record<PlatformId, RegExp> = {
  windows: /windows/i,
  macos: /macos|darwin|osx/i,
  linux: /linux/i,
}

export async function getLatestRelease(): Promise<Release | null> {
  try {
    const response = await fetch(RELEASE_API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "openql-website",
      },
      next: { revalidate: 300 },
    })

    if (!response.ok) return null

    return (await response.json()) as Release
  } catch {
    return null
  }
}

export async function getLatestPrerelease(): Promise<Release | null> {
  try {
    const response = await fetch(RELEASES_API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "openql-website",
      },
      next: { revalidate: 300 },
    })

    if (!response.ok) return null

    const releases = (await response.json()) as Release[]
    return releases.find((release) => release.prerelease && !release.draft) ?? null
  } catch {
    return null
  }
}

function preferredAsset(assets: ReleaseAsset[], platform: PlatformId) {
  const matching = assets.filter((asset) =>
    platformPatterns[platform].test(asset.name)
  )

  if (matching.length === 0) return null

  if (platform === "windows") {
    return matching.find((asset) => /x64/i.test(asset.name)) ?? matching[0]
  }

  if (platform === "linux") {
    return matching.find((asset) => /x86_64/i.test(asset.name)) ?? matching[0]
  }

  return matching[0]
}

export function getDownloadLinks(release: Release | null): DownloadLinks {
  const assets = release?.assets ?? []

  return {
    windows: toLink(preferredAsset(assets, "windows")),
    macos: toLink(preferredAsset(assets, "macos")),
    linux: toLink(preferredAsset(assets, "linux")),
  }
}

function toLink(asset: ReleaseAsset | null): DownloadLink | null {
  if (!asset) return null

  return {
    href: asset.browser_download_url,
    filename: asset.name,
    size: asset.size,
  }
}
