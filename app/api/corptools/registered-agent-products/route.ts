/**
 * Corporate Tools API Proxy - Registered Agent Products
 * GET /api/corptools/registered-agent-products?jurisdiction_id={id}
 */

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCorpToolsClient } from "@/lib/corptools/client";
import { handleCorpToolsError, getUserFriendlyErrorMessage } from "@/lib/corptools/errors";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const jurisdictionId = searchParams.get("jurisdiction_id");

    if (!jurisdictionId) {
      return NextResponse.json(
        { error: "jurisdiction_id parameter is required" },
        { status: 400 }
      );
    }

    const corptools = getCorpToolsClient();
    const response = await corptools.getRegisteredAgentProducts(jurisdictionId);

    if (!response.success) {
      const error = handleCorpToolsError(response);
      return NextResponse.json(
        {
          error: getUserFriendlyErrorMessage(error.code),
          details: error.details,
        },
        { status: error.code.startsWith('HTTP_') ? parseInt(error.code.replace('HTTP_', '')) : 400 }
      );
    }

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error fetching registered agent products:", error);
    const corptoolsError = handleCorpToolsError(error);
    return NextResponse.json(
      {
        error: getUserFriendlyErrorMessage(corptoolsError.code),
      },
      { status: 500 }
    );
  }
}

