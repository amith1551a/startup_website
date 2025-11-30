import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limiter (for production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

interface RateLimitOptions {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Maximum requests per window
}

export function rateLimit(options: RateLimitOptions) {
  const { windowMs, maxRequests } = options;

  return (request: NextRequest): NextResponse | null => {
    const ip = request.ip || request.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const key = `${ip}-${request.nextUrl.pathname}`;

    // Clean up old entries
    if (rateLimitMap.size > 10000) {
      const cutoff = now - windowMs;
      for (const [k, v] of rateLimitMap.entries()) {
        if (v.resetTime < cutoff) {
          rateLimitMap.delete(k);
        }
      }
    }

    const record = rateLimitMap.get(key);

    if (!record || record.resetTime < now) {
      // Create new record or reset expired one
      rateLimitMap.set(key, {
        count: 1,
        resetTime: now + windowMs,
      });
      return null; // Allow request
    }

    if (record.count >= maxRequests) {
      // Rate limit exceeded
      return NextResponse.json(
        {
          error: "Too many requests",
          message: `Rate limit exceeded. Please try again after ${Math.ceil((record.resetTime - now) / 1000)} seconds.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil((record.resetTime - now) / 1000).toString(),
            "X-RateLimit-Limit": maxRequests.toString(),
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": new Date(record.resetTime).toISOString(),
          },
        }
      );
    }

    // Increment count
    record.count++;
    return null; // Allow request
  };
}

// Predefined rate limiters
export const apiRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100, // 100 requests per 15 minutes
});

export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5, // 5 requests per 15 minutes (stricter for auth)
});

export const strictRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 10, // 10 requests per hour
});

