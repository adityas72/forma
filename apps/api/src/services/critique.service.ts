import { sampleCritique } from "@forma/shared";

export const critiqueService = {
  getSampleCritique() {
    return sampleCritique;
  },

  analyzeDesign(projectName: string) {
    return {
      ...sampleCritique,
      id: `crit-${Date.now()}`,
      projectName
    };
  },

  getCritiqueStream() {
    return [
      { phase: "ingest", message: "Capturing upload and normalizing asset for analysis." },
      { phase: "hierarchy", message: "Evaluating visual hierarchy and CTA dominance." },
      { phase: "a11y", message: "Checking contrast and typography readability against WCAG guidance." },
      { phase: "layout", message: "Reviewing spacing consistency, Gestalt groupings, and mobile scale." },
      { phase: "compose", message: "Structuring severity-ranked critique with fix suggestions." }
    ];
  }
};
