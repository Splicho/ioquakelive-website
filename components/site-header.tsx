"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, ChevronDown, Download, Menu, X } from "lucide-react"

import { SiteLogo } from "@/components/site-logo"
import { Button, LinkButton } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Linux, MacOS, Windows } from "@/components/ui/icon"
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

export const siteNav = [
  { label: "Blog", href: "/blog" },
  { label: "Download", href: "/download" },
  { label: "Features", href: "/features" },
  { label: "Changelogs", href: "/changelogs" },
  { label: "Community", href: "/community" },
] as const

const socialLinks = [
  { label: "Discord", href: "https://discord.gg/ioquake" },
] as const

const downloadTargets = [
  {
    id: "windows",
    label: "Windows",
    href: "/download?platform=windows",
    requirements: "Windows 10 and 11, x64",
    icon: Windows,
  },
  {
    id: "macos",
    label: "macOS",
    href: "/download?platform=macos",
    requirements: "macOS 12 or later, Universal",
    icon: MacOS,
  },
  {
    id: "linux",
    label: "Linux",
    href: "/download?platform=linux",
    requirements: "Linux x64, AppImage",
    icon: Linux,
  },
] as const

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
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
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background">
      <div className="mx-auto grid h-16 w-full max-w-[1920px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:gap-4 sm:px-6 lg:h-20 lg:gap-8 lg:px-10">
        <SiteLogo className="col-start-1 justify-self-start" />

        <nav
          aria-label="Primary"
          className="col-start-2 hidden justify-self-center lg:block"
        >
          <ul className="flex items-center gap-1">
            {siteNav.map((link) => {
              const active = isActivePath(pathname, link.href)

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex h-9 items-center rounded-3xl px-3.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
                      active && "bg-muted text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}

            <li>
              <DropdownMenuTrigger>
                <Button
                  variant="ghost"
                  className="gap-1 rounded-3xl px-3.5 text-sm font-medium text-muted-foreground"
                >
                  Socialize
                  <ChevronDown aria-hidden="true" />
                </Button>

                <DropdownMenu placement="bottom">
                  <DropdownMenuGroup>
                    {socialLinks.map((link) => (
                      <DropdownMenuItem
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        textValue={link.label}
                      >
                        {link.label}
                        <ArrowUpRight aria-hidden="true" className="ml-auto" />
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenu>
              </DropdownMenuTrigger>
            </li>
          </ul>
        </nav>

        <div className="col-start-3 flex items-center gap-1 justify-self-end">
          <ButtonGroup aria-label="Download ioquake">
            <LinkButton
              href="/download"
              variant="gradient"
              size="lg"
              className="px-2.5 sm:px-4"
            >
              <Download
                data-icon="inline-start"
                aria-hidden="true"
                className="hidden sm:block"
              />
              Download
            </LinkButton>

            <PopoverTrigger>
              <Button
                variant="gradient"
                size="icon"
                className="size-10"
                aria-label="Choose download platform"
              >
                <ChevronDown aria-hidden="true" />
              </Button>

              <Popover
                placement="bottom"
                className="w-80 max-w-[calc(100vw-2rem)] gap-3"
              >
                <Tabs defaultSelectedKey="windows" className="gap-3">
                  <TabsList aria-label="Choose platform" className="w-full">
                    {downloadTargets.map((target) => {
                      const Icon = target.icon

                      return (
                        <TabsTrigger
                          key={target.id}
                          id={target.id}
                          className="px-1.5"
                        >
                          <Icon
                            aria-hidden="true"
                            className="hidden min-[360px]:block"
                          />
                          {target.label}
                        </TabsTrigger>
                      )
                    })}
                  </TabsList>

                  {downloadTargets.map((target) => (
                    <TabsContent
                      key={target.id}
                      id={target.id}
                      className="flex flex-col gap-3"
                    >
                      <LinkButton
                        href={target.href}
                        variant="gradient"
                        size="lg"
                        className="h-11 w-full"
                      >
                        <Download data-icon="inline-start" aria-hidden="true" />
                        Download for {target.label}
                      </LinkButton>
                      <p className="text-center text-xs text-muted-foreground">
                        {target.requirements}
                      </p>
                    </TabsContent>
                  ))}
                </Tabs>
              </Popover>
            </PopoverTrigger>
          </ButtonGroup>

          <Button
            variant="ghost"
            size="icon"
            className="size-10 lg:hidden"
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
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <nav aria-label="Mobile" className="border-t border-border/70">
            <ul className="mx-auto flex w-full max-w-[1920px] flex-col gap-0.5 px-4 py-3 sm:px-6">
              {siteNav.map((link) => {
                const active = isActivePath(pathname, link.href)

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        active && "bg-muted text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}

              <li className="mt-1 border-t border-border/70 pt-2">
                <p className="px-3 pb-1 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  Socialize
                </p>
                {socialLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                ))}
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
