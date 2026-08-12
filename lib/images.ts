// ─────────────────────────────────────────────
//  HACKED V1 — Central Image Configuration
//  All image paths are managed here.
// ─────────────────────────────────────────────

export const images = {
  // Hero section — replace with your Notion template screenshot
  hero: "/images/hero-template-preview.png",

  // Product preview section
  productPreview: "/images/product/hacked-notion-preview.png",

  // Payment — no QR image used; GPay number shown directly
  paymentQr: "",

  // Launch video poster (shown when no video is available)
  launchVideoPoster: "/images/launch-poster.png",

  // Launch video
  launchVideo: "/videos/hacked-launch.mp4",

  // Journey gallery — your real hackathon photos
  journey: [
    {
      src: "/images/journey/hackathon-01.jpg",
      alt: "Saravana Balaji working with teammate at a hackathon",
      caption: "Deep in the build.",
    },
    {
      src: "/images/journey/hackathon-02.jpg",
      alt: "Saravana Balaji speaking on stage with a microphone",
      caption: "Speak with confidence.",
    },
    {
      src: "/images/journey/hackathon-03.jpg",
      alt: "HACK-AI-THON — Top 8 teams leaderboard, Coimbatore, Tamil Nadu",
      caption: "Top 8 at HACK-AI-THON.",
    },
    {
      src: "/images/journey/hackathon-04.jpg",
      alt: "Saravana Balaji coding late at night during a hackathon sprint",
      caption: "Late nights, real builds.",
    },
    {
      src: "/images/journey/team-01.jpg",
      alt: "Saravana Balaji at BrewingSec CyberDev Summit 26",
      caption: "BrewingSec CyberDev Summit 26.",
    },
    {
      src: "/images/journey/winning-01.jpg",
      alt: "Certificate of Achievement — Gemini Hack Day, VisualForge AI, 2nd Place Winner, Saravana Balaji",
      caption: "2nd Place — Gemini Hack Day.",
    },
    {
      src: "/images/journey/product-01.jpg",
      alt: "GEMINI EXE 2.0 Top 4 announcement — FounderForge AI by Saravana Balaji placed 4th",
      caption: "Top 4 — GEMINI EXE 2.0.",
    },
    {
      src: "/images/journey/launch-01.jpg",
      alt: "Meta x Scaler India's Biggest AI Hackathon — submission cleared Phase 2 deep validation",
      caption: "Meta x Scaler AI Hackathon — Phase 2 cleared.",
    },
  ],

  // Achievement images (optional — leave as empty string if not needed)
  achievements: [] as string[],
};
