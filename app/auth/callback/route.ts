/**
 * GET /auth/callback
 * Handles Supabase magic link redirect.
 * 1. Exchanges code for session
 * 2. Verifies payment + access server-side
 * 3. If paid → redirects directly to Notion workspace
 * 4. If not paid → redirects to locked dashboard
 */
import { NextRequest, NextResponse } from "next/server";
import { createAnonClient, createAdminClient } from "@/lib/supabase/server";
import { getNotionTemplateUrl } from "@/lib/server-config";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code    = searchParams.get("code");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  if (!code) {
    return NextResponse.redirect(`${siteUrl}/?error=no_code`);
  }

  try {
    // ── 1. Exchange code for session ────────────────────────
    const anonClient = createAnonClient();
    const { data, error: authError } = await anonClient.auth.exchangeCodeForSession(code);

    if (authError || !data.session || !data.user?.email) {
      console.error("Auth callback error:", authError?.message);
      return NextResponse.redirect(`${siteUrl}/?error=auth_failed`);
    }

    const email = data.user.email.toLowerCase().trim();

    // ── 2. Check customer exists ────────────────────────────
    const adminClient = createAdminClient();
    const { data: customer } = await adminClient
      .from("customers")
      .select("id")
      .eq("email", email)
      .single();

    if (!customer) {
      // Authenticated but not a customer — send to locked page
      return NextResponse.redirect(`${siteUrl}/dashboard?status=not_paid`);
    }

    // ── 3. Check paid order ─────────────────────────────────
    const { data: order } = await adminClient
      .from("orders")
      .select("id")
      .eq("customer_id", customer.id)
      .eq("status", "paid")
      .limit(1)
      .single();

    if (!order) {
      return NextResponse.redirect(`${siteUrl}/dashboard?status=not_paid`);
    }

    // ── 4. Check product access unlocked ───────────────────
    const { data: access } = await adminClient
      .from("product_access")
      .select("access_status")
      .eq("customer_id", customer.id)
      .eq("product_name", "HACKED")
      .single();

    if (!access || access.access_status !== "unlocked") {
      return NextResponse.redirect(`${siteUrl}/dashboard?status=not_paid`);
    }

    // ── 5. All checks passed → open Notion directly ─────────
    const notionUrl = getNotionTemplateUrl();
    return NextResponse.redirect(notionUrl);

  } catch (err) {
    console.error("callback error:", err);
    return NextResponse.redirect(`${siteUrl}/?error=server_error`);
  }
}
