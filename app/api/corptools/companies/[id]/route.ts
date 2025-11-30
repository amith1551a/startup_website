/**
 * Corporate Tools API Proxy - Company Details
 * GET /api/corptools/companies/[id]
 * PUT /api/corptools/companies/[id]
 */

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCorpToolsClient } from "@/lib/corptools/client";
import { handleCorpToolsError, getUserFriendlyErrorMessage } from "@/lib/corptools/errors";
import { syncCompanyFromCorpTools } from "@/lib/corptools/sync";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const corptools = getCorpToolsClient();
    const response = await corptools.getCompany(params.id);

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
    console.error("Error fetching company:", error);
    const corptoolsError = handleCorpToolsError(error);
    return NextResponse.json(
      {
        error: getUserFriendlyErrorMessage(corptoolsError.code),
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const userId = (session.user as any).id;
    const corptools = getCorpToolsClient();

    const response = await corptools.updateCompany(params.id, body);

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

    // Sync updated company to local database
    try {
      const supabase = await createClient();
      const { data: localCompany } = await supabase
        .from('companies')
        .select('id, user_id')
        .eq('corptools_company_id', params.id)
        .single();

      if (localCompany) {
        await syncCompanyFromCorpTools(params.id, localCompany.user_id || userId);
      }
    } catch (syncError) {
      console.error("Error syncing updated company:", syncError);
      // Continue even if sync fails
    }

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error updating company:", error);
    const corptoolsError = handleCorpToolsError(error);
    return NextResponse.json(
      {
        error: getUserFriendlyErrorMessage(corptoolsError.code),
      },
      { status: 500 }
    );
  }
}

