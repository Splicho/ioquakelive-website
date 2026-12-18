import type { Metadata } from "next"

import { FeatureGallery } from "@/components/feature-gallery"
import { OG_IMAGE, SITE_NAME } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Features",
  description:
    "OpenQL's renderers, demo player, crosshair builder, .fx scripting, console tools and other features.",
  alternates: { canonical: "/features" },
  openGraph: {
    type: "website",
    url: "/features",
    siteName: SITE_NAME,
    title: "OpenQL features",
    description:
      "OpenQL's renderers, demo player, crosshair builder, .fx scripting, console tools and other features.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenQL features",
    description:
      "OpenQL's renderers, demo player, crosshair builder, .fx scripting, console tools and other features.",
    images: [OG_IMAGE.url],
  },
}

const features = [
  {
    title: "Three renderers",
    description:
      "OpenGL, OpenGL 2 and Vulkan, with NVIDIA Reflex and AMD Anti-Lag 2 support in Vulkan.",
  },
  {
    title: "Multithreaded resource loading",
    description: "Resource loading runs across multiple threads.",
  },
  {
    title: "Reworked demo player",
    description:
      "A reworked demo player with better playback controls for reviewing matches and frags.",
  },
  {
    title: "No launcher",
    description:
      "The engine starts directly, then checks for, downloads and applies updates itself.",
  },
  {
    title: "Crosshair builder",
    description:
      "Build shapes, thickness, gaps, outlines, colors and dynamic gaps under Settings, then save them as presets.",
  },
  {
    title: "Quality-of-life changes",
    description:
      "Native Quake 3 gore, CPMA fullbright skins and a long list of small fixes.",
  },
  {
    title: ".fx scripting",
    description:
      "The .fx scripting engine from wolfcam and q3mme, for changing shaders and effects at runtime.",
  },
  {
    title: "A more useful console",
    description:
      "Use the help and searchconsole commands to find any cvar or command without leaving the game.",
  },
] as const

export default function FeaturesPage() {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-28">
      <div className="max-w-4xl">
        <h1 className="text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
          OpenQL features
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          The features in current OpenQL builds.
        </p>
      </div>

      <ul className="mt-10 grid max-w-5xl gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:gap-x-16">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="border-t border-foreground/20 pt-4"
          >
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              {feature.title}
            </h2>
            <p className="mt-2 max-w-[32rem] text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
              {feature.description}
            </p>
          </li>
        ))}
      </ul>

      <FeatureGallery />
    </section>
  )
}
