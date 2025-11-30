/**
 * Corporate Tools API Proxy - Companies
 * GET /api/corptools/companies
 * POST /api/corptools/companies
 */

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCorpToolsClient } from "@/lib/corptools/client";
import { handleCorpToolsError, getUserFriendlyErrorMessage } from "@/lib/corptools/errors";
import { createClient } from "@/lib/supabase/server";
import { syncCompanyFromCorpTools, updateSyncStatus } from "@/lib/corptools/sync";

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
    const params: any = {};
    
    if (searchParams.get("page")) {
      params.page = parseInt(searchParams.get("page")!);
    }
    if (searchParams.get("per_page")) {
      params.per_page = parseInt(searchParams.get("per_page")!);
    }
    if (searchParams.get("status")) {
      params.status = searchParams.get("status");
    }
    if (searchParams.get("jurisdiction_id")) {
      params.jurisdiction_id = searchParams.get("jurisdiction_id");
    }
    if (searchParams.get("search")) {
      params.search = searchParams.get("search");
    }

    const corptools = getCorpToolsClient();
    const response = await corptools.getCompanies(Object.keys(params).length > 0 ? params : undefined);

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
    console.error("Error fetching companies:", error);
    const corptoolsError = handleCorpToolsError(error);
    return NextResponse.json(
      {
        error: getUserFriendlyErrorMessage(corptoolsError.code),
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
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
    const supabase = await createClient();

    // Create company via Corporate Tools API
    const response = await corptools.createCompany(body);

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

    const corptoolsCompany = response.data;

    // Sync to local database
    try {
      const localCompany = await syncCompanyFromCorpTools(
        corptoolsCompany.id,
        userId
      );

      return NextResponse.json({
        company: localCompany,
        corptools_company: corptoolsCompany,
      }, { status: 201 });
    } catch (syncError) {
      console.error("Error syncing company to database:", syncError);
      // Company was created in Corporate Tools but failed to sync locally
      // Update sync status
      await updateSyncStatus(
        '', // We don't have local ID yet
        'SYNC_FAILED',
        syncError instanceof Error ? syncError.message : 'Unknown error'
      );

      // Still return success since company was created in Corporate Tools
      return NextResponse.json({
        company: null,
        corptools_company: corptoolsCompany,
        sync_warning: "Company created in Corporate Tools but failed to sync to local database",
      }, { status: 201 });
    }
  } catch (error) {
    console.error("Error creating company:", error);
    const corptoolsError = handleCorpToolsError(error);
    return NextResponse.json(
      {
        error: getUserFriendlyErrorMessage(corptoolsError.code),
      },
      { status: 500 }
    );
  }
}

