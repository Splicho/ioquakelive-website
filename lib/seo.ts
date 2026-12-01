export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ioquakelive.com"
).replace(/\/$/, "")

export const SITE_NAME = "ioquakelive"

export const SITE_TITLE = "ioquakelive | Open-source Quake Live"

export const SITE_DESCRIPTION =
  "An open-source implementation of Quake Live build 1069, built on the ioquake3 engine. Vulkan and OpenGL renderers, uncapped FPS and in-game updates."

export const SITE_KEYWORDS = [
  "ioquakelive",
  "ioquake3",
  "Quake Live",
  "open source Quake Live",
  "Quake Live 1069",
  "Quake client",
  "Vulkan Quake",
]

export const OG_IMAGE = {
  url: "/images/background/hero-bg.jpg",
  width: 1920,
  height: 1080,
  alt: "ioquakelive",
}
