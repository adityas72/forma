import { useState } from "react";
import { caseStudyTemplate } from "@forma/shared";
import { Eye, ImagePlus, Lock, PenSquare } from "lucide-react";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";

export function CaseStudyPage() {
  const [activeVisibility, setActiveVisibility] = useState<"draft" | "public" | "portfolio-only">("public");

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <SectionHeading
        eyebrow="Case Study Studio"
        title="Process is the portfolio. Now you can document it properly."
        description="This editor is shaped around how UX teams actually tell the story of decisions: evidence first, structure second, visuals woven throughout."
      />

      <div className="mt-12 grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
        <div className="space-y-6">
          <SurfaceCard>
            <p className="text-sm uppercase tracking-[0.28em] text-coral">Visibility</p>
            <div className="mt-5 grid gap-3">
              {(["draft", "public", "portfolio-only"] as const).map((state) => (
                <button
                  key={state}
                  type="button"
                  onClick={() => setActiveVisibility(state)}
                  className={`rounded-[1.4rem] px-4 py-4 text-left transition ${
                    state === activeVisibility
                      ? "bg-charcoal text-white dark:bg-white dark:text-ink"
                      : "bg-mist dark:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {state === "draft" ? <Lock className="size-4" /> : state === "public" ? <Eye className="size-4" /> : <PenSquare className="size-4" />}
                    <span className="font-semibold capitalize">{state}</span>
                  </div>
                </button>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <p className="text-sm uppercase tracking-[0.28em] text-coral">Media</p>
            <div className="mt-5 rounded-[1.75rem] border border-dashed border-coral/30 bg-coral/5 p-6">
              <ImagePlus className="size-6 text-coral" />
              <p className="mt-4 font-semibold">Cloudinary-ready uploads</p>
              <p className="mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72">
                Wireframes, research boards, and final mockups can slot directly into the story while staying optimized for the public page.
              </p>
            </div>
          </SurfaceCard>
        </div>

        <SurfaceCard className="space-y-5">
          {caseStudyTemplate.map((section) => (
            <div
              key={section.id}
              className="rounded-[1.75rem] border border-black/5 bg-white/80 p-5 dark:border-white/10 dark:bg-ink/30"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-coral">{section.label}</p>
              <div
                contentEditable
                suppressContentEditableWarning
                className="mt-4 min-h-[96px] rounded-2xl bg-mist p-4 text-sm leading-8 outline-none dark:bg-white/5"
              >
                {section.content}
              </div>
            </div>
          ))}
        </SurfaceCard>
      </div>
    </div>
  );
}
