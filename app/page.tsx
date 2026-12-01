import { Contributors } from "@/components/contributors"
import { Faq } from "@/components/faq"
import type { Metadata } from "next"

import { Features } from "@/components/features"
import { Hero } from "@/components/hero"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Page() {
  return (
    <>
      <Hero />
      <Features />
      <Faq />
      <Contributors />
    </>
  )
}
