import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsx(AppLayout, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(LandingPage, {}) }), _jsx(Route, { path: "/app", element: _jsx(DashboardPage, {}) }), _jsx(Route, { path: "/portfolio/:username", element: _jsx(PortfolioPage, {}) }), _jsx(Route, { path: "/case-studio", element: _jsx(CaseStudyPage, {}) }), _jsx(Route, { path: "/challenges", element: _jsx(ChallengesPage, {}) }), _jsx(Route, { path: "/heatmap", element: _jsx(HeatmapPage, {}) }), _jsx(Route, { path: "/vault", element: _jsx(VaultPage, {}) })] }) }));
}
