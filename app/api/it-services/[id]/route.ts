import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

// GET /api/it-services/[id] - Get a specific IT service
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = await createClient();
    const userId = (session.user as any).id;

    const { data, error } = await supabase
      .from("it_services")
      .select("*")
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (error) {
      console.error("Error fetching IT service:", error);
      return NextResponse.json(
        { error: "Failed to fetch IT service" },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "IT service not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ service: data });
  } catch (error) {
    console.error("Error in GET /api/it-services/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/it-services/[id] - Update an IT service
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const supabase = await createClient();
    const userId = (session.user as any).id;

    // First verify the service belongs to the user
    const { data: existingService } = await supabase
      .from("it_services")
      .select("id")
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (!existingService) {
      return NextResponse.json(
        { error: "IT service not found" },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("it_services")
      .update(body)
      .eq("id", params.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating IT service:", error);
      return NextResponse.json(
        { error: "Failed to update IT service" },
        { status: 500 }
      );
    }

    return NextResponse.json({ service: data });
  } catch (error) {
    console.error("Error in PATCH /api/it-services/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

