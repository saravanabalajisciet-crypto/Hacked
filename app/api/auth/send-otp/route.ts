/**
 * POST /api/auth/send-otp
 * Sends a magic link to customer email.
 * Customer clicks link → /auth/callback → /dashboard
 */
import { NextRequest, NextResponse } from "next/server";
import { createAnonClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const supabase  = createAnonClient();
    const siteUrl   = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const redirectTo = `${siteUrl}/auth/callback`;

    const { error } = await supabase.auth.signInWithOtp({
      email: email.toLowerCase().trim(),
      options: {
        shouldCreateUser: true,
        emailRedirectTo:  redirectTo,
      },
    });

    if (error) {
      console.error("Magic link error:", error.message);
      if (error.status === 429) {
        return NextResponse.json(
          { error: "Too many attempts. Please wait a few minutes." },
          { status: 429 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("send-otp error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
