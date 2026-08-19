/**
 * POST /api/payment/verify-and-deliver
 * 1. Verifies Razorpay payment signature
 * 2. Writes customer + order + product_access to Supabase
 * 3. Returns Notion URL ONLY after successful verification
 *
 * No email/OTP required — payment signature IS the proof.
 */
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getRazorpayKeySecret, getNotionTemplateUrl } from "@/lib/server-config";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    // ── 1. Verify Razorpay signature ────────────────────────
    const keySecret = getRazorpayKeySecret();
    const expected  = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expected !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // ── 2. Record in Supabase (idempotent) ──────────────────
    const supabase = createAdminClient();

    // Use payment_id as a unique customer identifier (no email needed)
    const syntheticEmail = `${razorpay_payment_id}@hacked.pay`;

    const { data: customer, error: custErr } = await supabase
      .from("customers")
      .upsert({ email: syntheticEmail }, { onConflict: "email" })
      .select("id")
      .single();

    if (custErr || !customer) {
      console.error("Customer upsert error:", custErr);
      // Don't block delivery — still give access if signature verified
    }

    if (customer) {
      await supabase.from("orders").upsert(
        {
          customer_id:          customer.id,
          razorpay_order_id,
          razorpay_payment_id,
          amount:               4900,
          currency:             "INR",
          status:               "paid",
        },
        { onConflict: "razorpay_order_id" }
      );

      await supabase.from("product_access").upsert(
        {
          customer_id:   customer.id,
          product_name:  "HACKED",
          access_status: "unlocked",
          unlocked_at:   new Date().toISOString(),
        },
        { onConflict: "customer_id,product_name" }
      );
    }

    // ── 3. Return Notion URL ────────────────────────────────
    const notionUrl = getNotionTemplateUrl();

    return NextResponse.json({ success: true, url: notionUrl });
  } catch (err) {
    console.error("verify-and-deliver error:", err);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
