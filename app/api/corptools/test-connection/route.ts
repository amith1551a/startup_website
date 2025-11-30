/**
 * Corporate Tools API Connection Test (No Auth Required)
 * GET /api/corptools/test-connection
 * 
 * Quick test endpoint to verify API credentials without authentication
 * WARNING: This should be removed or protected in production
 */

import { NextRequest, NextResponse } from "next/server";
import { getCorpToolsClient } from "@/lib/corptools/client";
import { validateCorpToolsConfig } from "@/lib/corptools/config";
import { handleCorpToolsError } from "@/lib/corptools/errors";
import jwt from 'jsonwebtoken';
import axios from 'axios';

export async function GET(request: NextRequest) {
  try {
    // Validate configuration
    try {
      validateCorpToolsConfig();
    } catch (error) {
      return NextResponse.json(
        {
          success: false,
          error: "Configuration error",
          message: error instanceof Error ? error.message : "Invalid configuration",
          details: {
            has_access_key: !!process.env.CORPTOOLS_ACCESS_KEY,
            has_secret_key: !!process.env.CORPTOOLS_SECRET_KEY,
            has_api_url: !!process.env.CORPTOOLS_API_URL,
            api_url: process.env.CORPTOOLS_API_URL,
          },
        },
        { status: 500 }
      );
    }

    const apiUrl = process.env.CORPTOOLS_API_URL || 'https://api.corporatetools.com';
    const accessKey = process.env.CORPTOOLS_ACCESS_KEY!;
    const secretKey = process.env.CORPTOOLS_SECRET_KEY!;

    // Generate JWT token
    const now = Math.floor(Date.now() / 1000);
    const payload = {
      access_key: accessKey,
      iat: now,
      exp: now + 3600,
    };
    const token = jwt.sign(payload, secretKey);

    // Test function to try different endpoints
    const testEndpoint = async (endpoint: string) => {
      try {
        const response = await axios.get(`${apiUrl}${endpoint}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        });
        return {
          success: true,
          status: response.status,
          data: response.data,
        };
      } catch (error: any) {
        return {
          success: false,
          status: error.response?.status,
          statusText: error.response?.statusText,
          error: error.response?.data || error.message,
        };
      }
    };

    // Test multiple endpoint variations
    const results: any = {};

    // Test 1: Account endpoint (should work if auth is correct)
    console.log("Testing /account endpoint...");
    results.account = await testEndpoint('/account');

    // Test 2: Original jurisdictions endpoint
    console.log("Testing /resources/jurisdictions endpoint...");
    results.jurisdictions_original = await testEndpoint('/resources/jurisdictions');

    // Test 3-6: Alternative endpoint paths
    const alternatives = [
      '/jurisdictions',
      '/api/resources/jurisdictions',
      '/v1/resources/jurisdictions',
      '/api/v1/resources/jurisdictions',
    ];

    for (const alt of alternatives) {
      console.log(`Testing ${alt} endpoint...`);
      results[`jurisdictions_${alt.replace(/\//g, '_')}`] = await testEndpoint(alt);
    }

    // Check if any endpoint worked
    const anySuccess = Object.values(results).some((r: any) => r.success);

    return NextResponse.json({
      success: anySuccess,
      message: anySuccess 
        ? "✅ At least one endpoint is working!" 
        : "❌ All endpoints returned errors. Check endpoint paths.",
      results,
      config: {
        api_url: apiUrl,
        has_credentials: !!(accessKey && secretKey),
        token_generated: !!token,
      },
      recommendations: anySuccess 
        ? "Use the endpoint that returned success: true"
        : [
            "1. Verify the API endpoint paths in Corporate Tools documentation",
            "2. Check if the API requires a version prefix (e.g., /v1/)",
            "3. Contact Corporate Tools support: api@corporatetools.com",
            "4. Verify your API credentials have the correct permissions",
          ],
    });
  } catch (error) {
    console.error("Test connection error:", error);
    const corptoolsError = handleCorpToolsError(error);
    return NextResponse.json(
      {
        success: false,
        error: corptoolsError.code,
        message: corptoolsError.message,
        details: corptoolsError.details,
        config: {
          api_url: process.env.CORPTOOLS_API_URL,
          has_credentials: !!(process.env.CORPTOOLS_ACCESS_KEY && process.env.CORPTOOLS_SECRET_KEY),
        },
      },
      { status: 500 }
    );
  }
}
