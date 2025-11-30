/**
 * Corporate Tools Webhook Handler
 * POST /api/webhooks/corptools
 * 
 * Handles webhook events from Corporate Tools API
 */

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { syncCompanyFromCorpTools } from "@/lib/corptools/sync";
import { getCorpToolsClient } from "@/lib/corptools/client";
import crypto from "crypto";

/**
 * Verify webhook signature (if webhook secret is configured)
 */
function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  try {
    const hmac = crypto.createHmac("sha256", secret);
    const digest = hmac.update(payload).digest("hex");
    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(digest)
    );
  } catch (error) {
    console.error("Error verifying webhook signature:", error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const signature = request.headers.get("x-corptools-signature");
    const webhookSecret = process.env.CORPTOOLS_WEBHOOK_SECRET;

    // Verify webhook signature if secret is configured
    if (webhookSecret && signature) {
      const rawBody = JSON.stringify(body);
      const isValid = verifyWebhookSignature(rawBody, signature, webhookSecret);
      
      if (!isValid) {
        console.error("Invalid webhook signature");
        return NextResponse.json(
          { error: "Invalid signature" },
          { status: 401 }
        );
      }
    }

    const event = body;
    const supabase = await createClient();

    console.log("Webhook received:", event.type, event.data?.id);

    // Handle different event types
    switch (event.type) {
      case "company.created":
      case "company.updated":
        await handleCompanyEvent(event, supabase);
        break;

      case "document.completed":
        await handleDocumentEvent(event, supabase);
        break;

      case "filing.submitted":
      case "filing.approved":
      case "filing.rejected":
        await handleFilingEvent(event, supabase);
        break;

      case "service.renewed":
        await handleServiceEvent(event, supabase);
        break;

      case "payment.completed":
        await handlePaymentEvent(event, supabase);
        break;

      default:
        console.log("Unhandled webhook event type:", event.type);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

async function handleCompanyEvent(event: any, supabase: any) {
  try {
    const companyId = event.data?.id;
    if (!companyId) {
      console.error("Company event missing company ID");
      return;
    }

    // Find user associated with this company
    const { data: company } = await supabase
      .from("companies")
      .select("user_id, id")
      .eq("corptools_company_id", companyId)
      .single();

    if (company) {
      // Sync company data
      await syncCompanyFromCorpTools(companyId, company.user_id);
      
      // Create notification for user
      await supabase.from("notifications").insert({
        user_id: company.user_id,
        type: "COMPANY_UPDATE",
        title: "Company Status Updated",
        message: `Your company status has been updated.`,
        metadata: { 
          company_id: company.id,
          corptools_company_id: companyId,
          event_type: event.type 
        },
      });
    } else {
      console.log(`Company ${companyId} not found in local database`);
    }
  } catch (error) {
    console.error("Error handling company event:", error);
  }
}

async function handleDocumentEvent(event: any, supabase: any) {
  try {
    const documentId = event.data?.id;
    const companyId = event.data?.company_id;

    if (!documentId || !companyId) {
      console.error("Document event missing required data");
      return;
    }

    // Find company and user
    const { data: company } = await supabase
      .from("companies")
      .select("user_id, id")
      .eq("corptools_company_id", companyId)
      .single();

    if (company) {
      // Create notification
      await supabase.from("notifications").insert({
        user_id: company.user_id,
        type: "DOCUMENT_READY",
        title: "Document Ready",
        message: `A new document is available for your company.`,
        metadata: { 
          document_id: documentId, 
          company_id: company.id,
          corptools_company_id: companyId 
        },
      });
    }
  } catch (error) {
    console.error("Error handling document event:", error);
  }
}

async function handleFilingEvent(event: any, supabase: any) {
  try {
    const filingId = event.data?.id;
    const companyId = event.data?.company_id;

    if (!filingId || !companyId) {
      console.error("Filing event missing required data");
      return;
    }

    // Find company and user
    const { data: company } = await supabase
      .from("companies")
      .select("user_id, id")
      .eq("corptools_company_id", companyId)
      .single();

    if (company) {
      const statusMessages: Record<string, string> = {
        "filing.submitted": "Filing Submitted",
        "filing.approved": "Filing Approved",
        "filing.rejected": "Filing Rejected",
      };

      await supabase.from("notifications").insert({
        user_id: company.user_id,
        type: "FILING_UPDATE",
        title: statusMessages[event.type] || "Filing Update",
        message: `Your filing status has been updated.`,
        metadata: { 
          filing_id: filingId,
          company_id: company.id,
          corptools_company_id: companyId,
          event_type: event.type 
        },
      });
    }
  } catch (error) {
    console.error("Error handling filing event:", error);
  }
}

async function handleServiceEvent(event: any, supabase: any) {
  try {
    const serviceId = event.data?.id;
    const companyId = event.data?.company_id;

    if (!serviceId || !companyId) {
      console.error("Service event missing required data");
      return;
    }

    // Find company and user
    const { data: company } = await supabase
      .from("companies")
      .select("user_id, id")
      .eq("corptools_company_id", companyId)
      .single();

    if (company) {
      await supabase.from("notifications").insert({
        user_id: company.user_id,
        type: "SERVICE_UPDATE",
        title: "Service Renewed",
        message: `Your service has been renewed.`,
        metadata: { 
          service_id: serviceId,
          company_id: company.id,
          corptools_company_id: companyId 
        },
      });
    }
  } catch (error) {
    console.error("Error handling service event:", error);
  }
}

async function handlePaymentEvent(event: any, supabase: any) {
  try {
    const paymentId = event.data?.id;
    const companyId = event.data?.company_id;

    if (!paymentId) {
      console.error("Payment event missing payment ID");
      return;
    }

    // If company_id is provided, find user through company
    if (companyId) {
      const { data: company } = await supabase
        .from("companies")
        .select("user_id, id")
        .eq("corptools_company_id", companyId)
        .single();

      if (company) {
        await supabase.from("notifications").insert({
          user_id: company.user_id,
          type: "PAYMENT_COMPLETED",
          title: "Payment Completed",
          message: `Your payment has been processed successfully.`,
          metadata: { 
            payment_id: paymentId,
            company_id: company.id,
            corptools_company_id: companyId 
          },
        });
      }
    }
  } catch (error) {
    console.error("Error handling payment event:", error);
  }
}

