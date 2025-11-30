import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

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

    const { data: formation, error } = await supabase
      .from("formations")
      .select("*")
      .eq("id", params.id)
      .eq("user_id", (session.user as any).id)
      .single();

    if (error) throw error;

    // Get members and agreements
    const { data: members } = await supabase
      .from("formation_members")
      .select("*")
      .eq("formation_id", params.id);

    const { data: agreements } = await supabase
      .from("formation_agreements")
      .select("*")
      .eq("formation_id", params.id);

    return NextResponse.json({
      formation: {
        ...formation,
        members: members || [],
        agreements: agreements || [],
      },
    });
  } catch (error: any) {
    console.error("Error fetching formation:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch formation" },
      { status: 500 }
    );
  }
}

