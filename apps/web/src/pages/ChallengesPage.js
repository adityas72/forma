import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, Trophy } from "lucide-react";
import { weeklyChallenges } from "@forma/shared";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";
export function ChallengesPage() {
    const [votedId, setVotedId] = useState(null);
    const [challenges, setChallenges] = useState(weeklyChallenges);
    useEffect(() => {
        fetchJson("/challenges", weeklyChallenges).then(setChallenges);
    }, []);
    return (_jsxs("div", { className: "mx-auto max-w-7xl px-6 py-14 lg:px-10", children: [_jsx(SectionHeading, { eyebrow: "Weekly Design Challenges", title: "Ship something every week.", description: "Challenges are intentionally structured around briefs, deadlines, and rubric-based voting so designers get useful signal instead of empty applause." }), _jsxs("div", { className: "mt-12 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]", children: [_jsx("div", { className: "space-y-5", children: challenges.map((challenge) => {
                            const voted = votedId === challenge.id;
                            return (_jsxs(SurfaceCard, { children: [_jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.25em] text-coral", children: challenge.category }), _jsx("h2", { className: "mt-2 font-display text-3xl", children: challenge.title })] }), challenge.featured ? (_jsx("span", { className: "rounded-full bg-coral/15 px-3 py-1 text-xs font-semibold text-coral", children: "Featured" })) : null] }), _jsx("p", { className: "mt-4 text-sm leading-8 text-charcoal/72 dark:text-white/72", children: challenge.brief }), _jsx("div", { className: "mt-6 flex flex-wrap gap-3", children: ["clarity", "creativity", "usability"].map((label) => (_jsx("div", { className: "rounded-full bg-mist px-4 py-2 text-sm font-medium dark:bg-white/5", children: label }, label))) }), _jsxs("button", { type: "button", onClick: () => setVotedId(challenge.id), className: "mt-6 inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-white dark:bg-coral dark:text-ink", children: [_jsx(motion.span, { animate: voted ? { scale: [1, 1.25, 1] } : { scale: 1 }, transition: { duration: 0.4 }, children: _jsx(ThumbsUp, { className: "size-4" }) }), voted ? "Vote submitted" : "Vote with rubric"] })] }, challenge.id));
                        }) }), _jsxs("div", { className: "space-y-6", children: [_jsxs(SurfaceCard, { className: "bg-charcoal text-white dark:bg-white dark:text-ink", children: [_jsx(Trophy, { className: "size-10 text-coral" }), _jsx("h3", { className: "mt-5 font-display text-4xl", children: "Winner badges live on public profiles." }), _jsx("p", { className: "mt-4 text-sm leading-8 text-white/72 dark:text-ink/72", children: "This gives designers a reason to return weekly, publish more work, and accumulate visible credibility over time." })] }), _jsxs(SurfaceCard, { children: [_jsx("p", { className: "text-sm uppercase tracking-[0.28em] text-coral", children: "Automation-ready" }), _jsx("p", { className: "mt-4 text-sm leading-8 text-charcoal/72 dark:text-white/72", children: "The backend includes a scheduler boundary for Monday challenge publishing with `node-cron`, plus Socket.io event channels for live leaderboard and voting updates." })] })] })] })] }));
}
