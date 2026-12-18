"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function ChangelogDate({
  slug,
  dateTime,
  label,
  version,
}: {
  slug: string
  dateTime: string
  label: string
  version: string
}) {
  const sentinelRef = React.useRef<HTMLDivElement>(null)
  const [isStuck, setIsStuck] = React.useState(false)

  React.useEffect(() => {
    const sentinel = sentinelRef.current

    if (!sentinel) return

    // The sticky rail sits at top-24 (96px); the sentinel crosses that line.
    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting),
      { rootMargin: "-97px 0px 0px 0px" }
    )

    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
      <div
        className={cn(
          "flex w-fit flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-muted-foreground xl:sticky xl:top-24 xl:-ml-3 xl:flex-col xl:items-start xl:rounded-md xl:px-3 xl:py-2",
          isStuck && "xl:bg-foreground xl:text-background"
        )}
      >
        <a
          href={`#${slug}`}
          className={cn(
            "rounded-sm underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50",
            isStuck &&
              "xl:text-background xl:hover:text-background xl:focus-visible:ring-background/50"
          )}
        >
          <time dateTime={dateTime} className="tabular-nums">
            {label}
          </time>
        </a>
        <span className={cn("text-xs", isStuck && "xl:text-background/70")}>
          {version}
        </span>
      </div>
    </>
  )
}
