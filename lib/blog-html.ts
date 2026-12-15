/**
 * Discourse wraps uploaded images in a lightbox anchor and adds a `.meta`
 * block with the filename and file size below the image. The website uses its
 * own lightbox, so unwrap those anchors, drop the metadata and keep only the
 * image (plus the original URL for the enlarged view).
 */

const LIGHTBOX_WRAPPER =
  /<div[^>]*class="[^"]*\blightbox-wrapper\b[^"]*"[^>]*>\s*<a\b[^>]*\shref="([^"]+)"[^>]*>([\s\S]*?)<\/a>\s*<\/div>/gi

const LIGHTBOX_ANCHOR =
  /<a\b[^>]*\bclass="[^"]*\blightbox\b[^"]*"[^>]*\shref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi

function withLightboxAttributes(imgTag: string, originalUrl: string) {
  const source = originalUrl.replace(/"/g, "&quot;")
  const attributes = [`data-lightbox-src="${source}"`]

  if (!/\brole=/.test(imgTag)) {
    attributes.push('role="button"')
  }
  if (!/\btabindex=/.test(imgTag)) {
    attributes.push('tabindex="0"')
  }
  if (!/\baria-label=/.test(imgTag)) {
    attributes.push('aria-label="Enlarge image"')
  }

  return imgTag.replace(/\s*\/?>$/, (end) => ` ${attributes.join(" ")}${end}`)
}

function unwrapLightbox(match: string, href: string, inner: string) {
  const img = inner.match(/<img\b[^>]*>/i)?.[0]

  if (!img) return match

  return `<div class="blog-image-frame">${withLightboxAttributes(img, href)}</div>`
}

export function cleanDiscourseHtml(html: string) {
  let cleaned = html.replace(LIGHTBOX_WRAPPER, unwrapLightbox)

  // Lightbox anchors can also appear without the wrapper div.
  cleaned = cleaned.replace(LIGHTBOX_ANCHOR, unwrapLightbox)

  // Discourse puts the lightbox wrapper inside a paragraph. A div inside a
  // paragraph is invalid HTML, so drop the paragraph when it only holds the
  // image frame.
  cleaned = cleaned.replace(
    /<p>\s*(<div class="blog-image-frame">[\s\S]*?<\/div>)\s*<\/p>/gi,
    "$1"
  )

  return cleaned
}
