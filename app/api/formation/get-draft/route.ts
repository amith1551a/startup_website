import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = await createClient();

    // Get the most recent draft formation
    const { data: formation, error } = await supabase
      .from("formations")
      .select("*")
      .eq("user_id", (session.user as any).id)
      .eq("status", "DRAFT")
      .order("updated_at", { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== "PGRST116") {
      throw error;
    }

    if (!formation) {
      return NextResponse.json({ formation: null });
    }

    // Get members
    const { data: members } = await supabase
      .from("formation_members")
      .select("*")
      .eq("formation_id", formation.id);

    // Get agreements
    const { data: agreements } = await supabase
      .from("formation_agreements")
      .select("*")
      .eq("formation_id", formation.id);

    // Transform to frontend format
    const formationData = {
      id: formation.id,
      entityType: formation.entity_type,
      stateOfFormation: formation.state_of_formation,
      isUSResident: formation.is_us_resident,
      companyName: formation.company_name,
      businessAddress: formation.business_address,
      businessPurpose: formation.business_purpose,
      industry: formation.industry,
      selectedPackage: formation.selected_package,
      addOns: formation.add_ons || [],
      discountCode: formation.discount_code,
      additionalServices: formation.additional_services || [],
      allAgreementsAccepted: formation.all_agreements_accepted,
      billingEmail: formation.billing_email,
      billingAddress: formation.billing_address,
      members: (members || []).map((m) => ({
        id: m.id,
        fullName: m.full_name,
        email: m.email,
        phone: m.phone,
        address: m.address,
        ownershipPercentage: m.ownership_percentage,
        role: m.role,
        citizenship: m.citizenship,
        isPrimaryContact: m.is_primary_contact,
      })),
      agreements: (agreements || []).map((a) => ({
        documentId: a.document_id,
        documentName: a.document_name,
        documentUrl: a.document_url,
        agreed: a.agreed,
        signedBy: a.signed_by,
        signature: a.signature,
        signedAt: a.signed_at,
      })),
    };

    return NextResponse.json({ formation: formationData });
  } catch (error: any) {
    console.error("Error getting draft:", error);
    return NextResponse.json(
      { error: error.message || "Failed to get draft" },
      { status: 500 }
    );
  }
}

