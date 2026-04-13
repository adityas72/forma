import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { designSystemSeed } from "@forma/shared";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";
export function VaultPage() {
    const [groups, setGroups] = useState(designSystemSeed);
    useEffect(() => {
        fetchJson("/vault", designSystemSeed).then(setGroups);
    }, []);
    return (_jsxs("div", { className: "mx-auto max-w-7xl px-6 py-14 lg:px-10", children: [_jsx(SectionHeading, { eyebrow: "Design System Vault", title: "Design systems documented like working product infrastructure.", description: "Tokens, type scales, spacing rules, component guidance, and do-or-don't examples all belong in one searchable place that can be public or private." }), _jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-2", children: groups.map((group) => (_jsxs(SurfaceCard, { children: [_jsx("p", { className: "text-sm uppercase tracking-[0.28em] text-coral", children: group.name }), _jsx("h2", { className: "mt-4 font-display text-3xl", children: group.description }), _jsx("div", { className: "mt-6 space-y-4", children: group.tokens.map((token) => (_jsxs("div", { className: "rounded-[1.6rem] border border-black/5 bg-mist p-4 dark:border-white/10 dark:bg-white/5", children: [_jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsx("p", { className: "font-semibold", children: token.label }), _jsx("code", { className: "rounded-full bg-white px-3 py-1 text-xs dark:bg-ink/30", children: token.value })] }), _jsx("p", { className: "mt-3 text-sm leading-7 text-charcoal/72 dark:text-white/72", children: token.note })] }, token.label))) })] }, group.id))) })] }));
}
