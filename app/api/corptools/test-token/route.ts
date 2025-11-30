/**
 * Test JWT Token Generation
 * GET /api/corptools/test-token
 * 
 * Tests JWT token generation and shows token details
 */

import { NextRequest, NextResponse } from "next/server";
import jwt from 'jsonwebtoken';

export async function GET(request: NextRequest) {
  try {
    const accessKey = process.env.CORPTOOLS_ACCESS_KEY;
    const secretKey = process.env.CORPTOOLS_SECRET_KEY;

    if (!accessKey || !secretKey) {
      return NextResponse.json({
        error: "Missing credentials",
      }, { status: 500 });
    }

    const now = Math.floor(Date.now() / 1000);
    const payload = {
      access_key: accessKey,
      iat: now,
      exp: now + 3600,
    };

    const token = jwt.sign(payload, secretKey);

    // Decode token to show what's inside (without verification)
    const decoded = jwt.decode(token, { complete: true });

    return NextResponse.json({
      success: true,
      token_info: {
        token_length: token.length,
        token_preview: token.substring(0, 50) + "...",
        payload: decoded?.payload,
        header: decoded?.header,
      },
      credentials_info: {
        access_key_length: accessKey.length,
        access_key_preview: accessKey.substring(0, 20) + "...",
        secret_key_length: secretKey.length,
        secret_key_preview: secretKey.substring(0, 20) + "...",
      },
      note: "This token should be used in Authorization: Bearer header",
    });
  } catch (error: any) {
    return NextResponse.json({
      error: error.message,
    }, { status: 500 });
  }
}

