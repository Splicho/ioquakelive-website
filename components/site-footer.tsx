import Image from "next/image"
import Link from "next/link"

import { SiteLogo } from "@/components/site-logo"

const REPO_URL = "https://github.com/Splicho/openql"
const COMMUNITY_URL = "https://community.openql.net"

const partners = [
  {
    label: "QLTracker",
    href: "https://qltracker.com",
    logo: "/images/partners/qltracker.png",
    width: 96,
    height: 96,
  },
  {
    label: "ioquake3",
    href: "https://ioquake3.org",
    logo: "/images/partners/ioquake3.webp",
    width: 150,
    height: 150,
  },
] as const

const footerLinks = [
  { label: "features", href: "/features" },
  { label: "download", href: "/download" },
  { label: "github", href: REPO_URL, external: true },
  { label: "community", href: COMMUNITY_URL, external: true },
] as const

const footerLinkClass =
  "inline-flex min-h-10 items-center rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"

export function SiteFooter() {
  return (
    <footer className="w-full bg-background">
      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-foreground/20 py-10 lg:py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex max-w-sm flex-col gap-4">
              <SiteLogo showWordmark />
              <p className="text-sm leading-relaxed text-muted-foreground">
                An open-source Quake Live client built on ioquake3.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="text-sm font-semibold">Partners</h2>
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
                {partners.map((partner) => (
                  <li key={partner.href}>
                    <a
                      href={partner.href}
                      target="_blank"
                      rel="noreferrer"
                      title={partner.label}
                      className="inline-flex min-h-11 items-center gap-2.5 rounded-sm text-sm font-medium text-foreground outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      <Image
                        src={partner.logo}
                        alt=""
                        width={partner.width}
                        height={partner.height}
                        loading="lazy"
                        className="size-7 object-contain"
                      />
                      {partner.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
              © {new Date().getFullYear()} OpenQL. Source code under GPL-2.0.
              Quake Live and its assets belong to id Software; this project is
              not affiliated with id Software.
            </p>

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-5 gap-y-0"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={
                    "external" in link && link.external ? "_blank" : undefined
                  }
                  rel={
                    "external" in link && link.external
                      ? "noreferrer"
                      : undefined
                  }
                  className={footerLinkClass}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
