import { ArrowRight, Layers3, LayoutDashboard, ShieldCheck, Sparkles, Target, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { platformStats, sampleCritique, weeklyChallenges } from "@forma/shared";
import { landingCopy } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { StatPill } from "../components/ui/StatPill";
import { SurfaceCard } from "../components/ui/SurfaceCard";

const features = [
  {
    icon: Sparkles,
    title: "Feedback that speaks UX, not opinion.",
    body:
      "Upload any design. In seconds, Forma analyzes your work across visual hierarchy, color contrast, typography, spacing, and Gestalt principles — and returns a structured, severity-ranked critique you can act on immediately. No more waiting days for a mentor's reply or guessing why something feels off."
  },
  {
    icon: LayoutDashboard,
    title: "A portfolio that shows how you think, not just what you made.",
    body:
      "Build a public design portfolio at your own link, with a layout you actually control. Add case studies, upload process shots, embed your best critiques, and let your design system speak for itself. Set a custom domain in one click when you're ready."
  },
  {
    icon: Layers3,
    title: "Process is the portfolio. Now you can document it properly.",
    body:
      "Every great hire can explain their decisions. Forma's case study editor gives you a structured format — problem, research, personas, wireframes, final design, outcome — so you can write the story behind the pixels, not just show the pixels."
  },
  {
    icon: Target,
    title: "Ship something every week.",
    body:
      "Weekly briefs. Real constraints. Community voting with structured rubrics. Whether you want to practice, get visible, or just stay sharp — Forma gives you a reason to design something new every Monday."
  },
  {
    icon: Zap,
    title: "See your design through fresh eyes before anyone else does.",
    body:
      "Upload any screen and Forma's AI generates a visual attention map — showing you where users will look first, what gets ignored, and whether your hierarchy is working the way you think it is. No eye-tracking lab required."
  }
];

export function LandingPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-hero-wash">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-28">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-8 inline-flex rounded-full border border-coral/20 bg-white/80 px-4 py-2 text-sm font-medium text-charcoal/70 shadow-panel dark:bg-white/5 dark:text-white/70">
                AI critique, public portfolio, living case studies
              </div>
              <h1 className="max-w-4xl font-display text-5xl leading-[0.98] md:text-7xl">
                {landingCopy.heroTitle}
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-9 text-charcoal/72 dark:text-white/72">
                {landingCopy.heroBody}
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/app"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coral dark:bg-coral dark:text-ink"
                >
                  {landingCopy.heroCtaPrimary}
                </Link>
                <Link
                  to="/portfolio/ishu"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-4 text-sm font-semibold transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5"
                >
                  {landingCopy.heroCtaSecondary}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>

            <div className="mt-12 flex flex-wrap gap-3">
              {platformStats.map((stat) => (
                <StatPill key={stat} label={stat} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <SurfaceCard className="relative overflow-hidden p-0">
              <div className="grid gap-6 p-6">
                <div className="rounded-[1.75rem] bg-charcoal p-5 text-white dark:bg-white dark:text-ink">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-white/60 dark:text-ink/50">
                        Critique score
                      </p>
                      <p className="mt-3 text-5xl font-semibold">{sampleCritique.score}</p>
                    </div>
                    <div className="rounded-full bg-white/10 px-4 py-2 text-sm dark:bg-ink/10">
                      +{sampleCritique.improvementTrend}% from last iteration
                    </div>
                  </div>
                  <p className="mt-5 max-w-md text-sm leading-7 text-white/75 dark:text-ink/70">
                    {sampleCritique.overview}
                  </p>
                </div>

                <div className="grid gap-4">
                  {sampleCritique.issues.map((issue) => (
                    <div
                      key={issue.id}
                      className="rounded-[1.5rem] border border-black/5 bg-mist p-5 dark:border-white/10 dark:bg-white/5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.25em] text-coral">
                            {issue.dimension}
                          </p>
                          <h3 className="mt-2 text-lg font-semibold">{issue.title}</h3>
                        </div>
                        <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize dark:bg-white/10">
                          {issue.severity}
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72">
                        {issue.suggestion}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SurfaceCard>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <SectionHeading
          eyebrow="Why Forma"
          title="Built like a serious UX product, not a generic tool."
          description="Everything from typography to interaction rhythm is designed to make the product itself feel like a case study in interface craft."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
            >
              <SurfaceCard className="h-full">
                <feature.icon className="size-10 text-coral" />
                <h3 className="mt-6 max-w-xl font-display text-3xl leading-tight">{feature.title}</h3>
                <p className="mt-5 text-base leading-8 text-charcoal/72 dark:text-white/72">
                  {feature.body}
                </p>
              </SurfaceCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <SectionHeading
          eyebrow="Onboarding"
          title="Three steps to the first wow moment."
          description="Choose your role, upload your first design, and share a profile that already tells a better story than a static portfolio ever could."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            "Choose your role (designer, developer, both)",
            "Upload your first design for an instant AI critique",
            "Share your profile link"
          ].map((step, index) => (
            <SurfaceCard key={step}>
              <p className="text-sm uppercase tracking-[0.3em] text-coral">Step {index + 1}</p>
              <h3 className="mt-5 font-display text-3xl">{step}</h3>
              <p className="mt-4 text-sm leading-7 text-charcoal/70 dark:text-white/70">
                The first critique is designed to land within 10 seconds, creating the retention-driving moment immediately after signup.
              </p>
            </SurfaceCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <SurfaceCard className="bg-charcoal text-white dark:bg-white dark:text-ink">
            <p className="text-sm uppercase tracking-[0.3em] text-coral">Design challenges</p>
            <h3 className="mt-4 font-display text-4xl">Weekly prompts that keep the community moving.</h3>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70 dark:text-ink/70">
              Structured rubrics replace empty upvotes, and featured winners earn badges that strengthen their public profile over time.
            </p>
          </SurfaceCard>
          <div className="space-y-4">
            {weeklyChallenges.map((challenge) => (
              <SurfaceCard key={challenge.id}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-coral">{challenge.category}</p>
                    <h3 className="mt-2 font-display text-2xl">{challenge.title}</h3>
                  </div>
                  {challenge.featured ? (
                    <span className="rounded-full bg-coral/15 px-3 py-1 text-xs font-semibold text-coral">
                      Featured
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-7 text-charcoal/70 dark:text-white/70">{challenge.brief}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-charcoal px-8 py-14 text-center text-white shadow-soft dark:bg-white dark:text-ink">
          <ShieldCheck className="mx-auto size-12 text-coral" />
          <p className="mt-8 font-display text-4xl md:text-5xl">
            Your next design role starts with showing your process.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/72 dark:text-ink/72">
            Upload your first design. Get your first critique. Build your portfolio. All in one place.
          </p>
          <Link
            to="/app"
            className="mt-9 inline-flex rounded-full bg-white px-6 py-4 text-sm font-semibold text-charcoal transition hover:-translate-y-0.5 dark:bg-ink dark:text-white"
          >
            Start for free — no credit card needed
          </Link>
        </div>
      </section>
    </div>
  );
}
