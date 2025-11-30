import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

// Validation schema for immigration case creation
const immigrationCaseSchema = z.object({
  visa_type: z.enum(["E2", "L1", "O1", "EB5", "H1B", "GREEN_CARD"]),
  // Personal information
  first_name: z.string().min(1, "First name is required").max(255),
  last_name: z.string().min(1, "Last name is required").max(255),
  date_of_birth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(1, "Nationality is required"),
  passport_number: z.string().optional(),
  passport_expiry: z.string().optional(),
  // Employment information
  current_employer: z.string().optional(),
  job_title: z.string().optional(),
  years_of_experience: z.number().optional(),
  // Education background
  highest_education: z.string().optional(),
  university_name: z.string().optional(),
  graduation_year: z.number().optional(),
});

// GET /api/immigration - Get all immigration cases for the authenticated user
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = await createClient();
    const userId = (session.user as any).id;

    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");
    const visa_type = searchParams.get("visa_type");
    const search = searchParams.get("search");

    let query = supabase
      .from("immigration_cases")
      .select(`
        *,
        attorney:users!immigration_cases_attorney_id_fkey(id, name, email)
      `)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    // Apply filters
    if (status) {
      query = query.eq("status", status);
    }

    if (visa_type) {
      query = query.eq("visa_type", visa_type);
    }

    // Note: Search would need additional fields in the database
    // For now, we'll skip search functionality

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching immigration cases:", error);
      return NextResponse.json(
        { error: "Failed to fetch immigration cases" },
        { status: 500 }
      );
    }

    return NextResponse.json({ cases: data || [] });
  } catch (error) {
    console.error("Error in GET /api/immigration:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/immigration - Create a new immigration case
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = immigrationCaseSchema.parse(body);

    const supabase = await createClient();
    const userId = (session.user as any).id;

    // Create the immigration case
    const { data, error } = await supabase
      .from("immigration_cases")
      .insert({
        user_id: userId,
        visa_type: validatedData.visa_type,
        status: "CONSULTATION",
        progress: 0,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating immigration case:", error);
      return NextResponse.json(
        { error: "Failed to create immigration case" },
        { status: 500 }
      );
    }

    // Note: In a real application, you might want to store the additional
    // personal/employment/education information in a separate table or as JSON
    // For now, we'll just create the basic case record

    return NextResponse.json({ case: data }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error in POST /api/immigration:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

