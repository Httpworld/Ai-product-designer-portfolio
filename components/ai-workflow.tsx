import {
  LayoutTemplate,
  Sparkles,
  SquareTerminal,
  Bot,
  Compass,
  Wand2,
  PenTool,
  Rocket,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"

type Tool = {
  name: string
  role: string
  icon: LucideIcon
  proficiency: number
}

const tools: Tool[] = [
  {
    name: "v0",
    role: "Layout Generation",
    icon: LayoutTemplate,
    proficiency: 99,
  },
  {
    name: "Midjourney",
    role: "Asset Creation",
    icon: Sparkles,
    proficiency: 92,
  },
  {
    name: "Cursor",
    role: "Code Authoring",
    icon: SquareTerminal,
    proficiency: 96,
  },
  {
    name: "Claude",
    role: "Strategy & Copy",
    icon: Bot,
    proficiency: 94,
  },
]

type Step = {
  label: string
  icon: LucideIcon
}

const steps: Step[] = [
  { label: "Strategy", icon: Compass },
  { label: "AI Generation", icon: Wand2 },
  { label: "Human Refinement", icon: PenTool },
  { label: "Code Deployment", icon: Rocket },
]

export function AiWorkflow() {
  return (
    <section
      id="workflow"
      className="relative mx-auto w-full max-w-6xl px-5 pb-28 sm:px-8"
    >
      {/* Section heading */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          AI Tooling &amp; Workflow
        </p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          A 99% AI Design Process
        </h2>
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
          Nearly every pixel and line of code runs through an AI-first pipeline.
          Here is the stack and the steps that make shipping at 10x speed
          possible.
        </p>
      </div>

      {/* Tool grid: 2-col mobile, 4-col desktop */}
      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon
          return (
            <article
              key={tool.name}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-accent ring-1 ring-inset ring-primary/30 transition-colors group-hover:bg-primary/25">
                <Icon className="h-5 w-5" />
              </span>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                {tool.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{tool.role}</p>

              {/* Proficiency metric indicator */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-muted-foreground">Proficiency</span>
                  <span className="font-mono text-accent">
                    {tool.proficiency}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500 group-hover:brightness-110"
                    style={{ width: `${tool.proficiency}%` }}
                  />
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Process Timeline */}
      <div className="mt-8 rounded-2xl border border-border bg-card p-6 backdrop-blur-md sm:p-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Process Timeline
        </p>
        <ol className="mt-6 flex flex-col gap-2 md:flex-row md:items-start md:gap-0">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <li
                key={step.label}
                className="flex flex-col md:flex-1"
              >
                <div className="flex items-center gap-4 md:relative md:flex-col md:gap-3 md:text-center">
                  {/* Step marker */}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="md:mt-1">
                    <span className="block font-mono text-xs text-muted-foreground">
                      {`0${i + 1}`}
                    </span>
                    <span className="block text-sm font-medium text-foreground">
                      {step.label}
                    </span>
                  </div>

                  {/* Connector arrow (hidden after last step). Vertical on
                      mobile in the label column, horizontal on desktop
                      overlapping into the next step. */}
                  {i < steps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="ml-auto h-4 w-4 rotate-90 text-primary/50 md:absolute md:left-[calc(50%+2.75rem)] md:ml-0 md:mt-6 md:h-5 md:w-5 md:rotate-0"
                    />
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
