import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Globe, Paintbrush2 } from "lucide-react";
import { portfolioCards } from "@forma/shared";
import { PortfolioBuilder } from "../features/portfolio-builder";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";
export function PortfolioPage() {
    const { username = "designer" } = useParams();
    const [cards, setCards] = useState(portfolioCards);
    useEffect(() => {
        fetchJson(`/portfolio/${username}`, { cards: portfolioCards }).then((data) => {
            setCards(data.cards);
        });
    }, [username]);
    return (_jsxs("div", { className: "mx-auto max-w-7xl px-6 py-14 lg:px-10", children: [_jsx(SectionHeading, { eyebrow: `forma.design/@${username}`, title: "A public portfolio with structure, taste, and motion.", description: "Portfolio editing is built around drag-and-drop blocks, theme selection, and critique embeds so the public page reflects both output and thinking.", action: _jsxs(Link, { to: "/app", className: "inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5", children: ["Open dashboard", _jsx(ArrowUpRight, { className: "size-4" })] }) }), _jsxs("div", { className: "mt-12 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]", children: [_jsxs("div", { className: "space-y-6", children: [_jsx(SurfaceCard, { className: "bg-charcoal text-white dark:bg-white dark:text-ink", children: _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm uppercase tracking-[0.3em] text-coral", children: "Public profile" }), _jsx("h2", { className: "mt-4 font-display text-5xl", children: "Ishu Verma" }), _jsx("p", { className: "mt-4 max-w-2xl text-lg leading-8 text-white/72 dark:text-ink/72", children: "Building calm, high-trust product experiences across fintech and systems-heavy products. Available for senior product design and design engineering roles." })] }), _jsxs("div", { className: "rounded-[1.75rem] bg-white/10 p-5 dark:bg-ink/10", children: [_jsx(Globe, { className: "size-7 text-coral" }), _jsx("p", { className: "mt-3 text-sm leading-7", children: "Custom domain, social cards, and SSR-ready public pages are part of the architecture." })] })] }) }), _jsx(PortfolioBuilder, { initialCards: cards })] }), _jsxs("div", { className: "space-y-6", children: [_jsxs(SurfaceCard, { children: [_jsx("p", { className: "text-sm uppercase tracking-[0.3em] text-coral", children: "Theme presets" }), _jsx("div", { className: "mt-5 grid gap-4", children: ["Minimal", "Editorial", "Bold"].map((theme) => (_jsxs("div", { className: "rounded-[1.75rem] border border-black/5 bg-mist p-5 dark:border-white/10 dark:bg-white/5", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Paintbrush2, { className: "size-5 text-coral" }), _jsx("p", { className: "text-lg font-semibold", children: theme })] }), _jsx("p", { className: "mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72", children: theme === "Minimal"
                                                        ? "Quiet spacing and restrained accents for clean product work."
                                                        : theme === "Editorial"
                                                            ? "Serif-led storytelling for process-heavy case studies."
                                                            : "High-contrast cards and bolder motion for standout personal brands." })] }, theme))) })] }), _jsxs(SurfaceCard, { children: [_jsx("p", { className: "text-sm uppercase tracking-[0.3em] text-coral", children: "Pro features" }), _jsx("h3", { className: "mt-4 font-display text-3xl", children: "Custom domains and richer sharing." }), _jsx("p", { className: "mt-4 text-sm leading-8 text-charcoal/72 dark:text-white/72", children: "The API is structured for DNS verification, CNAME onboarding, Express proxy routing, and paid upgrades through Stripe subscriptions." })] })] })] })] }));
}
