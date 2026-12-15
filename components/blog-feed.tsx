"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { ArrowUpRight, Megaphone, RefreshCw } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import { BLOG_POSTS_QUERY_KEY, fetchBlogPosts } from "@/lib/blog-query"

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

export function BlogFeed() {
  const {
    data: posts,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: BLOG_POSTS_QUERY_KEY,
    queryFn: fetchBlogPosts,
  })

  if (isPending) {
    return (
      <div className="mt-10 border-t border-border/70 lg:mt-12">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="grid gap-4 border-b border-border/70 px-4 py-8 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-10 sm:px-6 lg:py-10"
          >
            <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-16" />
            </div>

            <div className="flex flex-col gap-3">
              <Skeleton className="h-7 w-4/5 max-w-xl" />
              <Skeleton className="h-4 w-full max-w-2xl" />
              <Skeleton className="h-4 w-2/3 max-w-xl" />
              <div className="flex items-center gap-2 pt-1">
                <Skeleton className="size-7 rounded-full" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <Empty className="mt-10 rounded-3xl border border-border/70">
        <EmptyMedia variant="icon">
          <RefreshCw />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Couldn&apos;t load the blog.</EmptyTitle>
          <EmptyDescription>
            OpenQL didn&apos;t respond. Try again in a moment.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="secondary" onPress={() => refetch()}>
            Try again
          </Button>
        </EmptyContent>
      </Empty>
    )
  }

  if (!posts || posts.length === 0) {
    return (
      <Empty className="mt-10 rounded-3xl border border-border/70">
        <EmptyMedia variant="icon">
          <Megaphone />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>No announcements yet.</EmptyTitle>
          <EmptyDescription>
            Project announcements from the OpenQL team will show up here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="mt-10 border-t border-border/70 lg:mt-12">
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/blog/${post.slug}`}
          className="group grid gap-4 border-b border-border/70 px-4 py-8 transition-colors outline-none hover:bg-muted/20 focus-visible:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-10 sm:px-6 lg:py-10"
        >
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase sm:flex-col sm:items-start sm:gap-1.5">
            <time dateTime={post.createdAt}>
              {dateFormatter.format(new Date(post.createdAt))}
            </time>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <h2 className="font-heading text-2xl leading-[1.15] font-semibold tracking-tight text-balance transition-colors group-hover:text-[#309bff] sm:text-3xl">
              {post.title}
            </h2>

            {post.excerpt ? (
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {post.excerpt}
              </p>
            ) : null}

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {post.author ? (
                <span className="flex min-w-0 items-center gap-2">
                  <Avatar size="sm">
                    <AvatarImage
                      src={post.author.avatar ?? undefined}
                      alt=""
                      loading="lazy"
                    />
                    <AvatarFallback>
                      {post.author.username.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="truncate">
                    {post.author.name || post.author.username || "Community"}
                  </span>
                </span>
              ) : null}

              <ArrowUpRight
                aria-hidden="true"
                className="ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
