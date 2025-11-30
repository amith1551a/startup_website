import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

// Validation schema for message creation
const messageSchema = z.object({
  content: z.string().min(1, "Message content is required"),
});

// POST /api/it-services/tickets/[id]/messages - Create a new message in a ticket
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = messageSchema.parse(body);

    const supabase = await createClient();
    const userId = (session.user as any).id;

    // Verify the ticket belongs to the user or is assigned to them
    const { data: ticket } = await supabase
      .from("support_tickets")
      .select("id, user_id, assigned_to, title")
      .eq("id", params.id)
      .or(`user_id.eq.${userId},assigned_to.eq.${userId}`)
      .single();

    if (!ticket) {
      return NextResponse.json(
        { error: "Ticket not found" },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("messages")
      .insert({
        content: validatedData.content,
        sender_id: userId,
        ticket_id: params.id,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating message:", error);
      return NextResponse.json(
        { error: "Failed to create message" },
        { status: 500 }
      );
    }

    // Create notifications for ticket participants (excluding the sender)
    const notificationTargets: string[] = [];
    if (ticket.user_id !== userId) {
      notificationTargets.push(ticket.user_id);
    }
    if (ticket.assigned_to && ticket.assigned_to !== userId) {
      notificationTargets.push(ticket.assigned_to);
    }

    // Create notifications for each target user
    if (notificationTargets.length > 0) {
      const notifications = notificationTargets.map((targetUserId) => ({
        user_id: targetUserId,
        title: "New Message on Support Ticket",
        message: `New message on ticket: ${ticket.title}`,
        type: "info",
        read: false,
      }));

      await supabase.from("notifications").insert(notifications);
    }

    return NextResponse.json({ message: data }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error in POST /api/it-services/tickets/[id]/messages:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

