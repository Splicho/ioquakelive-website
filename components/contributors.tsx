import { ExternalLink } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LinkButton } from "@/components/ui/button"

type GithubContributor = {
  id: number
  login: string
  avatar_url: string
  html_url: string
}

const REPO_URL = "https://github.com/Splicho/ioquakelive"

async function getContributors(): Promise<GithubContributor[]> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/Splicho/ioquakelive/contributors?per_page=100",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "ioquakelive-website",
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

  if (contributors.length === 0) return null

  return (
    <section
      id="contributors"
      className="mx-auto w-full max-w-[1920px] scroll-mt-24 bg-surface"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:py-24">
        <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[#309bff]"
          />
          Contributors
        </p>

        <h2 className="font-heading text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          Built by the community.
        </h2>

        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          ioquakelive is open source. Everyone who has committed to the
          repository, past and present.
        </p>

        <ul className="flex flex-wrap justify-center gap-2.5">
          {contributors.map((contributor) => (
            <li key={contributor.id}>
              <a
                href={contributor.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-border/70 bg-background py-1.5 pr-4 pl-1.5 text-sm font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <Avatar>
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

        <LinkButton
          href={`${REPO_URL}/graphs/contributors`}
          target="_blank"
          rel="noreferrer"
          variant="secondary"
          size="lg"
          className="h-11 px-5"
        >
          Contribute on GitHub
          <ExternalLink data-icon="inline-end" aria-hidden="true" />
        </LinkButton>
      </div>
    </section>
  )
}
