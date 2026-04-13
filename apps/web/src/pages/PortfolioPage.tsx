import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Globe, Paintbrush2 } from "lucide-react";
import { portfolioCards, type PortfolioCard } from "@forma/shared";
import { PortfolioBuilder } from "../features/portfolio-builder";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";

interface PortfolioPayload {
  cards: PortfolioCard[];
}

export function PortfolioPage() {
  const { username = "designer" } = useParams();
  const [cards, setCards] = useState(portfolioCards);

  useEffect(() => {
    fetchJson<PortfolioPayload>(`/portfolio/${username}`, { cards: portfolioCards }).then((data) => {
      setCards(data.cards);
    });
  }, [username]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <SectionHeading
        eyebrow={`forma.design/@${username}`}
        title="A public portfolio with structure, taste, and motion."
        description="Portfolio editing is built around drag-and-drop blocks, theme selection, and critique embeds so the public page reflects both output and thinking."
        action={
          <Link
            to="/app"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5"
          >
            Open dashboard
            <ArrowUpRight className="size-4" />
          </Link>
        }
      />

      <div className="mt-12 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <SurfaceCard className="bg-charcoal text-white dark:bg-white dark:text-ink">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-coral">Public profile</p>
                <h2 className="mt-4 font-display text-5xl">Ishu Verma</h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-white/72 dark:text-ink/72">
                  Building calm, high-trust product experiences across fintech and systems-heavy products. Available for senior product design and design engineering roles.
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-white/10 p-5 dark:bg-ink/10">
                <Globe className="size-7 text-coral" />
                <p className="mt-3 text-sm leading-7">Custom domain, social cards, and SSR-ready public pages are part of the architecture.</p>
              </div>
            </div>
          </SurfaceCard>

          <PortfolioBuilder initialCards={cards} />
        </div>

        <div className="space-y-6">
          <SurfaceCard>
            <p className="text-sm uppercase tracking-[0.3em] text-coral">Theme presets</p>
            <div className="mt-5 grid gap-4">
              {["Minimal", "Editorial", "Bold"].map((theme) => (
                <div
                  key={theme}
                  className="rounded-[1.75rem] border border-black/5 bg-mist p-5 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex items-center gap-3">
                    <Paintbrush2 className="size-5 text-coral" />
                    <p className="text-lg font-semibold">{theme}</p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72">
                    {theme === "Minimal"
                      ? "Quiet spacing and restrained accents for clean product work."
                      : theme === "Editorial"
                        ? "Serif-led storytelling for process-heavy case studies."
                        : "High-contrast cards and bolder motion for standout personal brands."}
                  </p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <p className="text-sm uppercase tracking-[0.3em] text-coral">Pro features</p>
            <h3 className="mt-4 font-display text-3xl">Custom domains and richer sharing.</h3>
            <p className="mt-4 text-sm leading-8 text-charcoal/72 dark:text-white/72">
              The API is structured for DNS verification, CNAME onboarding, Express proxy routing, and paid upgrades through Stripe subscriptions.
            </p>
          </SurfaceCard>
        </div>
      </div>
    </div>
  );
}
