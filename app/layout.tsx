import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"

import "./globals.css"
import { QueryProvider } from "@/components/query-provider"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import {
  getDownloadLinks,
  getLatestPrerelease,
  getLatestRelease,
} from "@/lib/releases"
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/seo"
import { cn } from "@/lib/utils"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  category: "games",
  authors: [{ name: "isevendeuce", url: "https://github.com/Splicho" }],
  creator: "isevendeuce",
  publisher: SITE_NAME,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "oklch(0.89 0 0)" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
  ],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [release, preview] = await Promise.all([
    getLatestRelease(),
    getLatestPrerelease(),
  ])
  const downloads = getDownloadLinks(release)
  const previewDownloads = getDownloadLinks(preview)

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "GameApplication",
        operatingSystem: "Windows, macOS, Linux",
        url: SITE_URL,
        downloadUrl: `${SITE_URL}/download`,
        softwareVersion: release?.tag_name,
        license: "https://www.gnu.org/licenses/old-licenses/gpl-2.0.html",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        sameAs: [
          "https://github.com/Splicho/openql",
          "https://community.openql.net",
        ],
      },
    ],
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans antialiased", geist.variable)}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <QueryProvider>
            <div className="flex min-h-svh flex-col">
              <SiteHeader
                downloads={downloads}
                previewDownloads={previewDownloads}
                stableVersion={release?.tag_name ?? null}
                previewVersion={preview?.tag_name ?? null}
              />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
