import type { Metadata } from "next"

import { AboutOpenQL } from "@/components/about-openql"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Page() {
  return <AboutOpenQL />
}
