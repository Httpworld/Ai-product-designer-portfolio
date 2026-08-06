import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { CaseStudies } from "@/components/case-studies"
import { AiWorkflow } from "@/components/ai-workflow"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Radial indigo glow, top-center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(99,102,241,0.28) 0%, rgba(99,102,241,0.10) 35%, rgba(11,15,23,0) 70%)",
        }}
      />
      {/* faint grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(70% 50% at 50% 0%, #000 0%, transparent 80%)",
        }}
      />

      <SiteHeader />
      <Hero />
      <CaseStudies />
      <AiWorkflow />
    </main>
  )
}
