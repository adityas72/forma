import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, Trophy } from "lucide-react";
import { weeklyChallenges, type ChallengeEntry } from "@forma/shared";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";

export function ChallengesPage() {
  const [votedId, setVotedId] = useState<string | null>(null);
  const [challenges, setChallenges] = useState<ChallengeEntry[]>(weeklyChallenges);

  useEffect(() => {
    fetchJson<ChallengeEntry[]>("/challenges", weeklyChallenges).then(setChallenges);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <SectionHeading
        eyebrow="Weekly Design Challenges"
        title="Ship something every week."
        description="Challenges are intentionally structured around briefs, deadlines, and rubric-based voting so designers get useful signal instead of empty applause."
      />

      <div className="mt-12 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="space-y-5">
          {challenges.map((challenge) => {
            const voted = votedId === challenge.id;
            return (
              <SurfaceCard key={challenge.id}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-coral">{challenge.category}</p>
                    <h2 className="mt-2 font-display text-3xl">{challenge.title}</h2>
                  </div>
                  {challenge.featured ? (
                    <span className="rounded-full bg-coral/15 px-3 py-1 text-xs font-semibold text-coral">
                      Featured
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-sm leading-8 text-charcoal/72 dark:text-white/72">{challenge.brief}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["clarity", "creativity", "usability"].map((label) => (
                    <div key={label} className="rounded-full bg-mist px-4 py-2 text-sm font-medium dark:bg-white/5">
                      {label}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setVotedId(challenge.id)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-white dark:bg-coral dark:text-ink"
                >
                  <motion.span animate={voted ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ duration: 0.4 }}>
                    <ThumbsUp className="size-4" />
                  </motion.span>
                  {voted ? "Vote submitted" : "Vote with rubric"}
                </button>
              </SurfaceCard>
            );
          })}
        </div>

        <div className="space-y-6">
          <SurfaceCard className="bg-charcoal text-white dark:bg-white dark:text-ink">
            <Trophy className="size-10 text-coral" />
            <h3 className="mt-5 font-display text-4xl">Winner badges live on public profiles.</h3>
            <p className="mt-4 text-sm leading-8 text-white/72 dark:text-ink/72">
              This gives designers a reason to return weekly, publish more work, and accumulate visible credibility over time.
            </p>
          </SurfaceCard>

          <SurfaceCard>
            <p className="text-sm uppercase tracking-[0.28em] text-coral">Automation-ready</p>
            <p className="mt-4 text-sm leading-8 text-charcoal/72 dark:text-white/72">
              The backend includes a scheduler boundary for Monday challenge publishing with `node-cron`, plus Socket.io event channels for live leaderboard and voting updates.
            </p>
          </SurfaceCard>
        </div>
      </div>
    </div>
  );
}
