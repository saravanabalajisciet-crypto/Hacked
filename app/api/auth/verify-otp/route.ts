/**
 * POST /api/auth/verify-otp
 * Verifies OTP and returns a session token.
 */
import { NextRequest, NextResponse } from "next/server";
import { createAnonClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { email, token } = await req.json();

    if (!email || !token) {
      return NextResponse.json({ error: "Email and OTP required" }, { status: 400 });
    }

    const supabase = createAnonClient();
    const { data, error } = await supabase.auth.verifyOtp({
      email: email.toLowerCase().trim(),
      token,
      type: "email",
    });

    if (error || !data.session) {
      return NextResponse.json({ error: "Invalid or expired OTP" }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      accessToken: data.session.access_token,
    });
  } catch (err) {
    console.error("verify-otp error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
