// ─────────────────────────────────────────────
//  HACKED V1 — Central Configuration
//  Edit these values to update the whole site.
// ─────────────────────────────────────────────

// Product
export const PRODUCT_NAME = "HACKED";
export const PRODUCT_TAGLINE = "Built from 21 Hackathons.";
export const PRODUCT_DESCRIPTION =
  "Your complete Hackathon Operating System — from idea to submission.";

// Notion template link is SERVER-ONLY.
// It lives in process.env.NOTION_TEMPLATE_URL via .env.local
// It must NEVER be imported into client components.
// See lib/server-config.ts for server-side access.

// Pricing
export const PRODUCT_PRICE = "₹49";

// Payment — GPay number (displayed directly, no QR image)
export const GPAY_NUMBER = "7708479916";
export const GPAY_NAME = "Saravana Balaji";

// Keep for backward compat — not used for QR display anymore
export const PAYMENT_QR_IMAGE = "";

// Notion Marketplace status — update when approved
export const MARKETPLACE_STATUS = "Notion Marketplace Review — In Progress";
export const MARKETPLACE_URL = "REPLACE_WITH_MARKETPLACE_LINK";

// Social links
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/ti.groups?igsh=bXJ3YWp4bGppc3k3",
  linkedin: "https://www.linkedin.com/in/saravana-balaji-s-129a82350",
};

// SEO
export const SEO_TITLE = "HACKED — Hackathon Operating System";
export const SEO_DESCRIPTION =
  "Plan, build, submit and learn from every hackathon with HACKED.";
export const SEO_OG_IMAGE = "/images/og-image.png";
export const SITE_URL = "https://hacked-iota.vercel.app";

// Google Search Console verification
// Replace with your actual content value from:
// search.google.com/search-console → Add Property → HTML tag
export const GOOGLE_SITE_VERIFICATION = "REPLACE_WITH_GOOGLE_VERIFICATION_CODE";
