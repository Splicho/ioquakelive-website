import type { ReactNode } from "react"

import { Contributors } from "@/components/contributors"

function ExternalLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-sm font-medium text-foreground underline decoration-foreground/35 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {children}
    </a>
  )
}

const credits = [
  {
    name: "ioquakelive",
    href: "https://github.com/tjone270/ioquakelive",
    author: "Thomas Jones",
  },
  {
    name: "quakezero",
    href: "https://github.com/foressssst/quakezero",
    author: "foressssst",
  },
  { name: "ioquake3", href: "https://github.com/ioquake/ioq3" },
  { name: "Quake3e", href: "https://github.com/ec-/Quake3e" },
  { name: "CPMA", href: "https://playmorepromode.com/" },
  { name: "OSP2-BE", href: "https://github.com/scoqx/OSP2-BE" },
  {
    name: "plusplus",
    href: "https://gitlab.com/jcstani/plusplus/",
    author: "jcstani",
  },
] as const

export function AboutOpenQL() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1920px] scroll-mt-24 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-28"
    >
      <div className="max-w-4xl">
        <h1 className="text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
          What is OpenQL?
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
          OpenQL is an open-source Quake Live fork built on ioquake3. It is a
          fork of{" "}
          <ExternalLink href="https://github.com/foressssst/quakezero">
            foressssst&apos;s quakezero
          </ExternalLink>
          , which continued{" "}
          <ExternalLink href="https://github.com/tjone270/ioquakelive">
            tjone270&apos;s ioquakelive
          </ExternalLink>
          .
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          The current work is graphics-first: new renderers and pushing id Tech
          further toward a more modern look. A reworked UI is planned down the
          road.
        </p>

        <div className="mt-12 max-w-4xl border-t border-foreground/20 pt-6 sm:mt-14">
          <h2 className="text-sm font-semibold">Credits</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            OpenQL builds on the work of these projects and people.
          </p>

          <ul className="mt-4 grid max-w-3xl gap-x-10 sm:grid-cols-2">
            {credits.map((credit) => (
              <li
                key={credit.name}
                className="flex min-h-10 items-center gap-1.5 text-sm"
              >
                <a
                  href={credit.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center rounded-sm font-medium underline decoration-foreground/35 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {credit.name}
                </a>
                {"author" in credit ? (
                  <span className="text-muted-foreground">
                    by {credit.author}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted-foreground">
            Quake Live and its assets belong to id Software. OpenQL&apos;s
            source is distributed under the GPL-2.0 license.
          </p>
        </div>

        <Contributors />
      </div>
    </section>
  )
}
