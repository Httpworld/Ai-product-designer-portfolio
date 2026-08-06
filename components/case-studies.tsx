import { ArrowUpRight, TrendingUp } from "lucide-react"

type CaseStudy = {
  title: string
  description: string
  tags: string[]
  metric: string
  gradient: string
}

const caseStudies: CaseStudy[] = [
  {
    title: "Copilot for Enterprise Support",
    description:
      "Designed an AI assistant that drafts ticket replies from a live knowledge base. Shipped from concept to production in six weeks with a small pod.",
    tags: ["AI Tooling", "0-to-1 Product"],
    metric: "+40% Efficiency",
    gradient:
      "radial-gradient(120% 120% at 20% 10%, rgba(129,140,248,0.35), transparent 55%), radial-gradient(120% 120% at 90% 90%, rgba(99,102,241,0.45), transparent 60%)",
  },
  {
    title: "Unified Design System",
    description:
      "Rebuilt a fragmented component library into a single token-driven system. Reduced design-to-dev handoff friction across four product teams.",
    tags: ["Design System", "AI Tooling"],
    metric: "3x Faster Ship",
    gradient:
      "radial-gradient(120% 120% at 80% 10%, rgba(99,102,241,0.4), transparent 55%), radial-gradient(120% 120% at 10% 90%, rgba(129,140,248,0.3), transparent 60%)",
  },
  {
    title: "Generative Onboarding Flow",
    description:
      "Created an adaptive onboarding that personalizes each step with generative content. Lifted activation by turning setup into a guided conversation.",
    tags: ["0-to-1 Product", "Design System"],
    metric: "+62% Activation",
    gradient:
      "radial-gradient(120% 120% at 50% 0%, rgba(129,140,248,0.4), transparent 55%), radial-gradient(120% 120% at 50% 100%, rgba(79,70,229,0.4), transparent 60%)",
  },
  {
    title: "Realtime AI Analytics Canvas",
    description:
      "Designed a live dashboard where teams query data in plain language. Surfaced insights instantly with an interface built for exploration.",
    tags: ["AI Tooling", "0-to-1 Product"],
    metric: "-70% Time-to-Insight",
    gradient:
      "radial-gradient(120% 120% at 15% 15%, rgba(99,102,241,0.42), transparent 55%), radial-gradient(120% 120% at 85% 85%, rgba(129,140,248,0.32), transparent 60%)",
  },
]

export function CaseStudies() {
  return (
    <section id="work" className="relative mx-auto w-full max-w-6xl px-5 pb-28 sm:px-8">
      {/* Section heading */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Selected Work
        </p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Case Studies
        </h2>
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
          A look at how I pair product strategy with AI tooling to move from
          zero to shipped, at speed.
        </p>
      </div>

      {/* 2-column grid */}
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {caseStudies.map((study) => (
          <article
            key={study.title}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20"
          >
            {/* Visual mockup placeholder */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                style={{ background: study.gradient }}
              />
              {/* grid texture on the mockup */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              {/* Metric callout badge, top right */}
              <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-semibold text-foreground shadow-lg backdrop-blur-md">
                <TrendingUp className="h-3.5 w-3.5 text-accent" />
                {study.metric}
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-2 pt-5">
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                {study.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {study.description}
              </p>

              {/* Arrow link button */}
              <a
                href="#work"
                className="group/link mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-foreground transition-colors hover:text-accent"
              >
                View Case Study
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
