import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { formationId, data, currentStep } = await request.json();
    const supabase = await createClient();

    const formationData = {
      user_id: (session.user as any).id,
      entity_type: data.entityType,
      state_of_formation: data.stateOfFormation,
      is_us_resident: data.isUSResident,
      company_name: data.companyName,
      business_address: data.businessAddress,
      business_purpose: data.businessPurpose,
      industry: data.industry,
      selected_package: data.selectedPackage,
      add_ons: data.addOns || [],
      discount_code: data.discountCode,
      additional_services: data.additionalServices || [],
      all_agreements_accepted: data.allAgreementsAccepted || false,
      billing_email: data.billingEmail,
      billing_address: data.billingAddress,
      status: "DRAFT",
    };

    let result;
    if (formationId) {
      // Update existing formation
      const { data: updated, error } = await supabase
        .from("formations")
        .update(formationData)
        .eq("id", formationId)
        .eq("user_id", (session.user as any).id)
        .select()
        .single();

      if (error) throw error;
      result = updated;
    } else {
      // Create new formation
      const { data: created, error } = await supabase
        .from("formations")
        .insert(formationData)
        .select()
        .single();

      if (error) throw error;
      result = created;

      // Save members if provided
      if (data.members && data.members.length > 0) {
        const members = data.members.map((member: any) => ({
          formation_id: created.id,
          full_name: member.fullName,
          email: member.email,
          phone: member.phone,
          address: member.address,
          ownership_percentage: member.ownershipPercentage,
          role: member.role,
          ssn: member.ssn, // Should be encrypted in production
          citizenship: member.citizenship,
          is_primary_contact: member.isPrimaryContact,
        }));

        await supabase.from("formation_members").insert(members);
      }

      // Save agreements if provided
      if (data.agreements && data.agreements.length > 0) {
        const agreements = data.agreements.map((agreement: any) => ({
          formation_id: created.id,
          document_id: agreement.documentId,
          document_name: agreement.documentName,
          document_url: agreement.documentUrl,
          agreed: agreement.agreed,
          signed_by: agreement.signedBy,
          signature: agreement.signature,
          signed_at: agreement.signedAt,
        }));

        await supabase.from("formation_agreements").insert(agreements);
      }
    }

    return NextResponse.json({
      success: true,
      formationId: result.id,
    });
  } catch (error: any) {
    console.error("Error saving draft:", error);
    return NextResponse.json(
      { error: error.message || "Failed to save draft" },
      { status: 500 }
    );
  }
}

