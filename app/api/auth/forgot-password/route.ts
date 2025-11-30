import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Check if user exists
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("id, email, name")
      .eq("email", email)
      .single();

    if (userError || !user) {
      // Don't reveal if user exists or not for security
      return NextResponse.json(
        { message: "If an account exists with this email, a password reset link has been sent." },
        { status: 200 }
      );
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date();
    resetTokenExpiry.setHours(resetTokenExpiry.getHours() + 1); // Token expires in 1 hour

    // Store reset token in database (you may need to add a password_reset_tokens table)
    // For now, we'll use a simple approach with a users table field
    // TODO: Add password_reset_token and password_reset_expiry fields to users table

    // Generate reset URL
    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`;

    // TODO: Send email with reset link
    // await sendPasswordResetEmail(user.email, user.name, resetUrl);

    // For now, log the reset URL (remove in production)
    console.log("Password reset URL:", resetUrl);

    return NextResponse.json(
      { 
        message: "If an account exists with this email, a password reset link has been sent.",
        // Remove this in production - only for development
        resetUrl: process.env.NODE_ENV === "development" ? resetUrl : undefined
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in forgot password:", error);
    return NextResponse.json(
      { error: "An error occurred. Please try again." },
      { status: 500 }
    );
  }
}

