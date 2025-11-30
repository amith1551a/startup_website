/**
 * Corporate Tools API Test Endpoint
 * GET /api/corptools/test
 * 
 * Tests the connection to Corporate Tools API
 */

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCorpToolsClient } from "@/lib/corptools/client";
import { validateCorpToolsConfig } from "@/lib/corptools/config";
import { handleCorpToolsError } from "@/lib/corptools/errors";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Validate configuration
    try {
      validateCorpToolsConfig();
    } catch (error) {
      return NextResponse.json(
        {
          success: false,
          error: "Configuration error",
          message: error instanceof Error ? error.message : "Invalid configuration",
        },
        { status: 500 }
      );
    }

    // Test API connection by fetching jurisdictions
    const corptools = getCorpToolsClient();
    const response = await corptools.getJurisdictions();

    if (!response.success) {
      const error = handleCorpToolsError(response);
      return NextResponse.json(
        {
          success: false,
          error: error.code,
          message: error.message,
          details: error.details,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Corporate Tools API connection successful",
      data: {
        jurisdictions_count: Array.isArray(response.data) 
          ? response.data.length 
          : (response.data as any)?.jurisdictions?.length || 0,
        api_url: process.env.CORPTOOLS_API_URL,
      },
    });
  } catch (error) {
    console.error("Test endpoint error:", error);
    const corptoolsError = handleCorpToolsError(error);
    return NextResponse.json(
      {
        success: false,
        error: corptoolsError.code,
        message: corptoolsError.message,
      },
      { status: 500 }
    );
  }
}

