import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

export function SiteLogo({
  className,
  showWordmark = false,
}: {
  className?: string
  showWordmark?: boolean
}) {
  return (
    <Link
      href="/"
      aria-label="ioquakelive home"
      className={cn(
        "group flex shrink-0 items-center gap-2.5 rounded-[10px] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:gap-3 sm:rounded-[11px]",
        className
      )}
    >
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-[10px] bg-[linear-gradient(180deg,#5cb7ff_0%,#309bff_46%,#0b6dc9_100%)] ring-1 ring-black/25 transition-[filter] duration-200 ring-inset group-hover:brightness-110 sm:size-10 sm:rounded-[11px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[10px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18),inset_0_-6px_10px_rgba(0,0,0,0.22)] sm:rounded-[11px]"
        />
        <Image
          src="/images/branding/app-logo-mark.png"
          alt=""
          width={111}
          height={147}
          loading="eager"
          className="relative h-6 w-auto drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)] sm:h-7"
        />
      </span>

      {showWordmark ? (
        <span className="hidden font-heading text-base font-semibold tracking-tight whitespace-nowrap min-[360px]:inline sm:text-lg">
          ioquakelive
        </span>
      ) : null}
    </Link>
  )
}
