import { NextRequest } from "next/server";
import crypto from "crypto";

// Generate CSRF token
export function generateCSRFToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

// Verify CSRF token
export function verifyCSRFToken(request: NextRequest, token: string): boolean {
  const headerToken = request.headers.get("x-csrf-token");
  const cookieToken = request.cookies.get("csrf-token")?.value;

  // Check if token matches header or cookie
  return (
    (headerToken && headerToken === token) ||
    (cookieToken && cookieToken === token)
  );
}

// Validate request origin
export function validateOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const host = request.headers.get("host");

  // In production, check against allowed origins
  const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") || [];
  const baseUrl = process.env.NEXTAUTH_URL || "";

  if (origin) {
    return allowedOrigins.includes(origin) || origin.includes(host || "");
  }

  if (referer) {
    try {
      const refererUrl = new URL(referer);
      return refererUrl.hostname === host || allowedOrigins.some((o) => new URL(o).hostname === refererUrl.hostname);
    } catch {
      return false;
    }
  }

  // For same-origin requests, allow
  return true;
}

