/**
 * POST /api/payment/verify
 * Verifies Razorpay payment signature server-side.
 * Creates/updates customer, order, product_access records.
 * Never returns the Notion URL — only confirmation.
 */
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getRazorpayKeySecret } from "@/lib/server-config";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, email } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // ── 1. Verify signature ─────────────────────────────────
    const keySecret = getRazorpayKeySecret();
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // ── 2. Update database ──────────────────────────────────
    const supabase = createAdminClient();

    // Upsert customer
    const { data: customer, error: customerError } = await supabase
      .from("customers")
      .upsert({ email: email.toLowerCase().trim() }, { onConflict: "email" })
      .select("id")
      .single();

    if (customerError || !customer) {
      console.error("Customer upsert error:", customerError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    // Upsert order
    const { error: orderError } = await supabase
      .from("orders")
      .upsert(
        {
          customer_id: customer.id,
          razorpay_order_id,
          razorpay_payment_id,
          amount: 4900,
          currency: "INR",
          status: "paid",
        },
        { onConflict: "razorpay_order_id" }
      );

    if (orderError) {
      console.error("Order upsert error:", orderError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    // Upsert product_access — unlock
    const { error: accessError } = await supabase
      .from("product_access")
      .upsert(
        {
          customer_id: customer.id,
          product_name: "HACKED",
          access_status: "unlocked",
          unlocked_at: new Date().toISOString(),
        },
        { onConflict: "customer_id,product_name" }
      );

    if (accessError) {
      console.error("Access upsert error:", accessError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified. Proceed to OTP verification.",
    });
  } catch (err) {
    console.error("verify error:", err);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
