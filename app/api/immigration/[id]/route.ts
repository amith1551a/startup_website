import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/immigration/[id] - Get a specific immigration case
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = await createClient();
    const userId = (session.user as any).id;

    const { data, error } = await supabase
      .from("immigration_cases")
      .select(`
        *,
        attorney:users!immigration_cases_attorney_id_fkey(id, name, email)
      `)
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "Case not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ case: data });
  } catch (error) {
    console.error("Error in GET /api/immigration/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/immigration/[id] - Update an immigration case
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const supabase = await createClient();
    const userId = (session.user as any).id;

    // First verify the case belongs to the user
    const { data: existingCase, error: fetchError } = await supabase
      .from("immigration_cases")
      .select("user_id")
      .eq("id", params.id)
      .single();

    if (fetchError || !existingCase || existingCase.user_id !== userId) {
      return NextResponse.json(
        { error: "Case not found" },
        { status: 404 }
      );
    }

    // Update the case
    const { data, error } = await supabase
      .from("immigration_cases")
      .update(body)
      .eq("id", params.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating immigration case:", error);
      return NextResponse.json(
        { error: "Failed to update immigration case" },
        { status: 500 }
      );
    }

    return NextResponse.json({ case: data });
  } catch (error) {
    console.error("Error in PATCH /api/immigration/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

