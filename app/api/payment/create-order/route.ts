/**
 * POST /api/payment/create-order
 * Creates a Razorpay order server-side.
 * Returns only the order_id and amount — never any secret.
 */
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getRazorpayKeySecret } from "@/lib/server-config";

export async function POST() {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: getRazorpayKeySecret(),
    });

    const order = await razorpay.orders.create({
      amount: 4900, // ₹49 in paise
      currency: "INR",
      receipt: `hacked_${Date.now()}`,
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err) {
    console.error("create-order error:", err);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
