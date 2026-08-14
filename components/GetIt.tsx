"use client";

import { useState } from "react";
import { PRODUCT_NAME, PRODUCT_PRICE } from "@/lib/config";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function GetIt() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBuy = async () => {
    setLoading(true);
    setError(null);

    try {
      // Load Razorpay script
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error("Failed to load payment gateway. Please try again.");

      // Create order server-side
      const orderRes = await fetch("/api/payment/create-order", { method: "POST" });
      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error || "Could not create order.");

      // Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "HACKED",
        description: "Hackathon Operating System",
        order_id: orderData.orderId,
        prefill: { name: "", email: "", contact: "" },
        theme: { color: "#ffffff" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          // Redirect to checkout success page with payment details
          const params = new URLSearchParams({
            order_id: response.razorpay_order_id,
            payment_id: response.razorpay_payment_id,
            signature: response.razorpay_signature,
          });
          window.location.href = `/checkout/success?${params.toString()}`;
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => {
        setError("Payment failed. Please try again.");
        setLoading(false);
      });
      rzp.open();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <section
      id="get"
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="get-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center mb-16">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            Get It
          </div>
          <h2
            id="get-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            Ready to Hack Smarter?
          </h2>
          <p className="text-zinc-500 text-base max-w-xl leading-relaxed">
            Get {PRODUCT_NAME} and turn your next hackathon into a structured
            build journey.
          </p>
        </div>

        {/* Pricing card */}
        <div className="max-w-md mx-auto flex flex-col gap-6 p-8 rounded-2xl bg-zinc-900 border border-zinc-800">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
              One-time price
            </span>
            <span className="text-5xl font-black text-white">{PRODUCT_PRICE}</span>
            <span className="text-zinc-500 text-sm">Lifetime access</span>
          </div>

          <ul className="flex flex-col gap-3" aria-label="Included in HACKED">
            {[
              "Complete Notion Hackathon OS",
              "Hackathon Planning System",
              "Idea Validation Framework",
              "Team Organization Tools",
              "Project & Submission Tracker",
              "Pitch Preparation Guide",
              "Post-Hackathon Reflection",
              "Instant access after payment",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-zinc-400">
                <svg
                  className="w-4 h-4 text-green-400 mt-0.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          {error && (
            <p className="text-sm text-red-400 bg-red-950/40 border border-red-800 rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          <button
            onClick={handleBuy}
            disabled={loading}
            className="w-full py-4 bg-white text-zinc-950 text-sm font-black rounded-xl hover:bg-zinc-100 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {loading ? "Opening payment…" : `Get HACKED — ${PRODUCT_PRICE}`}
          </button>

          <p className="text-xs text-zinc-600 text-center">
            Secure payment via Razorpay · UPI · Cards · NetBanking
          </p>
        </div>
      </div>
    </section>
  );
}
