import type { Severity } from "@forma/shared";
import { cn } from "../../lib/utils";

const styles: Record<Severity, string> = {
  critical: "bg-red-500/12 text-red-600 ring-red-500/20 dark:text-red-300",
  suggested: "bg-amber-500/12 text-amber-700 ring-amber-500/20 dark:text-amber-300",
  minor: "bg-slate-500/12 text-slate-700 ring-slate-500/20 dark:text-slate-300"
};

export function Badge({ severity }: { severity: Severity }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset",
        styles[severity]
      )}
    >
      {severity}
    </span>
  );
}
