"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, Suspense } from "react";

function CheckoutSuccessInner() {
  const searchParams = useSearchParams();
  const router       = useRouter();

  const orderId   = searchParams.get("order_id")   ?? "";
  const paymentId = searchParams.get("payment_id") ?? "";
  const signature = searchParams.get("signature")  ?? "";

  const [status,  setStatus]  = useState<"verifying" | "success" | "error">("verifying");
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    if (!orderId || !paymentId || !signature) {
      setStatus("error");
      setError("Invalid payment session.");
      return;
    }

    // Verify payment server-side, then get Notion URL directly
    fetch("/api/payment/verify-and-deliver", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({
        razorpay_order_id:   orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature:  signature,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.url) {
          setStatus("success");
          // Small delay so user sees the success message, then redirect
          setTimeout(() => {
            window.location.href = data.url;
          }, 1500);
        } else {
          setStatus("error");
          setError(data.error || "Verification failed.");
        }
      })
      .catch(() => {
        setStatus("error");
        setError("Something went wrong. Please contact support.");
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Error ─────────────────────────────────────────────────
  if (status === "error") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center flex flex-col gap-6">
          <span className="text-4xl">⚠️</span>
          <h1 className="text-xl font-black text-white">Something went wrong</h1>
          <p className="text-zinc-500 text-sm">{error}</p>
          <p className="text-zinc-600 text-xs">
            If you were charged, contact us on Instagram or LinkedIn with your payment screenshot.
          </p>
          <a href="/" className="text-zinc-400 hover:text-white text-sm underline underline-offset-4">
            ← Back to HACKED
          </a>
        </div>
      </div>
    );
  }

  // ── Verifying ────────────────────────────────────────────
  if (status === "verifying") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center flex flex-col items-center gap-6">
          <div className="w-10 h-10 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-black text-white">Verifying payment…</h1>
            <p className="text-zinc-500 text-sm">Please wait a moment.</p>
          </div>
        </div>
      </div>
    );
  }

  // ── Success — redirecting ────────────────────────────────
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center flex flex-col items-center gap-6">
        <div className="text-5xl">🎉</div>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-black text-white">Payment verified!</h1>
          <p className="text-zinc-500 text-sm">Opening your HACKED workspace…</p>
        </div>
        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CheckoutSuccessInner />
    </Suspense>
  );
}
