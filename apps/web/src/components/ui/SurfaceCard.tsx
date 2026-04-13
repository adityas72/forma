import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function SurfaceCard({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[2rem] border border-black/5 bg-white/80 p-6 shadow-panel backdrop-blur-sm dark:border-white/10 dark:bg-white/5",
        className
      )}
    >
      {children}
    </div>
  );
}
