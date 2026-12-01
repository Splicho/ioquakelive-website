import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { SiteLogo } from "@/components/site-logo"

const REPO_URL = "https://github.com/Splicho/ioquakelive"
const COMMUNITY_URL = "https://community.ioquakelive.com"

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
]

type FooterLink = { label: string; href: string; external?: boolean }

const footerLinks: { title: string; links: FooterLink[] }[] = [
  {
    title: "Project",
    links: [
      { label: "Features", href: "/features" },
      { label: "Download", href: "/download" },
      { label: "Changelogs", href: "/changelogs" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Community",
    links: [{ label: "Community", href: COMMUNITY_URL, external: true }],
  },
  {
    title: "Resources",
    links: [
      { label: "Releases", href: `${REPO_URL}/releases`, external: true },
      { label: "Issues", href: `${REPO_URL}/issues`, external: true },
      {
        label: "License",
        href: `${REPO_URL}/blob/main/COPYING.txt`,
        external: true,
      },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border/70 bg-background">
      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-12 py-14 lg:flex-row lg:justify-between lg:gap-20 lg:py-20">
          <div className="flex max-w-sm flex-col gap-4">
            <div className="flex items-center gap-3">
              <SiteLogo />
              <span className="font-heading text-lg font-semibold tracking-tight">
                ioquake live
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              An open-source implementation of Quake Live build 1069, built on
              the ioquake3 engine.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                GitHub
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:gap-x-8">
            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  {group.title}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                Partners
              </p>
              <ul className="flex flex-col items-center gap-3">
                {partners.map((partner) => (
                  <li key={partner.href}>
                    <a
                      href={partner.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={partner.label}
                      title={partner.label}
                      className="block transition-opacity hover:opacity-80"
                    >
                      <Image
                        src={partner.logo}
                        alt=""
                        width={partner.width}
                        height={partner.height}
                        loading="lazy"
                        className="size-6 object-contain"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border/70 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} ioquakelive. Source code under GPL-2.0.
          </p>
          <p>
            Quake Live and its assets belong to id Software. Not affiliated with
            id Software.
          </p>
        </div>
      </div>
    </footer>
  )
}
