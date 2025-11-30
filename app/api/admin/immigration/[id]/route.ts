import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

// Validation schema for immigration case update
const updateCaseSchema = z.object({
  status: z
    .enum([
      "PENDING",
      "IN_PROGRESS",
      "UNDER_REVIEW",
      "APPROVED",
      "DENIED",
      "WITHDRAWN",
    ])
    .optional(),
  attorney_id: z.string().uuid().nullable().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).optional(),
  notes: z.string().optional(),
});

// GET /api/admin/immigration/[id] - Get a specific immigration case
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userRole = (session.user as any)?.role;
    if (userRole !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("immigration_cases")
      .select(
        `
        *,
        user:users!immigration_cases_user_id_fkey(id, name, email),
        attorney:users!immigration_cases_attorney_id_fkey(id, name, email)
      `
      )
      .eq("id", params.id)
      .single();

    if (error) {
      console.error("Error fetching immigration case:", error);
      return NextResponse.json(
        { error: "Failed to fetch immigration case" },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Immigration case not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ case: data });
  } catch (error) {
    console.error("Error in GET /api/admin/immigration/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH /api/admin/immigration/[id] - Update an immigration case
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userRole = (session.user as any)?.role;
    if (userRole !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const validatedData = updateCaseSchema.parse(body);

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("immigration_cases")
      .update(validatedData)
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
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error in PATCH /api/admin/immigration/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

