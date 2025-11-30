import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

// GET /api/it-services/tickets/[id] - Get a specific ticket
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
      .from("support_tickets")
      .select("*")
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (error) {
      console.error("Error fetching ticket:", error);
      return NextResponse.json(
        { error: "Failed to fetch ticket" },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Ticket not found" },
        { status: 404 }
      );
    }

    // Fetch messages for this ticket
    const { data: messages } = await supabase
      .from("messages")
      .select("*")
      .eq("ticket_id", params.id)
      .order("created_at", { ascending: true });

    return NextResponse.json({ 
      ticket: data,
      messages: messages || []
    });
  } catch (error) {
    console.error("Error in GET /api/it-services/tickets/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/it-services/tickets/[id] - Update a ticket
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

    // First verify the ticket belongs to the user
    const { data: existingTicket } = await supabase
      .from("support_tickets")
      .select("id")
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (!existingTicket) {
      return NextResponse.json(
        { error: "Ticket not found" },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("support_tickets")
      .update(body)
      .eq("id", params.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating ticket:", error);
      return NextResponse.json(
        { error: "Failed to update ticket" },
        { status: 500 }
      );
    }

    return NextResponse.json({ ticket: data });
  } catch (error) {
    console.error("Error in PATCH /api/it-services/tickets/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

