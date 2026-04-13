import type { ReactNode } from "react";
import { ThemeProvider } from "../../lib/theme";
import { Header } from "./Header";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-cream text-charcoal transition-colors duration-300 dark:bg-ink dark:text-white">
        <Header />
        <main>{children}</main>
      </div>
    </ThemeProvider>
  );
}
