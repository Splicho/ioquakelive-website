import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type GithubContributor = {
  id: number
  login: string
  avatar_url: string
  html_url: string
}

const REPO_URL = "https://github.com/Splicho/openql"

async function getContributors(): Promise<GithubContributor[]> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/Splicho/openql/contributors?per_page=100",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "openql-website",
        },
        next: { revalidate: 3600 },
      }
    )

    if (!response.ok) return []

    const contributors = (await response.json()) as GithubContributor[]

    return Array.isArray(contributors) ? contributors : []
  } catch {
    return []
  }
}

export async function Contributors() {
  const contributors = await getContributors()

  return (
    <section
      id="contributors"
      aria-labelledby="contributors-heading"
      className="mt-12 max-w-4xl scroll-mt-24 border-t border-foreground/20 pt-6 sm:mt-14"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id="contributors-heading" className="text-sm font-semibold">
            Contributors
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            People who have contributed to OpenQL on GitHub.
          </p>
        </div>

        <Link
          href="/features"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-sm text-sm font-medium underline decoration-foreground/35 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          OpenQL features
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {contributors.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-0.5">
          {contributors.map((contributor) => (
            <li key={contributor.id}>
              <a
                href={contributor.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-medium underline decoration-foreground/35 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <Avatar size="sm">
                  <AvatarImage
                    src={contributor.avatar_url}
                    alt=""
                    loading="lazy"
                  />
                  <AvatarFallback>
                    {contributor.login.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {contributor.login}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          The contributor list couldn&apos;t be loaded.{" "}
          <a
            href={`${REPO_URL}/graphs/contributors`}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm font-medium text-foreground underline decoration-foreground/35 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            View contributors on GitHub
          </a>
          .
        </p>
      )}
    </section>
  )
}
