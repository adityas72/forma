import { useEffect, useState } from "react";
import { designSystemSeed, type DesignTokenGroup } from "@forma/shared";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";

export function VaultPage() {
  const [groups, setGroups] = useState<DesignTokenGroup[]>(designSystemSeed);

  useEffect(() => {
    fetchJson<DesignTokenGroup[]>("/vault", designSystemSeed).then(setGroups);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <SectionHeading
        eyebrow="Design System Vault"
        title="Design systems documented like working product infrastructure."
        description="Tokens, type scales, spacing rules, component guidance, and do-or-don't examples all belong in one searchable place that can be public or private."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {groups.map((group) => (
          <SurfaceCard key={group.id}>
            <p className="text-sm uppercase tracking-[0.28em] text-coral">{group.name}</p>
            <h2 className="mt-4 font-display text-3xl">{group.description}</h2>
            <div className="mt-6 space-y-4">
              {group.tokens.map((token) => (
                <div
                  key={token.label}
                  className="rounded-[1.6rem] border border-black/5 bg-mist p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold">{token.label}</p>
                    <code className="rounded-full bg-white px-3 py-1 text-xs dark:bg-ink/30">
                      {token.value}
                    </code>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72">
                    {token.note}
                  </p>
                </div>
              ))}
            </div>
          </SurfaceCard>
        ))}
      </div>
    </div>
  );
}
