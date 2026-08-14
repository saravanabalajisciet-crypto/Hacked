/**
 * SERVER-ONLY CONFIGURATION
 *
 * This file must NEVER be imported by client components.
 * It reads secrets only available server-side via process.env.
 *
 * The 'server-only' package import will throw a build error
 * if this file is ever accidentally imported in a client component.
 */
import "server-only";

export function getNotionTemplateUrl(): string {
  const url = process.env.NOTION_TEMPLATE_URL;
  if (!url) {
    throw new Error("NOTION_TEMPLATE_URL environment variable is not set.");
  }
  return url;
}

export function getRazorpayKeySecret(): string {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    throw new Error("RAZORPAY_KEY_SECRET environment variable is not set.");
  }
  return secret;
}

export function getRazorpayWebhookSecret(): string {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    throw new Error("RAZORPAY_WEBHOOK_SECRET environment variable is not set.");
  }
  return secret;
}

export function getSupabaseServiceRoleKey(): string {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY environment variable is not set.");
  }
  return key;
}
