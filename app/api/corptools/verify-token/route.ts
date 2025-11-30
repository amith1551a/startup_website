/**
 * Verify JWT Token Structure
 * GET /api/corptools/verify-token
 * 
 * Generates a token and provides it in a format that can be tested on jwt.io
 */

import { NextRequest, NextResponse } from "next/server";
import jwt from 'jsonwebtoken';

export async function GET(request: NextRequest) {
  try {
    let accessKey = process.env.CORPTOOLS_ACCESS_KEY;
    let secretKey = process.env.CORPTOOLS_SECRET_KEY;

    if (!accessKey || !secretKey) {
      return NextResponse.json({
        error: "Missing credentials",
      }, { status: 500 });
    }

    // Trim whitespace and remove quotes
    accessKey = accessKey.trim().replace(/^["']|["']$/g, '');
    secretKey = secretKey.trim().replace(/^["']|["']$/g, '');

    const now = Math.floor(Date.now() / 1000);
    const payload = {
      access_key: accessKey,
      iat: now,
      exp: now + 3600,
    };

    const token = jwt.sign(payload, secretKey, {
      algorithm: 'HS256',
    });

    // Verify the token can be verified with the same secret
    let verificationResult = 'unknown';
    try {
      jwt.verify(token, secretKey);
      verificationResult = 'success';
    } catch (verifyError) {
      verificationResult = `failed: ${verifyError instanceof Error ? verifyError.message : 'unknown error'}`;
    }

    // Decode to show structure
    const decoded = jwt.decode(token, { complete: true });

    return NextResponse.json({
      success: true,
      message: "Token generated successfully. Test it at https://jwt.io/",
      token: token,
      token_info: {
        header: decoded?.header,
        payload: decoded?.payload,
        signature_preview: token.split('.')[2]?.substring(0, 20) + "...",
      },
      instructions: [
        "1. Copy the 'token' value above",
        "2. Go to https://jwt.io/",
        "3. Paste the token in the 'Encoded' section",
        "4. Verify the payload matches:",
        "   - access_key: (your access key)",
        "   - iat: (issued at timestamp)",
        "   - exp: (expiration timestamp)",
        "5. In the 'Verify Signature' section, paste your SECRET_KEY",
        "6. The signature should verify as valid",
      ],
      credentials_info: {
        access_key_length: accessKey.length,
        access_key_preview: accessKey.substring(0, 20) + "...",
        access_key_has_quotes: accessKey.includes('"') || accessKey.includes("'"),
        secret_key_length: secretKey.length,
        secret_key_preview: secretKey.substring(0, 20) + "...",
        secret_key_has_quotes: secretKey.includes('"') || secretKey.includes("'"),
        secret_key_has_spaces: secretKey.includes(' ') || secretKey.includes('\t'),
      },
      verification: {
        local_verification: verificationResult,
        note: verificationResult === 'success' 
          ? "Token verifies locally. If jwt.io shows failure, check that you're using the exact SECRET_KEY (no quotes, no spaces)"
          : "Token verification failed locally. Check your SECRET_KEY.",
      },
      jwt_io_link: `https://jwt.io/#debugger-io?token=${encodeURIComponent(token)}`,
      troubleshooting: [
        "1. Copy the 'token' value above",
        "2. Go to https://jwt.io/",
        "3. Paste the token in the 'Encoded' section",
        "4. In 'Verify Signature', paste your SECRET_KEY exactly as it appears in .env.local",
        "5. Make sure there are NO quotes around the secret key in jwt.io",
        "6. Make sure there are NO extra spaces before/after the secret key",
        "7. If it still fails, check your .env.local file for:",
        "   - Extra spaces: CORPTOOLS_SECRET_KEY = value (WRONG)",
        "   - Quotes: CORPTOOLS_SECRET_KEY=\"value\" (WRONG)",
        "   - Should be: CORPTOOLS_SECRET_KEY=value (CORRECT)",
      ],
    });
  } catch (error: any) {
    return NextResponse.json({
      error: error.message,
    }, { status: 500 });
  }
}

