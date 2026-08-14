"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";

type Step = "email" | "otp" | "verifying" | "done" | "error";

function CheckoutSuccessInner() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId   = searchParams.get("order_id")   ?? "";
  const paymentId = searchParams.get("payment_id") ?? "";
  const signature = searchParams.get("signature")  ?? "";

  const [step,    setStep]    = useState<Step>("email");
  const [email,   setEmail]   = useState("");
  const [otp,     setOtp]     = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  // Missing params guard
  if (!orderId || !paymentId || !signature) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center flex flex-col gap-4">
          <span className="text-4xl">⚠️</span>
          <h1 className="text-xl font-bold text-white">Invalid page access</h1>
          <p className="text-zinc-500 text-sm">
            This page should only be reached after completing payment.
          </p>
          <a href="/" className="text-zinc-400 hover:text-white text-sm underline underline-offset-4">
            ← Back to HACKED
          </a>
        </div>
      </div>
    );
  }

  // Step 1 — verify payment + collect email
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) { setError("Enter a valid email."); return; }
    setError(null);
    setLoading(true);

    try {
      // Verify payment server-side
      const verifyRes = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_order_id:   orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature:  signature,
          email,
        }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyRes.ok) throw new Error(verifyData.error || "Payment verification failed.");

      // Send OTP
      const otpRes = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const otpData = await otpRes.json();
      if (!otpRes.ok) throw new Error(otpData.error || "Failed to send OTP.");

      setStep("otp");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2 — verify OTP
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) { setError("Enter the 6-digit OTP."); return; }
    setError(null);
    setLoading(true);
    setStep("verifying");

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "OTP verification failed.");

      // Store access token in sessionStorage (not localStorage)
      sessionStorage.setItem("hacked_token", data.accessToken);
      setStep("done");

      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "OTP failed.");
      setStep("otp");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full flex flex-col gap-8">

        {/* Progress bar */}
        <div className="flex items-center gap-2">
          {["Payment", "Email", "OTP", "Access"].map((label, i) => {
            const stepIndex = { email: 1, otp: 2, verifying: 2, done: 3, error: 0 }[step];
            const active = i <= stepIndex;
            return (
              <div key={label} className="flex-1 flex flex-col items-center gap-1">
                <div className={`h-1 w-full rounded-full transition-colors duration-300 ${active ? "bg-white" : "bg-zinc-800"}`} />
                <span className={`text-xs ${active ? "text-zinc-400" : "text-zinc-700"}`}>{label}</span>
              </div>
            );
          })}
        </div>

        {/* Step: Email */}
        {(step === "email") && (
          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="text-2xl">✅</div>
              <h1 className="text-2xl font-black text-white">Payment received.</h1>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Enter your email to verify your account and access HACKED.
                We will send a one-time code.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-zinc-300">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
              />
            </div>

            {error && <p className="text-red-400 text-sm bg-red-950/40 border border-red-800 rounded-xl px-4 py-3">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {loading ? "Verifying payment…" : "Send OTP →"}
            </button>
          </form>
        )}

        {/* Step: OTP */}
        {(step === "otp") && (
          <form onSubmit={handleOtpSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="text-2xl">📧</div>
              <h1 className="text-2xl font-black text-white">Check your email.</h1>
              <p className="text-zinc-500 text-sm leading-relaxed">
                We sent a 6-digit code to <span className="text-zinc-300 font-medium">{email}</span>.
                Enter it below to unlock HACKED.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="otp" className="text-sm font-medium text-zinc-300">
                One-time code
              </label>
              <input
                id="otp"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                autoFocus
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-600 text-sm tracking-widest text-center font-mono text-lg focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
              />
            </div>

            {error && <p className="text-red-400 text-sm bg-red-950/40 border border-red-800 rounded-xl px-4 py-3">{error}</p>}

            <button
              type="submit"
              disabled={loading || otp.length < 6}
              className="w-full py-3.5 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {loading ? "Verifying…" : "Unlock HACKED →"}
            </button>

            <button
              type="button"
              onClick={() => { setStep("email"); setOtp(""); setError(null); }}
              className="text-sm text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              ← Use a different email
            </button>
          </form>
        )}

        {/* Step: Verifying */}
        {step === "verifying" && (
          <div className="flex flex-col items-center gap-4 py-8">
            <div className="w-10 h-10 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
            <p className="text-zinc-400 text-sm">Verifying your access…</p>
          </div>
        )}

        {/* Step: Done */}
        {step === "done" && (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="text-5xl">🎉</div>
            <h1 className="text-2xl font-black text-white">Access unlocked!</h1>
            <p className="text-zinc-500 text-sm">Redirecting to your dashboard…</p>
          </div>
        )}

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
