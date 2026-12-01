import type { LucideIcon } from "lucide-react"
import {
  Code2,
  Cpu,
  Crosshair,
  Film,
  Gauge,
  Sparkles,
  Terminal,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Feature = {
  icon: LucideIcon
  title: string
  description: string
  className?: string
  tags?: readonly string[]
  spotlight?: boolean
}

const features: Feature[] = [
  {
    icon: Cpu,
    title: "Vulkan, OpenGL and everything between",
    description:
      "Vulkan with NVIDIA Reflex and AMD Anti-Lag 2, or OpenGL 2. Pick the renderer that fits your GPU.",
    tags: ["Vulkan", "OpenGL 2", "Reflex", "Anti-Lag 2"],
    className: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
    spotlight: true,
  },
  {
    icon: Gauge,
    title: "Uncapped FPS",
    description:
      "Multithreaded resource loading and an uncapped frame rate, with footstep sounds that still behave above 250 FPS.",
    className: "lg:col-span-2",
  },
  {
    icon: Crosshair,
    title: "Crosshair builder",
    description:
      "Shapes, thickness, gap, length, outline, opacity, exact colors, dynamic gap and presets, all under Settings.",
    className: "lg:col-span-2",
  },
  {
    icon: Film,
    title: "Demo player",
    description:
      "A reworked demo player with better playback controls for reviewing matches and frags.",
    className: "lg:col-span-2",
  },
  {
    icon: Code2,
    title: ".fx scripting",
    description:
      "The .fx scripting engine known from wolfcam and q3mme, built in to modify shaders and effects at runtime.",
    className: "lg:col-span-2",
  },
  {
    icon: Sparkles,
    title: "The little things",
    description:
      "Native Quake 3 gore, CPMA fullbright skins and a long tail of quality-of-life fixes.",
    className: "lg:col-span-3",
  },
  {
    icon: Terminal,
    title: "A console that helps",
    description:
      "The new help and searchconsole commands find any cvar or command without leaving the game.",
    className: "lg:col-span-3",
  },
]

export function Features() {
  return (
    <section className="mx-auto w-full max-w-[1920px] bg-surface">
      <div className="w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#309bff]"
            />
            Features
          </p>

          <h2 className="font-heading text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            The Quake Live experience.
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Every upgrade the fork brings: renderers, performance, demos and
            tools, without touching the feel of the game.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <Card
                key={feature.title}
                className={cn("relative h-full rounded-3xl", feature.className)}
              >
                {feature.spotlight ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-80 bg-[radial-gradient(circle_at_center,rgba(48,155,255,0.16),transparent_70%)]"
                  />
                ) : null}

                <CardHeader>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="max-w-md leading-relaxed">
                    {feature.description}
                  </CardDescription>
                  <CardAction>
                    <span className="grid size-10 place-items-center rounded-2xl bg-muted/60 ring-1 ring-border/60">
                      <Icon
                        aria-hidden="true"
                        className="size-5 text-[#309bff]"
                      />
                    </span>
                  </CardAction>
                </CardHeader>

                {feature.tags ? (
                  <CardContent className="mt-auto flex flex-wrap gap-2">
                    {feature.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="h-6 px-2.5"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </CardContent>
                ) : null}
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
