"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { HeaderDownload } from "@/components/header-download"
import { SiteLogo } from "@/components/site-logo"
import { Button } from "@/components/ui/button"
import type { DownloadLinks } from "@/lib/releases"
import { cn } from "@/lib/utils"

export const siteNav = [
  { label: "features", href: "/features", external: false },
  { label: "blog", href: "/blog", external: false },
  { label: "download", href: "/download", external: false },
  { label: "changelogs", href: "/changelogs", external: false },
  {
    label: "community",
    href: "https://community.openql.net",
    external: true,
  },
] as const

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader({
  downloads,
  previewDownloads,
  stableVersion,
  previewVersion,
}: {
  downloads: DownloadLinks
  previewDownloads: DownloadLinks
  stableVersion: string | null
  previewVersion: string | null
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 bg-background">
      <div className="mx-auto flex h-16 w-full max-w-[1920px] items-center px-4 sm:px-6 lg:px-10">
        <SiteLogo showWordmark />

        <nav aria-label="Primary" className="ml-8 hidden lg:block">
          <ul className="flex items-center gap-3">
            {siteNav.map((link) => {
              const active = isActivePath(pathname, link.href)

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-foreground hover:text-background focus-visible:rounded-sm focus-visible:ring-[3px] focus-visible:ring-ring/50",
                      active &&
                        "text-foreground underline decoration-1 underline-offset-[5px]"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <HeaderDownload
            downloads={downloads}
            previewDownloads={previewDownloads}
            stableVersion={stableVersion}
            previewVersion={previewVersion}
          />

          <Button
            variant="ghost"
            size="icon-lg"
            className="lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onPress={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none lg:hidden",
          menuOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <nav aria-label="Mobile">
            <ul className="mx-auto flex w-full max-w-[1920px] flex-col gap-3 px-4 py-3 sm:px-6">
              {siteNav.map((link) => {
                const active = isActivePath(pathname, link.href)

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-foreground hover:text-background focus-visible:rounded-sm focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        active &&
                          "text-foreground underline decoration-1 underline-offset-[5px]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
