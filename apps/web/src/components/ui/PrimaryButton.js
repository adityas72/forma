import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "../../lib/utils";
export function PrimaryButton({ children, className, ...props }) {
    return (_jsx("button", { className: cn("inline-flex items-center justify-center rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coral dark:bg-coral dark:text-ink", className), ...props, children: children }));
}
