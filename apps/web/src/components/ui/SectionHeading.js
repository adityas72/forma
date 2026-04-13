import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function SectionHeading({ eyebrow, title, description, action }) {
    return (_jsxs("div", { className: "flex flex-col gap-5 md:flex-row md:items-end md:justify-between", children: [_jsxs("div", { className: "max-w-2xl", children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.3em] text-coral", children: eyebrow }), _jsx("h2", { className: "mt-3 font-display text-4xl leading-tight md:text-5xl", children: title }), _jsx("p", { className: "mt-4 text-lg leading-8 text-charcoal/70 dark:text-white/70", children: description })] }), action] }));
}
