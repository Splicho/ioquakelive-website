"use client"

import * as React from "react"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

type Slide = {
  src: string
  alt: string
}

export function BlogPostBody({ html }: { html: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [slides, setSlides] = React.useState<Slide[]>([])
  const [index, setIndex] = React.useState(-1)

  const openImage = React.useCallback((image: HTMLImageElement) => {
    const container = containerRef.current

    if (!container) return

    const images = Array.from(
      container.querySelectorAll<HTMLImageElement>("img[data-lightbox-src]")
    )
    const imageIndex = images.indexOf(image)

    if (imageIndex < 0) return

    setSlides(
      images.map((item) => ({
        src: item.dataset.lightboxSrc || item.currentSrc || item.src,
        alt: item.alt || "",
      }))
    )
    setIndex(imageIndex)
  }, [])

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target

    if (
      !(target instanceof HTMLImageElement) ||
      !target.matches("img[data-lightbox-src]")
    ) {
      return
    }

    event.preventDefault()
    openImage(target)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " ") return

    const target = event.target

    if (
      !(target instanceof HTMLImageElement) ||
      !target.matches("img[data-lightbox-src]")
    ) {
      return
    }

    event.preventDefault()
    openImage(target)
  }

  return (
    <>
      <div
        ref={containerRef}
        className="typeset max-w-[42em] border-t border-border/70 pt-8"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <Lightbox
        open={index >= 0}
        index={Math.max(0, index)}
        close={() => setIndex(-1)}
        slides={slides}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true }}
        styles={{ container: { background: "rgba(0, 0, 0, 0.92)" } }}
      />
    </>
  )
}
