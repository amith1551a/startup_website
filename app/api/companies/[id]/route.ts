import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

// Validation schema for company update
const updateCompanySchema = z.object({
  name: z.string().min(1).max(255).optional(),
  type: z.enum(["LLC", "C_CORP", "S_CORP"]).optional(),
  state: z.string().min(1).max(50).optional(),
  ein: z.string().optional(),
  registered_agent: z.string().optional(),
  address: z.string().optional(),
  status: z.enum(["PENDING", "IN_PROGRESS", "ACTIVE", "DISSOLVED"]).optional(),
});

// GET /api/companies/[id] - Get a specific company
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
      .from("companies")
      .select("*")
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "Company not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ company: data });
  } catch (error) {
    console.error("Error in GET /api/companies/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT /api/companies/[id] - Update a company
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = updateCompanySchema.parse(body);

    const supabase = await createClient();
    const userId = (session.user as any).id;

    // First verify the company belongs to the user
    const { data: existingCompany, error: fetchError } = await supabase
      .from("companies")
      .select("id")
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (fetchError || !existingCompany) {
      return NextResponse.json(
        { error: "Company not found" },
        { status: 404 }
      );
    }

    // Update the company
    const { data, error } = await supabase
      .from("companies")
      .update(validatedData)
      .eq("id", params.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating company:", error);
      return NextResponse.json(
        { error: "Failed to update company" },
        { status: 500 }
      );
    }

    return NextResponse.json({ company: data });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error in PUT /api/companies/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// DELETE /api/companies/[id] - Delete a company
export async function DELETE(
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

    // Verify the company belongs to the user
    const { data: existingCompany, error: fetchError } = await supabase
      .from("companies")
      .select("id")
      .eq("id", params.id)
      .eq("user_id", userId)
      .single();

    if (fetchError || !existingCompany) {
      return NextResponse.json(
        { error: "Company not found" },
        { status: 404 }
      );
    }

    // Delete the company
    const { error } = await supabase
      .from("companies")
      .delete()
      .eq("id", params.id);

    if (error) {
      console.error("Error deleting company:", error);
      return NextResponse.json(
        { error: "Failed to delete company" },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: "Company deleted successfully" });
  } catch (error) {
    console.error("Error in DELETE /api/companies/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

