"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import { BLOG_POSTS_QUERY_KEY, fetchBlogPosts } from "@/lib/blog-query"

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const rowClass =
  "grid gap-2 border-t border-foreground/20 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8 lg:py-8"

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
      <div className="mt-10 max-w-5xl lg:mt-14">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className={rowClass}>
            <Skeleton className="h-4 w-24" />
            <div className="flex flex-col gap-3">
              <Skeleton className="h-7 w-4/5 max-w-xl" />
              <Skeleton className="h-4 w-full max-w-2xl" />
              <Skeleton className="h-4 w-2/3 max-w-xl" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <Empty className="mt-10 max-w-2xl items-start rounded-none border-0 p-0 text-left">
        <EmptyHeader className="items-start text-left">
          <EmptyTitle>Couldn&apos;t load the blog.</EmptyTitle>
          <EmptyDescription>
            The community didn&apos;t respond. Try again in a moment.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="items-start">
          <Button variant="outline" onPress={() => refetch()}>
            Try again
          </Button>
        </EmptyContent>
      </Empty>
    )
  }

  if (!posts || posts.length === 0) {
    return (
      <Empty className="mt-10 max-w-2xl items-start rounded-none border-0 p-0 text-left">
        <EmptyHeader className="items-start text-left">
          <EmptyTitle>No posts yet.</EmptyTitle>
          <EmptyDescription>
            Project announcements from the OpenQL team will show up here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="mt-10 max-w-5xl lg:mt-14">
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/blog/${post.slug}`}
          className="group grid gap-2 rounded-sm border-t border-foreground/20 py-6 outline-none focus-visible:bg-foreground/5 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8 lg:py-8"
        >
          <time
            dateTime={post.createdAt}
            className="text-sm text-muted-foreground tabular-nums"
          >
            {dateFormatter.format(new Date(post.createdAt))}
          </time>

          <div className="min-w-0">
            <h2 className="text-2xl leading-tight font-semibold tracking-tight text-balance group-hover:underline group-hover:underline-offset-4 sm:text-3xl">
              {post.title}
            </h2>

            {post.excerpt ? (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
                {post.excerpt}
              </p>
            ) : null}

            {post.author ? (
              <p className="mt-3 text-sm text-muted-foreground">
                by {post.author.name || post.author.username || "Community"}
              </p>
            ) : null}
          </div>
        </Link>
      ))}
    </div>
  )
}
