export interface FormField {
  id: string;
  label: string;
  type: "text" | "number" | "textarea" | "select" | "email";
  placeholder?: string;
  helperText?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
}

export interface FormSection {
  id: string;
  title: string;
  fields: FormField[];
}

export interface StudioStage {
  id: string;
  label: string;
  icon: string;
  sections: FormSection[];
}

export const STUDIO_STAGES: StudioStage[] = [
  {
    id: "product-overview",
    label: "Product Overview",
    icon: "1",
    sections: [
      {
        id: "basic",
        title: "Basic Information",
        fields: [
          { id: "product-name", label: "Product Name", type: "text", placeholder: "Enter product name...", required: true },
          { id: "product-type", label: "Product Type", type: "select", options: [
            { label: "SaaS Platform", value: "saas" },
            { label: "Mobile App", value: "mobile" },
            { label: "API Service", value: "api" },
            { label: "Marketplace", value: "marketplace" },
          ], required: true },
          { id: "description", label: "Description", type: "textarea", placeholder: "Brief description of the product...", helperText: "Keep it concise — 2–3 sentences" },
        ],
      },
      {
        id: "goals",
        title: "Business Goals",
        fields: [
          { id: "primary-goal", label: "Primary Goal", type: "text", placeholder: "e.g. Increase user retention by 20%...", required: true },
          { id: "success-metric", label: "Success Metric", type: "text", placeholder: "e.g. MAU, NPS, Revenue..." },
        ],
      },
    ],
  },
  {
    id: "market-research",
    label: "Market Research",
    icon: "2",
    sections: [
      {
        id: "audience",
        title: "Target Audience",
        fields: [
          { id: "target-audience", label: "Target Audience", type: "text", placeholder: "Enter target audience...", required: true },
          { id: "audience-size", label: "Estimated Audience Size", type: "select", options: [
            { label: "< 10,000", value: "small" },
            { label: "10,000 – 100,000", value: "medium" },
            { label: "100,000 – 1M", value: "large" },
            { label: "1M+", value: "enterprise" },
          ] },
        ],
      },
      {
        id: "market",
        title: "Market Analysis",
        fields: [
          { id: "market-analysis", label: "Market Analysis", type: "textarea", placeholder: "Enter market analysis...", helperText: "Describe competitive landscape, trends, and opportunities" },
          { id: "competitors", label: "Key Competitors", type: "text", placeholder: "e.g. Notion, Airtable, Linear..." },
        ],
      },
    ],
  },
  {
    id: "feature-planning",
    label: "Feature Planning",
    icon: "3",
    sections: [
      {
        id: "core-features",
        title: "Core Features",
        fields: [
          { id: "must-have", label: "Must-Have Features", type: "textarea", placeholder: "List essential features...", required: true },
          { id: "nice-to-have", label: "Nice-to-Have Features", type: "textarea", placeholder: "List optional features..." },
        ],
      },
      {
        id: "priority",
        title: "Prioritization",
        fields: [
          { id: "mvp-scope", label: "MVP Scope", type: "textarea", placeholder: "Define the minimum viable product scope..." },
          { id: "timeline", label: "Estimated Timeline", type: "select", options: [
            { label: "< 1 month", value: "sprint" },
            { label: "1–3 months", value: "quarter" },
            { label: "3–6 months", value: "half-year" },
            { label: "6–12 months", value: "year" },
          ] },
        ],
      },
    ],
  },
  {
    id: "tech-architecture",
    label: "Tech Architecture",
    icon: "4",
    sections: [
      {
        id: "stack",
        title: "Technology Stack",
        fields: [
          { id: "frontend", label: "Frontend Framework", type: "select", options: [
            { label: "React", value: "react" },
            { label: "Vue.js", value: "vue" },
            { label: "Angular", value: "angular" },
            { label: "Next.js", value: "nextjs" },
          ] },
          { id: "backend", label: "Backend", type: "select", options: [
            { label: "Node.js", value: "node" },
            { label: "Python (FastAPI)", value: "fastapi" },
            { label: "Go", value: "go" },
            { label: "Ruby on Rails", value: "rails" },
          ] },
          { id: "database", label: "Database", type: "select", options: [
            { label: "PostgreSQL", value: "postgres" },
            { label: "MongoDB", value: "mongo" },
            { label: "Supabase", value: "supabase" },
            { label: "Firebase", value: "firebase" },
          ] },
        ],
      },
      {
        id: "infra",
        title: "Infrastructure",
        fields: [
          { id: "hosting", label: "Hosting Platform", type: "select", options: [
            { label: "AWS", value: "aws" },
            { label: "GCP", value: "gcp" },
            { label: "Azure", value: "azure" },
            { label: "Vercel / Netlify", value: "vercel" },
          ] },
          { id: "scalability", label: "Scalability Notes", type: "textarea", placeholder: "Any specific scalability requirements..." },
        ],
      },
    ],
  },
  {
    id: "timeline",
    label: "Timeline",
    icon: "5",
    sections: [
      {
        id: "milestones",
        title: "Project Milestones",
        fields: [
          { id: "kickoff", label: "Kickoff Date", type: "text", placeholder: "e.g. Q1 2025" },
          { id: "alpha", label: "Alpha Release", type: "text", placeholder: "e.g. Q2 2025" },
          { id: "launch", label: "Public Launch", type: "text", placeholder: "e.g. Q3 2025", required: true },
        ],
      },
      {
        id: "phases",
        title: "Delivery Phases",
        fields: [
          { id: "phase-notes", label: "Phase Notes", type: "textarea", placeholder: "Describe delivery phases and key checkpoints..." },
        ],
      },
    ],
  },
  {
    id: "budget",
    label: "Budget & Resources",
    icon: "6",
    sections: [
      {
        id: "budget-info",
        title: "Budget",
        fields: [
          { id: "total-budget", label: "Total Budget", type: "select", options: [
            { label: "< $10,000", value: "micro" },
            { label: "$10,000 – $50,000", value: "small" },
            { label: "$50,000 – $250,000", value: "medium" },
            { label: "$250,000+", value: "large" },
          ] },
          { id: "budget-notes", label: "Budget Notes", type: "textarea", placeholder: "Any constraints or allocation details..." },
        ],
      },
      {
        id: "team",
        title: "Team",
        fields: [
          { id: "team-size", label: "Team Size", type: "select", options: [
            { label: "Solo", value: "solo" },
            { label: "2–5 people", value: "small" },
            { label: "5–15 people", value: "medium" },
            { label: "15+ people", value: "large" },
          ] },
          { id: "roles", label: "Key Roles", type: "text", placeholder: "e.g. Frontend Dev, Product Manager, Designer..." },
        ],
      },
    ],
  },
];
