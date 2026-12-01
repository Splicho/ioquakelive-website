import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"

import { LinkButton } from "@/components/ui/button"
import { Linux, MacOS, Windows } from "@/components/ui/icon"

async function getLatestRelease(): Promise<string | null> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/Splicho/ioquakelive/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "ioquakelive-website",
        },
        next: { revalidate: 3600 },
      }
    )

    if (!response.ok) return null

    const release = (await response.json()) as { tag_name?: string }

    return release.tag_name ?? null
  } catch {
    return null
  }
}

export async function Hero() {
  const release = await getLatestRelease()

  return (
    <section className="relative isolate mx-auto flex min-h-[480px] w-full max-w-[1920px] items-center overflow-hidden sm:min-h-[540px] lg:min-h-[600px]">
      <Image
        src="/images/background/hero-bg.jpg"
        alt=""
        fill
        sizes="(max-width: 1920px) 100vw, 1920px"
        loading="eager"
        className="object-cover object-[20%_60%] opacity-30"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/20 to-transparent"
      />

      <div className="relative z-10 w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="flex max-w-2xl flex-col items-start gap-5 sm:gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#309bff]"
            />
            Stable release{release ? ` · ${release}` : null}
          </span>

          <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Quake Live, built different.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            An open-source implementation of Quake Live build 1069 on the
            ioquake3 engine. Vulkan and OpenGL renderers, uncapped FPS, and
            updates built in.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <LinkButton
              href="/download"
              variant="gradient"
              size="lg"
              className="h-11 px-5"
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              Download
            </LinkButton>

            <LinkButton
              href="https://github.com/Splicho/ioquakelive"
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="lg"
              className="h-11 px-5"
            >
              View on GitHub
              <ExternalLink data-icon="inline-end" aria-hidden="true" />
            </LinkButton>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Windows aria-hidden="true" className="size-3.5" />
              Windows 10/11
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MacOS aria-hidden="true" className="size-3.5" />
              macOS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Linux aria-hidden="true" className="size-3.5" />
              Linux
            </span>
            <span className="w-full sm:w-auto">
              Requires a legitimate copy of Quake Live
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
