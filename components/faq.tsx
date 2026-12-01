import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    id: "ownership",
    question: "Do I need to own Quake Live?",
    answer:
      "Yes. The project doesn't include the original game files; it uses the ones from your own Quake Live installation. On Windows it finds the installation and copies pak00.pk3 automatically, otherwise you can drop it into baseq3 yourself.",
  },
  {
    id: "renderer",
    question: "Which renderer should I use?",
    answer:
      "Vulkan if your GPU supports it, with NVIDIA Reflex and AMD Anti-Lag 2 available. OpenGL 2 is the compatibility path when Vulkan isn't an option.",
  },
  {
    id: "antivirus",
    question: "Why does my antivirus flag the download?",
    answer:
      "The builds aren't code-signed yet, so Windows and some browsers can treat a fresh binary as suspicious. Every release is built from this repository by GitHub Actions, so download from Releases and allow it if you trust the source.",
  },
  {
    id: "updates",
    question: "How do updates work?",
    answer:
      "There's no launcher. The engine checks for a new build on startup, downloads and applies it, then restarts itself when needed.",
  },
] as const

export function Faq() {
  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[1920px] scroll-mt-24 bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
        <div className="flex max-w-md flex-col gap-4">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#309bff]"
            />
            FAQ
          </p>

          <h2 className="font-heading text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Before you install.
          </h2>

          <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            The short version: bring your own Quake Live, grab a build from
            Releases, and let the engine handle the rest.
          </p>
        </div>

        <Accordion className="h-fit rounded-3xl">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} id={faq.id}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                <p className="leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
