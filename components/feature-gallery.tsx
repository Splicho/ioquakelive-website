"use client"

import * as React from "react"
import Image from "next/image"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

type GallerySlide = {
  src: string
  alt: string
  wide?: boolean
}

const slides: GallerySlide[] = [
  {
    src: "/images/gallery/arena-firefight.webp",
    alt: "A green and a red player fighting with a bright muzzle flash in a stone arena.",
  },
  {
    src: "/images/gallery/quake-live-facade.webp",
    alt: "Looking up through a dark opening at a Quake Live sign on a stone building.",
  },
  {
    src: "/images/gallery/ceiling-lights.webp",
    alt: "A dark interior with wooden beams, glass panels and a hanging ceiling light.",
  },
  {
    src: "/images/gallery/blue-corridor.webp",
    alt: "A blue-lit corridor with torches and a glowing trail on a body.",
  },
  {
    src: "/images/gallery/lighting-comparison.webp",
    alt: "Side-by-side comparison of stock lighting and cg_lightFx 1 in a dark corridor.",
    wide: true,
  },
]

const lightboxSlides = slides.map(({ src, alt }) => ({ src, alt }))

const imageButtonClass =
  "relative block aspect-[16/9] h-auto w-full cursor-zoom-in overflow-hidden rounded-xl border border-foreground/20 bg-black p-0 hover:border-foreground/50 hover:bg-black active:translate-y-0 active:scale-100"

export function FeatureGallery() {
  const [index, setIndex] = React.useState(-1)

  return (
    <div className="mt-8 max-w-5xl sm:mt-10 lg:mt-12">
      <Carousel
        aria-label="OpenQL screenshots"
        opts={{ align: "start", loop: true }}
      >
        <CarouselContent className="-ml-3">
          {slides.map((slide, slideIndex) => (
            <CarouselItem
              key={slide.src}
              aria-label={`${slideIndex + 1} of ${slides.length}`}
              className="basis-1/2 pl-3 sm:basis-1/3"
            >
              <Button
                variant="ghost"
                onPress={() => setIndex(slideIndex)}
                aria-label={`Enlarge image: ${slide.alt}`}
                className={imageButtonClass}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 1024px) 33vw, 340px"
                  className={slide.wide ? "object-contain" : "object-cover"}
                />
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious
          variant="secondary"
          size="icon-lg"
          className="left-2 border border-foreground/15 sm:left-3"
        />
        <CarouselNext
          variant="secondary"
          size="icon-lg"
          className="right-2 border border-foreground/15 sm:right-3"
        />
      </Carousel>

      <Lightbox
        open={index >= 0}
        index={Math.max(0, index)}
        close={() => setIndex(-1)}
        slides={lightboxSlides}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true }}
        styles={{ container: { background: "rgba(0, 0, 0, 0.92)" } }}
      />
    </div>
  )
}
