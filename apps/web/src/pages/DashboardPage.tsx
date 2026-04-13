import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock3, Link2, UploadCloud } from "lucide-react";
import { sampleCritique, type CritiqueReport, type UserRole } from "@forma/shared";
import { Badge } from "../components/ui/Badge";
import { PrimaryButton } from "../components/ui/PrimaryButton";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";

const roles: UserRole[] = ["designer", "developer", "both"];

export function DashboardPage() {
  const [critique, setCritique] = useState<CritiqueReport>(sampleCritique);
  const [selectedRole, setSelectedRole] = useState<UserRole>("designer");
  const [hasUploaded, setHasUploaded] = useState(false);
  const [expandedIssue, setExpandedIssue] = useState(sampleCritique.issues[0]?.id);

  useEffect(() => {
    fetchJson<CritiqueReport>("/critique/sample", sampleCritique).then((data) => {
      setCritique(data);
      setExpandedIssue(data.issues[0]?.id ?? "");
    });
  }, []);

  const timeline = useMemo(
    () => [
      { label: "Role selected", done: true },
      { label: "First design uploaded", done: hasUploaded },
      { label: "Profile shared", done: false }
    ],
    [hasUploaded]
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <SectionHeading
        eyebrow="V1 Core Loop"
        title="Instant AI critique, shaped as a hiring-quality experience."
        description="This flow is intentionally tight: a calm three-step onboarding, a fast critique response, and a result page that privileges clarity over spectacle."
      />

      <div className="mt-12 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SurfaceCard>
          <p className="text-sm uppercase tracking-[0.28em] text-coral">Onboarding</p>
          <h2 className="mt-4 font-display text-4xl">Three steps. No wasted motion.</h2>
          <div className="mt-8 grid gap-4">
            <div>
              <p className="mb-3 text-sm font-semibold">Choose your role</p>
              <div className="flex flex-wrap gap-3">
                {roles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      selectedRole === role
                        ? "bg-charcoal text-white dark:bg-white dark:text-ink"
                        : "border border-black/10 bg-white dark:border-white/10 dark:bg-white/5"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-dashed border-coral/30 bg-coral/5 p-5">
              <div className="flex items-center gap-3">
                <UploadCloud className="size-5 text-coral" />
                <p className="font-semibold">Upload your first design</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72">
                Supports Figma screenshots, JPG, PNG, or a captured live URL. The production API is structured for Multer, Puppeteer, Cloudinary, and Claude streaming.
              </p>
              <PrimaryButton className="mt-5" onClick={() => setHasUploaded(true)}>
                Run instant critique
              </PrimaryButton>
            </div>

            <div className="rounded-[1.75rem] bg-mist p-5 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <Link2 className="size-5 text-coral" />
                <p className="font-semibold">Share your profile</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72">
                Once critiques and case studies are attached, the public portfolio becomes the output instead of an afterthought.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {timeline.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-2xl border border-black/5 bg-white/65 px-4 py-3 dark:border-white/10 dark:bg-white/5"
              >
                <span className="text-sm font-medium">{item.label}</span>
                {item.done ? (
                  <CheckCircle2 className="size-4 text-emerald-500" />
                ) : (
                  <Clock3 className="size-4 text-charcoal/35 dark:text-white/35" />
                )}
              </div>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard className="overflow-hidden p-0">
          <div className="grid min-h-full xl:grid-cols-[0.78fr_1.22fr]">
            <div className="border-b border-black/5 bg-charcoal p-6 text-white dark:border-white/10 dark:bg-white dark:text-ink xl:border-b-0 xl:border-r">
              <p className="text-sm uppercase tracking-[0.28em] text-white/60 dark:text-ink/55">
                Uploaded design
              </p>
              <img
                src={critique.imageUrl}
                alt={critique.projectName}
                className="mt-6 h-[420px] w-full rounded-[1.75rem] object-cover"
              />
              <p className="mt-4 text-xl font-semibold">{critique.projectName}</p>
              <p className="mt-2 text-sm leading-7 text-white/72 dark:text-ink/72">
                Severity-ranked critique with expandable fix suggestions, ready for saving and public sharing.
              </p>
            </div>

            <div className="bg-white/50 p-6 dark:bg-white/5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-coral">Structured critique</p>
                  <h2 className="mt-3 font-display text-4xl">Feedback that speaks UX.</h2>
                </div>
                <div className="rounded-[1.5rem] bg-coral/10 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-coral">Score</p>
                  <p className="text-3xl font-semibold">{critique.score}</p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-8 text-charcoal/72 dark:text-white/72">
                {critique.overview}
              </p>

              <div className="mt-8 space-y-4">
                {critique.issues.map((issue) => {
                  const open = expandedIssue === issue.id;
                  return (
                    <motion.div key={issue.id} layout className="rounded-[1.6rem] border border-black/5 bg-mist dark:border-white/10 dark:bg-white/5">
                      <button
                        type="button"
                        onClick={() => setExpandedIssue(open ? "" : issue.id)}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left"
                      >
                        <div>
                          <p className="text-xs uppercase tracking-[0.25em] text-coral">{issue.dimension}</p>
                          <h3 className="mt-2 text-lg font-semibold">{issue.title}</h3>
                        </div>
                        <Badge severity={issue.severity} />
                      </button>
                      {open ? (
                        <div className="border-t border-black/5 px-5 pb-5 pt-4 dark:border-white/10">
                          <p className="text-sm leading-7 text-charcoal/72 dark:text-white/72">
                            {issue.summary}
                          </p>
                          <div className="mt-4 rounded-2xl bg-white px-4 py-4 text-sm leading-7 dark:bg-ink/35">
                            <span className="font-semibold">Fix suggestion:</span> {issue.suggestion}
                          </div>
                        </div>
                      ) : null}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}
