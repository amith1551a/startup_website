import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

// Validation schema for IT service creation
const itServiceSchema = z.object({
  service_type: z.enum([
    "CLOUD_AWS",
    "CLOUD_AZURE",
    "CLOUD_GCP",
    "GOOGLE_WORKSPACE",
    "MICROSOFT_365",
    "CYBERSECURITY",
    "VPN",
    "BACKUP",
    "MONITORING",
  ]),
  monthly_cost: z.number().min(0, "Monthly cost must be positive"),
});

// GET /api/it-services - Get all IT services for the authenticated user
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
    const serviceType = searchParams.get("service_type");

    let query = supabase
      .from("it_services")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    // Apply filters
    if (status) {
      query = query.eq("status", status);
    }

    if (serviceType) {
      query = query.eq("service_type", serviceType);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching IT services:", error);
      return NextResponse.json(
        { error: "Failed to fetch IT services" },
        { status: 500 }
      );
    }

    return NextResponse.json({ services: data || [] });
  } catch (error) {
    console.error("Error in GET /api/it-services:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/it-services - Create a new IT service request
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = itServiceSchema.parse(body);

    const supabase = await createClient();
    const userId = (session.user as any).id;

    const { data, error } = await supabase
      .from("it_services")
      .insert({
        user_id: userId,
        service_type: validatedData.service_type,
        monthly_cost: validatedData.monthly_cost,
        status: "REQUESTED",
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating IT service:", error);
      return NextResponse.json(
        { error: "Failed to create IT service request" },
        { status: 500 }
      );
    }

    return NextResponse.json({ service: data }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error in POST /api/it-services:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

