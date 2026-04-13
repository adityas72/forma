import { Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { LandingPage } from "./pages/LandingPage";
import { DashboardPage } from "./pages/DashboardPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { ChallengesPage } from "./pages/ChallengesPage";
import { HeatmapPage } from "./pages/HeatmapPage";
import { VaultPage } from "./pages/VaultPage";

export function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<DashboardPage />} />
        <Route path="/portfolio/:username" element={<PortfolioPage />} />
        <Route path="/case-studio" element={<CaseStudyPage />} />
        <Route path="/challenges" element={<ChallengesPage />} />
        <Route path="/heatmap" element={<HeatmapPage />} />
        <Route path="/vault" element={<VaultPage />} />
      </Routes>
    </AppLayout>
  );
}
