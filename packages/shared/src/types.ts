export type Severity = "critical" | "suggested" | "minor";
export type ThemeMode = "light" | "dark";
export type UserRole = "designer" | "developer" | "both";
export type PortfolioTheme = "minimal" | "editorial" | "bold";
export type ChallengeVisibility = "draft" | "public" | "portfolio-only";

export interface CritiqueIssue {
  id: string;
  title: string;
  severity: Severity;
  dimension: string;
  summary: string;
  suggestion: string;
}

export interface CritiqueReport {
  id: string;
  projectName: string;
  score: number;
  improvementTrend: number;
  uploadedAt: string;
  imageUrl: string;
  overview: string;
  issues: CritiqueIssue[];
}

export interface PortfolioCard {
  id: string;
  type: "project" | "caseStudy" | "bio" | "skills" | "contact" | "critique";
  title: string;
  description: string;
  accent?: string;
}

export interface CaseStudySection {
  id: string;
  label: string;
  content: string;
}

export interface ChallengeEntry {
  id: string;
  title: string;
  brief: string;
  category: string;
  deadline: string;
  featured?: boolean;
}

export interface HeatmapPoint {
  x: number;
  y: number;
  intensity: number;
}

export interface HeatmapPrediction {
  id: string;
  imageUrl: string;
  summary: string;
  points: HeatmapPoint[];
}

export interface DesignTokenGroup {
  id: string;
  name: string;
  description: string;
  tokens: Array<{
    label: string;
    value: string;
    note: string;
  }>;
}
