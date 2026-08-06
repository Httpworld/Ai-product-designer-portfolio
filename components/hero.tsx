import { Sparkles, ArrowRight, Layers } from "lucide-react"

export function Hero() {
  return (
    <section className="relative w-full">
      {/* Background image with dark gradient overlay for text legibility */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center bg-no-repeat" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-background" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-24 pt-20 text-center sm:px-8 sm:pt-28 lg:pt-36">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Available for AI Product Strategy
        </div>

        {/* Headline */}
        <h1 className="mt-7 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Designing Products at{" "}
          <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
            10x Speed
          </span>{" "}
          with AI
        </h1>

        {/* Subheadline */}
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          I&apos;m an AI Product Designer blending strategy, systems thinking, and
          generative tooling to ship polished, production-ready experiences in a
          fraction of the usual time.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#work"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-primary/40 sm:w-auto"
          >
            View Case Studies
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#stack"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-secondary/40 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary sm:w-auto"
          >
            <Layers className="h-4 w-4 text-accent transition-colors" />
            Explore AI Stack
          </a>
        </div>

        {/* subtle trust line */}
        <div className="mt-14 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground/70">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Strategy · Systems · Interfaces
        </div>
      </div>
    </section>
  )
}
