"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PRODUCT_NAME } from "@/lib/config";

type AccessState = "loading" | "unlocked" | "locked" | "unauthenticated" | "error";

export default function DashboardPage() {
  const router = useRouter();
  const [state,        setState]        = useState<AccessState>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [opening,      setOpening]      = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem("hacked_token");
    if (!token) {
      setState("unauthenticated");
      return;
    }

    fetch("/api/product/access", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401) { setState("unauthenticated"); return null; }
        if (res.status === 403) { setState("locked"); return null; }
        if (!res.ok)            { setState("error"); return null; }
        return res.json();
      })
      .then((data) => {
        if (data?.success) setState("unlocked");
      })
      .catch(() => setState("error"));
  }, []);

  const handleOpen = async () => {
    setOpening(true);
    setErrorMessage(null);

    const token = sessionStorage.getItem("hacked_token");
    if (!token) { setState("unauthenticated"); return; }

    try {
      const res  = await fetch("/api/product/access", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (!res.ok || !data.url) {
        setErrorMessage(data.error || "Access check failed. Please try again.");
        setOpening(false);
        return;
      }

      // Open Notion in new tab — URL only arrives here after server authorization
      window.open(data.url, "_blank", "noopener,noreferrer");
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setOpening(false);
    }
  };

  // ── Loading ──────────────────────────────────────────────────
  if (state === "loading") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" aria-label="Loading" />
      </div>
    );
  }

  // ── Unauthenticated ──────────────────────────────────────────
  if (state === "unauthenticated") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center flex flex-col gap-6">
          <span className="text-4xl">🔒</span>
          <h1 className="text-2xl font-black text-white">Sign in required</h1>
          <p className="text-zinc-500 text-sm">
            Complete your purchase to access your HACKED workspace.
          </p>
          <a
            href="/#get"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-colors"
          >
            Get HACKED — ₹49
          </a>
          <a href="/" className="text-zinc-600 hover:text-zinc-400 text-sm transition-colors">
            ← Back to home
          </a>
        </div>
      </div>
    );
  }

  // ── Locked (authenticated but not paid) ─────────────────────
  if (state === "locked") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full flex flex-col gap-6 p-8 rounded-2xl bg-zinc-900 border border-zinc-800 text-center">
          <span className="text-4xl">🔐</span>
          <h1 className="text-xl font-black text-white">Your HACKED workspace is locked.</h1>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Complete your purchase to unlock instant access to the HACKED
            Hackathon Operating System.
          </p>
          <a
            href="/#get"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-colors"
          >
            Complete Purchase — ₹49
          </a>
        </div>
      </div>
    );
  }

  // ── Error ────────────────────────────────────────────────────
  if (state === "error") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center flex flex-col gap-4">
          <span className="text-4xl">⚠️</span>
          <h1 className="text-xl font-black text-white">Something went wrong.</h1>
          <p className="text-zinc-500 text-sm">Please try refreshing the page.</p>
          <button
            onClick={() => router.refresh()}
            className="text-zinc-400 hover:text-white text-sm underline underline-offset-4"
          >
            Refresh
          </button>
        </div>
      </div>
    );
  }

  // ── Unlocked ─────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full flex flex-col gap-6 p-8 rounded-2xl bg-zinc-900 border border-zinc-800">

        {/* Header */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            Dashboard
          </span>
          <h1 className="text-2xl font-black text-white">🏆 {PRODUCT_NAME}</h1>
          <p className="text-zinc-500 text-sm">Hackathon Operating System</p>
        </div>

        {/* Status badges */}
        <div className="flex flex-col gap-2">
          {[
            { label: "Payment Verified", icon: "✓" },
            { label: "Account Verified", icon: "✓" },
            { label: "Product Unlocked", icon: "✓" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-green-950/40 border border-green-800/50">
              <span className="text-green-400 font-bold text-sm">{badge.icon}</span>
              <span className="text-green-300 text-sm font-medium">{badge.label}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-800" />

        <div className="flex flex-col gap-2">
          <p className="text-white font-semibold text-sm">
            Your HACKED workspace is ready.
          </p>
          <p className="text-zinc-500 text-xs leading-relaxed">
            Click below to open your Hackathon Operating System in Notion.
            Duplicate it to your workspace to get started.
          </p>
        </div>

        {errorMessage && (
          <p className="text-red-400 text-sm bg-red-950/40 border border-red-800 rounded-xl px-4 py-3">
            {errorMessage}
          </p>
        )}

        <button
          onClick={handleOpen}
          disabled={opening}
          className="w-full py-4 bg-white text-zinc-950 text-sm font-black rounded-xl hover:bg-zinc-100 transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {opening ? "Opening…" : "OPEN HACKED WORKSPACE →"}
        </button>

        <p className="text-xs text-zinc-700 text-center leading-relaxed">
          Access is verified server-side every time you open the workspace.
        </p>

        <a
          href="/"
          className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors text-center"
        >
          ← Back to home
        </a>
      </div>
    </div>
  );
}
