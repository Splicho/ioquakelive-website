import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { ChangelogDate } from "@/components/changelog-date"
import { cn } from "@/lib/utils"
import { getChangelogPageHref, type ChangelogEntry } from "@/lib/changelogs"

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
})

const paginationLinkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-foreground underline decoration-foreground/35 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"

export function ChangelogFeed({
  entries,
  currentPage,
  totalPages,
}: {
  entries: ChangelogEntry[]
  currentPage: number
  totalPages: number
}) {
  const hasNewerPosts = currentPage > 1
  const hasOlderPosts = currentPage < totalPages

  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-10 xl:pt-24 xl:pb-28">
      <h1 className="sr-only">OpenQL changelog</h1>

      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">No releases yet.</p>
      ) : (
        <div className="mx-auto w-full max-w-[1300px]">
          {entries.map((entry) => (
            <article
              key={entry.slug}
              id={entry.slug}
              className="mx-auto mb-14 w-full max-w-3xl scroll-mt-24 border-b border-foreground/20 pb-14 last:mb-0 last:border-b-0 last:pb-0 sm:mb-16 sm:pb-16 xl:mx-0 xl:mb-24 xl:grid xl:max-w-none xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-x-4 xl:pb-24"
            >
              <div className="xl:col-start-1 xl:row-start-1">
                <ChangelogDate
                  slug={entry.slug}
                  dateTime={entry.date}
                  label={dateFormatter.format(new Date(entry.date))}
                  version={entry.version}
                />
              </div>

              <div className="min-w-0 xl:col-start-2 xl:row-start-1 xl:max-w-3xl">
                <header>
                  <p className="text-sm text-muted-foreground">Changelog</p>
                  <h2 className="mt-1 text-3xl leading-[1.12] font-medium tracking-[-0.025em] text-balance sm:text-4xl">
                    {entry.title}
                  </h2>
                </header>

                {entry.summary ? (
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {entry.summary}
                  </p>
                ) : null}

                <div className="typeset mt-6 max-w-[42em] overflow-x-auto">
                  {entry.content}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {(hasNewerPosts || hasOlderPosts) && (
        <nav
          aria-label="Changelog pages"
          className="mx-auto mt-12 flex w-full max-w-3xl items-center justify-between gap-4 border-t border-foreground/20 pt-6 sm:mt-16 xl:mt-20 xl:max-w-[1300px]"
        >
          {hasNewerPosts ? (
            <Link
              href={getChangelogPageHref(currentPage - 1)}
              className={paginationLinkClass}
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Newer posts
            </Link>
          ) : null}

          {hasOlderPosts ? (
            <Link
              href={getChangelogPageHref(currentPage + 1)}
              className={cn(paginationLinkClass, "ml-auto")}
            >
              Older posts
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
        </nav>
      )}
    </section>
  )
}
