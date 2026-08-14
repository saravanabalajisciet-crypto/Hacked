/**
 * POST /api/webhooks/razorpay
 * Razorpay webhook endpoint.
 * Verifies signature, processes payment events idempotently.
 */
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getRazorpayWebhookSecret } from "@/lib/server-config";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }

    // ── Verify webhook signature ────────────────────────────
    const webhookSecret = getRazorpayWebhookSecret();
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    if (expectedSignature !== signature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    const supabase = createAdminClient();

    // ── Handle payment.captured ─────────────────────────────
    if (event.event === "payment.captured") {
      const payment = event.payload?.payment?.entity;
      if (!payment) {
        return NextResponse.json({ received: true });
      }

      const razorpayOrderId = payment.order_id;
      const razorpayPaymentId = payment.id;

      // Idempotency — check if already processed
      const { data: existingOrder } = await supabase
        .from("orders")
        .select("id, status, customer_id")
        .eq("razorpay_order_id", razorpayOrderId)
        .single();

      if (existingOrder?.status === "paid") {
        // Already processed — skip duplicate
        return NextResponse.json({ received: true });
      }

      if (existingOrder) {
        // Update existing order to paid
        await supabase
          .from("orders")
          .update({
            razorpay_payment_id: razorpayPaymentId,
            status: "paid",
          })
          .eq("razorpay_order_id", razorpayOrderId);

        // Unlock product access
        await supabase
          .from("product_access")
          .upsert(
            {
              customer_id: existingOrder.customer_id,
              product_name: "HACKED",
              access_status: "unlocked",
              unlocked_at: new Date().toISOString(),
            },
            { onConflict: "customer_id,product_name" }
          );
      }
    }

    // ── Handle payment.failed ───────────────────────────────
    if (event.event === "payment.failed") {
      const payment = event.payload?.payment?.entity;
      if (payment?.order_id) {
        await supabase
          .from("orders")
          .update({ status: "failed" })
          .eq("razorpay_order_id", payment.order_id)
          .eq("status", "pending"); // only update if still pending
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("webhook error:", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
