/**
 * POST /api/payment/create-order
 * Creates a Razorpay order server-side.
 * Returns only order_id and amount — never any secret.
 */
import { NextResponse } from "next/server";
import { getRazorpayKeySecret } from "@/lib/server-config";
import https from "https";

// Dev-only: Node 24 on Windows has SSL cert issues with some networks.
// This agent is ONLY used in development. On Vercel (production) this is unused.
const devAgent =
  process.env.NODE_ENV !== "production"
    ? new https.Agent({ rejectUnauthorized: false })
    : undefined;

export async function POST() {
  try {
    const keyId     = process.env.RAZORPAY_KEY_ID!;
    const keySecret = getRazorpayKeySecret();
    const credentials = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    const body = JSON.stringify({
      amount:   4900,
      currency: "INR",
      receipt:  `hacked_${Date.now()}`,
    });

    const order = await new Promise<Record<string, unknown>>((resolve, reject) => {
      const options: https.RequestOptions = {
        hostname: "api.razorpay.com",
        path:     "/v1/orders",
        method:   "POST",
        headers:  {
          "Authorization":  `Basic ${credentials}`,
          "Content-Type":   "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
        ...(devAgent ? { agent: devAgent } : {}),
      };

      const req = https.request(options, (res) => {
        let data = "";
        res.on("data", (chunk) => { data += chunk; });
        res.on("end", () => {
          try {
            const parsed = JSON.parse(data);
            if (res.statusCode && res.statusCode >= 400) {
              reject(new Error(`Razorpay: ${data}`));
            } else {
              resolve(parsed);
            }
          } catch {
            reject(new Error("Failed to parse Razorpay response"));
          }
        });
      });
      req.on("error", reject);
      req.write(body);
      req.end();
    });

    return NextResponse.json({
      orderId:  order.id,
      amount:   order.amount,
      currency: order.currency,
    });
  } catch (err) {
    console.error("create-order error:", err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
