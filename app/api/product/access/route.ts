/**
 * GET /api/product/access
 * Protected endpoint — returns Notion URL ONLY after:
 * 1. Valid JWT in Authorization header
 * 2. Customer exists in DB
 * 3. Customer has a paid order
 * 4. Product access is unlocked
 *
 * The NOTION_TEMPLATE_URL never touches the client until all checks pass.
 */
import { NextRequest, NextResponse } from "next/server";
import { createAnonClient, createAdminClient } from "@/lib/supabase/server";
import { getNotionTemplateUrl } from "@/lib/server-config";

export async function GET(req: NextRequest) {
  try {
    // ── 1. Extract Bearer token ─────────────────────────────
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }
    const token = authHeader.replace("Bearer ", "");

    // ── 2. Verify token with Supabase ───────────────────────
    const anonClient = createAnonClient();
    const { data: { user }, error: authError } = await anonClient.auth.getUser(token);

    if (authError || !user || !user.email) {
      return NextResponse.json(
        { error: "Invalid or expired session" },
        { status: 401 }
      );
    }

    const email = user.email.toLowerCase().trim();

    // ── 3. Check customer exists ────────────────────────────
    const adminClient = createAdminClient();
    const { data: customer, error: customerError } = await adminClient
      .from("customers")
      .select("id")
      .eq("email", email)
      .single();

    if (customerError || !customer) {
      return NextResponse.json(
        { error: "No account found. Complete purchase first." },
        { status: 403 }
      );
    }

    // ── 4. Check paid order ─────────────────────────────────
    const { data: order, error: orderError } = await adminClient
      .from("orders")
      .select("id, status")
      .eq("customer_id", customer.id)
      .eq("status", "paid")
      .limit(1)
      .single();

    if (orderError || !order) {
      return NextResponse.json(
        { error: "No completed payment found." },
        { status: 403 }
      );
    }

    // ── 5. Check product access ─────────────────────────────
    const { data: access, error: accessError } = await adminClient
      .from("product_access")
      .select("access_status")
      .eq("customer_id", customer.id)
      .eq("product_name", "HACKED")
      .single();

    if (accessError || !access || access.access_status !== "unlocked") {
      return NextResponse.json(
        { error: "Product access not unlocked." },
        { status: 403 }
      );
    }

    // ── 6. All checks passed — return Notion URL ────────────
    const notionUrl = getNotionTemplateUrl();

    return NextResponse.json({
      success: true,
      product: "HACKED",
      access: "unlocked",
      url: notionUrl,
    });
  } catch (err) {
    console.error("product/access error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
