import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MoonStar, Sparkles, SunMedium } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../lib/theme";
import { cn } from "../../lib/utils";
const navItems = [
    { to: "/", label: "Home" },
    { to: "/app", label: "Critique" },
    { to: "/portfolio/ishu", label: "Portfolio" },
    { to: "/case-studio", label: "Case Studio" },
    { to: "/challenges", label: "Challenges" },
    { to: "/heatmap", label: "Heatmap" },
    { to: "/vault", label: "Vault" }
];
export function Header() {
    const { mode, toggleMode } = useTheme();
    return (_jsx("header", { className: "sticky top-0 z-50 border-b border-black/5 bg-cream/80 backdrop-blur-xl dark:border-white/10 dark:bg-ink/70", children: _jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10", children: [_jsxs(NavLink, { to: "/", className: "flex items-center gap-3", children: [_jsx("div", { className: "flex size-11 items-center justify-center rounded-2xl bg-charcoal text-cream shadow-soft dark:bg-white dark:text-ink", children: _jsx(Sparkles, { className: "size-5" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-display text-2xl", children: "Forma" }), _jsx("p", { className: "text-xs uppercase tracking-[0.28em] text-charcoal/55 dark:text-white/55", children: "Design critique platform" })] })] }), _jsx("nav", { className: "hidden items-center gap-2 rounded-full border border-black/5 bg-white/70 p-1.5 shadow-panel dark:border-white/10 dark:bg-white/5 lg:flex", children: navItems.map((item) => (_jsx(NavLink, { to: item.to, className: ({ isActive }) => cn("rounded-full px-4 py-2 text-sm font-medium transition", isActive
                            ? "bg-charcoal text-white dark:bg-white dark:text-ink"
                            : "text-charcoal/70 hover:bg-charcoal/5 dark:text-white/70 dark:hover:bg-white/10"), children: item.label }, item.to))) }), _jsxs("button", { type: "button", onClick: toggleMode, className: "inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium shadow-panel transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5", children: [mode === "light" ? _jsx(MoonStar, { className: "size-4" }) : _jsx(SunMedium, { className: "size-4" }), mode === "light" ? "Dark mode" : "Light mode"] })] }) }));
}
