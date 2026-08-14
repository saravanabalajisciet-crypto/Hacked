/**
 * POST /api/auth/send-otp
 * Sends OTP to customer email via Supabase Auth.
 */
import { NextRequest, NextResponse } from "next/server";
import { createAnonClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const supabase = createAnonClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: email.toLowerCase().trim(),
      options: {
        shouldCreateUser: true,
      },
    });

    if (error) {
      console.error("OTP send error:", error);
      return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "OTP sent to your email." });
  } catch (err) {
    console.error("send-otp error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
