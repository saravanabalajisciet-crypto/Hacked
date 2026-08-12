// ─────────────────────────────────────────────
//  HACKED V1 — Site Data
//  Achievements, features, stats — edit here.
// ─────────────────────────────────────────────

export interface Achievement {
  id: string;
  title: string;
  event: string;
  result: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    id: "visualforge-ai",
    title: "Top 2",
    event: "VisualForge AI — Gemini Hack Day",
    result: "RANK #2",
    description:
      "Ranked #2 at Gemini Hack Day (MLH Official 2026 Season) with project VisualForge AI. Scored 15.50 — won MLH Winner Swag + Google Gemini Swag + Kreo Mechanical Keyboard.",
  },
  {
    id: "founderforge-ai",
    title: "Top 4",
    event: "FounderForge AI — GEMINI EXE 2.0",
    result: "TOP 4",
    description:
      "Placed 4th at GEMINI EXE 2.0 with project FounderForge AI. Scored 65.3 out of 100 in a competitive field of AI builders.",
  },
  {
    id: "hack-ai-thon",
    title: "Top 8",
    event: "HACK-AI-THON",
    result: "TOP 8",
    description:
      "Finished in the Top 8 teams at HACK-AI-THON, hosted by the Department of Artificial Intelligence and Data Science.",
  },
];

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    id: "planning",
    icon: "📋",
    title: "Hackathon Planning",
    description:
      "Map out every phase of your hackathon — from kick-off to submission — with structured timelines.",
  },
  {
    id: "idea-validation",
    icon: "💡",
    title: "Idea Validation",
    description:
      "Run your idea through a proven framework before you spend a single hour building the wrong thing.",
  },
  {
    id: "team-org",
    icon: "👥",
    title: "Team Organization",
    description:
      "Assign roles, track who owns what, and keep everyone aligned — even under 24-hour pressure.",
  },
  {
    id: "project-planning",
    icon: "🗺️",
    title: "Project Planning",
    description:
      "Break your build into tasks, prioritize ruthlessly, and ship what matters before the deadline.",
  },
  {
    id: "submission",
    icon: "🚀",
    title: "Submission Tracking",
    description:
      "Never miss a submission requirement. Track every deliverable — demo, deck, repo, and form.",
  },
  {
    id: "pitch",
    icon: "🎤",
    title: "Pitch Preparation",
    description:
      "Structure your pitch, prep your demo flow, and walk into judging ready to impress.",
  },
  {
    id: "progress",
    icon: "📈",
    title: "Progress Tracking",
    description:
      "See where you are in real time. Catch blockers early and keep momentum through the night.",
  },
  {
    id: "reflection",
    icon: "🪞",
    title: "Post-Hackathon Reflection",
    description:
      "Document what worked, what didn't, and what to do differently — so every hackathon makes you better.",
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "21+", label: "Hackathons" },
  { value: "Real", label: "Projects Built" },
  { value: "Real", label: "Submissions Made" },
  { value: "Real", label: "Lessons Learned" },
];
