export const platformStats = [
    "8,200+ designers",
    "41,000+ critiques run",
    "3,100+ case studies published",
    "94% said Forma gave better feedback than peer review"
];
export const sampleCritique = {
    id: "crit-01",
    projectName: "Nebula fintech onboarding",
    score: 84,
    improvementTrend: 12,
    uploadedAt: "2026-04-12T18:30:00.000Z",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    overview: "The onboarding flow is visually polished and emotionally warm, but the primary action competes with decorative cards and the mobile spacing rhythm breaks down in the lower third.",
    issues: [
        {
            id: "issue-01",
            title: "Primary action loses dominance below the hero copy",
            severity: "critical",
            dimension: "Visual hierarchy",
            summary: "The CTA blends into surrounding cards because the button fill and nearby illustrations share similar contrast weight.",
            suggestion: "Increase contrast on the button, reduce nearby illustration saturation, and add 12-16px more separation above secondary cards."
        },
        {
            id: "issue-02",
            title: "Body copy contrast falls short on warm surfaces",
            severity: "suggested",
            dimension: "Color contrast",
            summary: "Secondary labels on peach-tinted panels are likely to miss WCAG AA at smaller sizes.",
            suggestion: "Darken muted text tokens and reserve tinted surfaces for large display content or non-essential metadata."
        },
        {
            id: "issue-03",
            title: "Icon spacing feels inconsistent in the step list",
            severity: "minor",
            dimension: "Spacing consistency",
            summary: "The optical gap between icon, title, and description varies card to card, which softens the otherwise strong rhythm.",
            suggestion: "Use a shared 8px spacing scale for icon-to-title and 12px for title-to-body across all list items."
        }
    ]
};
export const portfolioCards = [
    {
        id: "card-1",
        type: "bio",
        title: "Designing calm, high-trust product experiences",
        description: "Product designer focused on fintech, healthcare, and interface systems that feel deeply human."
    },
    {
        id: "card-2",
        type: "project",
        title: "Nebula",
        description: "Mobile-first onboarding redesign that improved activation by 18%."
    },
    {
        id: "card-3",
        type: "caseStudy",
        title: "Case study: accessibility uplift",
        description: "Research, audits, prototypes, and outcome metrics across a travel booking flow."
    },
    {
        id: "card-4",
        type: "critique",
        title: "Saved critique highlight",
        description: "Structured AI review showing hierarchy, contrast, and mobile scale improvements."
    },
    {
        id: "card-5",
        type: "skills",
        title: "Craft stack",
        description: "Product strategy, interaction design, accessibility, prototyping, design systems."
    },
    {
        id: "card-6",
        type: "contact",
        title: "Open to senior product design roles",
        description: "Available for full-time product teams and selected freelance system work."
    }
];
export const caseStudyTemplate = [
    { id: "problem", label: "Problem Statement", content: "What was broken, unclear, or underserved?" },
    { id: "research", label: "Research Insights", content: "What did interviews, analytics, and audits reveal?" },
    { id: "persona", label: "Persona Cards", content: "Who were the primary users and what mattered most?" },
    { id: "journey", label: "User Journey Map", content: "Where did friction appear before the redesign?" },
    { id: "wireframes", label: "Wireframe Gallery", content: "How did the structure evolve through exploration?" },
    { id: "final", label: "Final Design", content: "Show the final flows and the reasoning behind them." },
    { id: "outcomes", label: "Outcome Metrics", content: "What changed after launch or testing?" }
];
export const weeklyChallenges = [
    {
        id: "challenge-1",
        title: "Redesign Airbnb search results for accessibility",
        brief: "Rework hierarchy, filter discoverability, and contrast to improve inclusive trip planning on mobile.",
        category: "Accessibility",
        deadline: "2026-04-19"
    },
    {
        id: "challenge-2",
        title: "Design a fintech onboarding flow in 3 screens",
        brief: "Create an onboarding sequence that balances compliance clarity with emotional trust.",
        category: "Fintech",
        deadline: "2026-04-26",
        featured: true
    }
];
export const sampleHeatmap = {
    id: "heat-01",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    summary: "Users are likely to fixate on the hero statement and upper-right call-to-action first, then scan the stat cluster. The bottom testimonial band currently receives low attention.",
    points: [
        { x: 22, y: 18, intensity: 0.92 },
        { x: 66, y: 21, intensity: 0.78 },
        { x: 39, y: 44, intensity: 0.6 },
        { x: 72, y: 56, intensity: 0.48 },
        { x: 28, y: 76, intensity: 0.34 }
    ]
};
export const designSystemSeed = [
    {
        id: "colors",
        name: "Color tokens",
        description: "Warm neutrals and focused accent tones for calm, editorial interfaces.",
        tokens: [
            { label: "Canvas / cream-50", value: "#FAF9F6", note: "Default page background" },
            { label: "Text / charcoal-900", value: "#1A1A2E", note: "Primary text and nav" },
            { label: "Accent / rose-400", value: "#E8A598", note: "Gentle highlight and strokes" },
            { label: "Action / coral-500", value: "#F4845F", note: "Primary CTA and focus moments" }
        ]
    },
    {
        id: "type",
        name: "Typography scale",
        description: "Expressive display serif paired with a practical interface sans.",
        tokens: [
            { label: "Display XL", value: "64/68 Fraunces", note: "Landing hero" },
            { label: "Heading L", value: "36/42 Fraunces", note: "Feature section titles" },
            { label: "Body M", value: "18/30 DM Sans", note: "Core explanatory content" },
            { label: "Label S", value: "13/18 DM Sans", note: "Metadata, chips, and controls" }
        ]
    }
];
