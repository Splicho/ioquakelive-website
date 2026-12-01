"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { Eye, Megaphone, MessageSquare, RefreshCw } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import type { BlogPost } from "@/lib/blog"

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

async function fetchPosts(): Promise<BlogPost[]> {
  const response = await fetch("/api/blog")

  if (!response.ok) {
    throw new Error("The community is not responding.")
  }

  const data = (await response.json()) as { posts?: BlogPost[] }

  return data.posts ?? []
}

export function BlogFeed() {
  const {
    data: posts,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: fetchPosts,
  })

  if (isPending) {
    return (
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="h-56 rounded-3xl">
            <CardHeader>
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-2/3" />
            </CardHeader>
            <CardContent className="mt-auto flex items-center justify-between">
              <Skeleton className="h-8 w-28" />
              <Skeleton className="h-4 w-20" />
            </CardContent>
          </Card>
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
            ioquakelive didn&apos;t respond. Try again in a moment.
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
            Project announcements from the ioquakelive team will show up here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/blog/${post.slug}`}
          className="group block h-full rounded-3xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Card className="h-full gap-5 rounded-3xl transition-colors group-hover:bg-muted/40">
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {post.category ? (
                  <Badge variant="secondary">{post.category}</Badge>
                ) : null}
                <span>{dateFormatter.format(new Date(post.createdAt))}</span>
              </div>
              <CardTitle className="text-lg leading-snug group-hover:underline">
                {post.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="mt-auto flex items-center justify-between gap-4">
              <span className="flex min-w-0 items-center gap-2">
                {post.author ? (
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
                ) : null}
                <span className="truncate text-xs text-muted-foreground">
                  {post.author?.name || post.author?.username || "Community"}
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MessageSquare aria-hidden="true" className="size-3.5" />
                  {post.replies}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Eye aria-hidden="true" className="size-3.5" />
                  {post.views}
                </span>
              </span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
