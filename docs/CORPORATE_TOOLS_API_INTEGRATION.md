# Corporate Tools API Integration Guide

## Overview

This document provides a comprehensive guide for integrating the Corporate Tools API with your Next.js website. The integration will enable real company formation, registered agent services, compliance management, and document handling through the Corporate Tools platform.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Architecture Overview](#architecture-overview)
4. [Implementation Steps](#implementation-steps)
5. [API Client Library](#api-client-library)
6. [Integration Points](#integration-points)
7. [Data Synchronization](#data-synchronization)
8. [Webhook Implementation](#webhook-implementation)
9. [Testing Strategy](#testing-strategy)
10. [Error Handling](#error-handling)
11. [Migration Plan](#migration-plan)

---

## Prerequisites

### Required Accounts & Credentials

1. **Corporate Tools Portal Account**
   - Sign up at: https://portal.corporatetools.com
   - Navigate to: Account Settings → API Management → API Keys
   - Generate API key pair (ACCESS_KEY and SECRET_KEY)

2. **Required Node.js Packages**
   ```bash
   npm install jsonwebtoken axios
   npm install --save-dev @types/jsonwebtoken
   ```

3. **Existing Infrastructure**
   - Next.js application (already set up)
   - Supabase database (already configured)
   - Stripe payment processing (already integrated)

---

## Environment Setup

### Environment Variables

Add the following to your `.env.local` file:

```env
# Corporate Tools API Credentials
CORPTOOLS_ACCESS_KEY=your_access_key_here
CORPTOOLS_SECRET_KEY=your_secret_key_here
CORPTOOLS_API_URL=https://api.corporatetools.com

# Webhook Configuration
CORPTOOLS_WEBHOOK_SECRET=your_webhook_secret_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Environment Variable Validation

Create a validation check in your application startup:

```typescript
// lib/corptools/config.ts
export function validateCorpToolsConfig() {
  const required = [
    'CORPTOOLS_ACCESS_KEY',
    'CORPTOOLS_SECRET_KEY',
    'CORPTOOLS_API_URL'
  ];
  
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(
      `Missing required Corporate Tools environment variables: ${missing.join(', ')}`
    );
  }
}
```

---

## Architecture Overview

### Integration Pattern

```
┌─────────────────┐
│   Frontend      │
│  (React/Next.js)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Next.js API    │
│  Routes (Proxy) │
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────────┐
│  CorpTools API  │◄─────┤  Corporate Tools │
│  Client Library │      │  External API    │
└────────┬────────┘      └──────────────────┘
         │
         ▼
┌─────────────────┐
│  Supabase DB    │
│  (Sync Data)    │
└─────────────────┘
```

### Key Principles

1. **Backend Proxy Pattern**: All Corporate Tools API calls go through Next.js API routes
2. **Data Synchronization**: Sync Corporate Tools data with local Supabase database
3. **JWT Token Management**: Generate and refresh tokens server-side only
4. **Webhook Handling**: Process async events from Corporate Tools
5. **Error Resilience**: Graceful degradation when API is unavailable

---

## Implementation Steps

### Step 1: Create API Client Library

**File:** `lib/corptools/client.ts`

This library handles:
- JWT token generation
- API request/response handling
- Error handling and retries
- Token caching

### Step 2: Create API Proxy Routes

**Directory:** `app/api/corptools/`

Create proxy routes for:
- Companies management
- Registered agent services
- Documents
- Compliance events
- Shopping cart operations

### Step 3: Update Database Schema

Add fields to sync with Corporate Tools:
- `corptools_company_id` - External company ID
- `corptools_order_id` - Order tracking
- `corptools_sync_status` - Sync state
- `last_synced_at` - Timestamp

### Step 4: Integrate with Formation Flow

Update the formation wizard to:
- Use Corporate Tools API for company creation
- Handle registered agent service selection
- Process payments through Corporate Tools

### Step 5: Implement Webhook Handlers

Create webhook endpoints to receive:
- Company status updates
- Document completion notifications
- Order status changes
- Compliance event alerts

---

## API Client Library

### Core Client Implementation

**File:** `lib/corptools/client.ts`

```typescript
import jwt from 'jsonwebtoken';
import axios, { AxiosInstance, AxiosError } from 'axios';

interface CorpToolsConfig {
  accessKey: string;
  secretKey: string;
  apiUrl: string;
}

interface CorpToolsResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any[];
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

class CorpToolsClient {
  private config: CorpToolsConfig;
  private client: AxiosInstance;
  private tokenCache: { token: string; expiresAt: number } | null = null;

  constructor() {
    this.config = {
      accessKey: process.env.CORPTOOLS_ACCESS_KEY!,
      secretKey: process.env.CORPTOOLS_SECRET_KEY!,
      apiUrl: process.env.CORPTOOLS_API_URL || 'https://api.corporatetools.com',
    };

    this.client = axios.create({
      baseURL: this.config.apiUrl,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for token injection
    this.client.interceptors.request.use(async (config) => {
      const token = await this.getToken();
      config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired, clear cache and retry
          this.tokenCache = null;
          const token = await this.getToken();
          if (error.config) {
            error.config.headers.Authorization = `Bearer ${token}`;
            return this.client.request(error.config);
          }
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Generate JWT token for Corporate Tools API
   */
  private async getToken(): Promise<string> {
    // Check if cached token is still valid (with 5 minute buffer)
    if (this.tokenCache && this.tokenCache.expiresAt > Date.now() + 300000) {
      return this.tokenCache.token;
    }

    const now = Math.floor(Date.now() / 1000);
    const payload = {
      access_key: this.config.accessKey,
      iat: now,
      exp: now + 3600, // 1 hour expiration
    };

    const token = jwt.sign(payload, this.config.secretKey);
    this.tokenCache = {
      token,
      expiresAt: (now + 3600) * 1000,
    };

    return token;
  }

  /**
   * Make API request with error handling
   */
  private async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    endpoint: string,
    data?: any
  ): Promise<CorpToolsResponse<T>> {
    try {
      const response = await this.client.request<CorpToolsResponse<T>>({
        method,
        url: endpoint,
        data,
      });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<CorpToolsResponse<T>>;
        
        return {
          success: false,
          error: {
            code: axiosError.response?.data?.error?.code || 'UNKNOWN_ERROR',
            message: axiosError.response?.data?.error?.message || axiosError.message,
            details: axiosError.response?.data?.error?.details,
          },
        };
      }

      return {
        success: false,
        error: {
          code: 'UNKNOWN_ERROR',
          message: error instanceof Error ? error.message : 'An unknown error occurred',
        },
      };
    }
  }

  // Companies API Methods
  async getCompanies(params?: {
    page?: number;
    per_page?: number;
    status?: string;
    jurisdiction_id?: string;
    search?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/companies${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  async getCompany(companyId: string) {
    return this.request('GET', `/companies/${companyId}`);
  }

  async createCompany(data: {
    jurisdiction_id: string;
    company_name: string;
    entity_type: string;
    formation_type?: string;
    registered_agent?: {
      use_service: boolean;
      product_id: string;
    };
    management_structure?: string;
    members?: Array<{
      name: string;
      email: string;
      ownership_percentage: number;
    }>;
    business_purpose?: string;
    payment_method_id?: string;
  }) {
    return this.request('POST', '/companies', data);
  }

  async updateCompany(companyId: string, data: any) {
    return this.request('PUT', `/companies/${companyId}`, data);
  }

  // Registered Agent Products
  async getRegisteredAgentProducts(jurisdictionId: string) {
    return this.request('GET', `/registered-agent-products?jurisdiction_id=${jurisdictionId}`);
  }

  // Documents API
  async getDocuments(params?: {
    company_id?: string;
    status?: string;
    document_type?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/documents${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  async getDocument(documentId: string) {
    return this.request('GET', `/documents/${documentId}`);
  }

  async downloadDocument(documentId: string) {
    const response = await this.client.get(`/documents/${documentId}/download`, {
      responseType: 'arraybuffer',
    });
    return response.data;
  }

  // Resources API
  async getJurisdictions() {
    return this.request('GET', '/resources/jurisdictions');
  }

  async getEntityTypes(jurisdictionId: string) {
    return this.request('GET', `/resources/entity-types?jurisdiction_id=${jurisdictionId}`);
  }

  async getFilingFees(jurisdictionId: string) {
    return this.request('GET', `/resources/filing-fees?jurisdiction_id=${jurisdictionId}`);
  }

  // Shopping Cart API
  async getCart() {
    return this.request('GET', '/shopping-cart');
  }

  async addToCart(data: {
    product_type: string;
    product_id?: string;
    company_id?: string;
    jurisdiction_id?: string;
    company_name?: string;
    entity_type?: string;
    registered_agent_product_id?: string;
    term_length?: number;
    quantity?: number;
    details?: any;
  }) {
    return this.request('POST', '/shopping-cart/items', data);
  }

  async checkout(data: {
    payment_method_id: string;
    billing_address?: any;
  }) {
    return this.request('POST', '/shopping-cart/checkout', data);
  }

  // Compliance Events
  async getComplianceEvents(companyId: string) {
    return this.request('GET', `/compliance-events?company_id=${companyId}`);
  }

  // Services
  async getServices(params?: {
    company_id?: string;
    requires_attention?: boolean;
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/services${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  // Order Items
  async getOrderItems(params?: {
    status?: string;
    company_id?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/order-items${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  async updateOrderItem(orderItemId: string, data: any) {
    return this.request('PUT', `/order-items/${orderItemId}`, data);
  }
}

// Singleton instance
let clientInstance: CorpToolsClient | null = null;

export function getCorpToolsClient(): CorpToolsClient {
  if (!clientInstance) {
    clientInstance = new CorpToolsClient();
  }
  return clientInstance;
}

export type { CorpToolsResponse };
```

---

## Integration Points

### 1. Formation Wizard Integration

**File:** `app/api/formation/create/route.ts`

Update the formation creation endpoint to use Corporate Tools API:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCorpToolsClient } from "@/lib/corptools/client";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const supabase = await createClient();
    const userId = (session.user as any).id;
    const corptools = getCorpToolsClient();

    // Step 1: Create company via Corporate Tools API
    const companyResponse = await corptools.createCompany({
      jurisdiction_id: body.jurisdiction_id,
      company_name: body.company_name,
      entity_type: body.entity_type,
      formation_type: body.formation_type || 'domestic',
      registered_agent: body.registered_agent,
      management_structure: body.management_structure,
      members: body.members,
      business_purpose: body.business_purpose,
      payment_method_id: body.payment_method_id,
    });

    if (!companyResponse.success) {
      return NextResponse.json(
        { error: companyResponse.error?.message || "Failed to create company" },
        { status: 400 }
      );
    }

    const corptoolsCompany = companyResponse.data;

    // Step 2: Sync to local database
    const { data: localCompany, error: dbError } = await supabase
      .from("companies")
      .insert({
        user_id: userId,
        name: corptoolsCompany.name,
        type: body.entity_type,
        state: body.jurisdiction_id,
        status: "PENDING",
        corptools_company_id: corptoolsCompany.id,
        corptools_order_id: corptoolsCompany.order_id,
        corptools_sync_status: "SYNCED",
        last_synced_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (dbError) {
      console.error("Error syncing to database:", dbError);
      // Company created in Corporate Tools but failed to sync locally
      // This should trigger a background sync job
    }

    return NextResponse.json({
      company: localCompany,
      corptools_company: corptoolsCompany,
    }, { status: 201 });
  } catch (error) {
    console.error("Error in formation creation:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
```

### 2. Companies List Integration

**File:** `app/api/companies/route.ts`

Update to sync with Corporate Tools:

```typescript
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = await createClient();
    const userId = (session.user as any).id;
    const corptools = getCorpToolsClient();

    // Option 1: Get from Corporate Tools and sync
    const corptoolsResponse = await corptools.getCompanies({
      page: 1,
      per_page: 100,
    });

    if (corptoolsResponse.success && corptoolsResponse.data) {
      // Sync companies to local database
      await syncCompaniesToDatabase(corptoolsResponse.data, userId, supabase);
    }

    // Option 2: Get from local database (faster, but may be stale)
    const { data: localCompanies, error } = await supabase
      .from("companies")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch companies" },
        { status: 500 }
      );
    }

    return NextResponse.json({ companies: localCompanies || [] });
  } catch (error) {
    console.error("Error fetching companies:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function syncCompaniesToDatabase(
  corptoolsCompanies: any[],
  userId: string,
  supabase: any
) {
  for (const ctCompany of corptoolsCompanies) {
    // Check if company exists locally
    const { data: existing } = await supabase
      .from("companies")
      .select("id")
      .eq("corptools_company_id", ctCompany.id)
      .single();

    if (existing) {
      // Update existing
      await supabase
        .from("companies")
        .update({
          name: ctCompany.name,
          status: mapCorpToolsStatus(ctCompany.status),
          last_synced_at: new Date().toISOString(),
        })
        .eq("id", existing.id);
    } else {
      // Insert new
      await supabase
        .from("companies")
        .insert({
          user_id: userId,
          name: ctCompany.name,
          type: ctCompany.entity_type,
          state: ctCompany.jurisdiction,
          status: mapCorpToolsStatus(ctCompany.status),
          corptools_company_id: ctCompany.id,
          corptools_sync_status: "SYNCED",
          last_synced_at: new Date().toISOString(),
        });
    }
  }
}

function mapCorpToolsStatus(status: string): string {
  const statusMap: Record<string, string> = {
    'pending': 'PENDING',
    'in_progress': 'IN_PROGRESS',
    'active': 'ACTIVE',
    'completed': 'ACTIVE',
    'dissolved': 'DISSOLVED',
  };
  return statusMap[status] || 'PENDING';
}
```

### 3. Documents Integration

**File:** `app/api/companies/[id]/documents/route.ts`

```typescript
import { getCorpToolsClient } from "@/lib/corptools/client";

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
    const { data: company } = await supabase
      .from("companies")
      .select("corptools_company_id")
      .eq("id", params.id)
      .single();

    if (!company?.corptools_company_id) {
      return NextResponse.json(
        { error: "Company not found or not synced" },
        { status: 404 }
      );
    }

    const corptools = getCorpToolsClient();
    const response = await corptools.getDocuments({
      company_id: company.corptools_company_id,
    });

    if (!response.success) {
      return NextResponse.json(
        { error: response.error?.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ documents: response.data });
  } catch (error) {
    console.error("Error fetching documents:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
```

---

## Data Synchronization

### Database Schema Updates

**Migration File:** `docs/migrations/add-corptools-fields.sql`

```sql
-- Add Corporate Tools integration fields to companies table
ALTER TABLE companies
ADD COLUMN IF NOT EXISTS corptools_company_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS corptools_order_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS corptools_sync_status VARCHAR(50) DEFAULT 'NOT_SYNCED',
ADD COLUMN IF NOT EXISTS last_synced_at TIMESTAMP WITH TIME ZONE;

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_companies_corptools_id 
ON companies(corptools_company_id);

-- Create sync status enum
DO $$ BEGIN
  CREATE TYPE sync_status AS ENUM ('NOT_SYNCED', 'SYNCING', 'SYNCED', 'SYNC_FAILED');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Update column type if needed
ALTER TABLE companies 
ALTER COLUMN corptools_sync_status TYPE sync_status 
USING corptools_sync_status::sync_status;
```

### Sync Service

**File:** `lib/corptools/sync.ts`

```typescript
import { getCorpToolsClient } from "./client";
import { createClient } from "@/lib/supabase/server";

export async function syncCompanyFromCorpTools(
  corptoolsCompanyId: string,
  userId: string
) {
  const corptools = getCorpToolsClient();
  const supabase = await createClient();

  // Get company from Corporate Tools
  const response = await corptools.getCompany(corptoolsCompanyId);
  
  if (!response.success || !response.data) {
    throw new Error(response.error?.message || "Failed to fetch company");
  }

  const ctCompany = response.data;

  // Find or create local company
  const { data: existing } = await supabase
    .from("companies")
    .select("id")
    .eq("corptools_company_id", corptoolsCompanyId)
    .single();

  const companyData = {
    name: ctCompany.name,
    type: mapEntityType(ctCompany.entity_type),
    state: ctCompany.jurisdiction,
    status: mapCorpToolsStatus(ctCompany.status),
    formation_date: ctCompany.formation_date,
    corptools_company_id: ctCompany.id,
    corptools_sync_status: "SYNCED",
    last_synced_at: new Date().toISOString(),
  };

  if (existing) {
    // Update existing
    const { data, error } = await supabase
      .from("companies")
      .update(companyData)
      .eq("id", existing.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } else {
    // Create new
    const { data, error } = await supabase
      .from("companies")
      .insert({
        ...companyData,
        user_id: userId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}

function mapEntityType(ctType: string): string {
  const typeMap: Record<string, string> = {
    "LLC": "LLC",
    "Corporation": "C_CORP",
    "C-Corp": "C_CORP",
    "S-Corp": "S_CORP",
  };
  return typeMap[ctType] || "LLC";
}

function mapCorpToolsStatus(status: string): string {
  const statusMap: Record<string, string> = {
    "pending": "PENDING",
    "in_progress": "IN_PROGRESS",
    "active": "ACTIVE",
    "completed": "ACTIVE",
    "dissolved": "DISSOLVED",
  };
  return statusMap[status] || "PENDING";
}
```

---

## Webhook Implementation

### Webhook Endpoint

**File:** `app/api/webhooks/corptools/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { syncCompanyFromCorpTools } from "@/lib/corptools/sync";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const signature = request.headers.get("x-corptools-signature");

    // Verify webhook signature (if provided by Corporate Tools)
    if (process.env.CORPTOOLS_WEBHOOK_SECRET && signature) {
      const isValid = verifyWebhookSignature(
        JSON.stringify(body),
        signature,
        process.env.CORPTOOLS_WEBHOOK_SECRET
      );
      
      if (!isValid) {
        return NextResponse.json(
          { error: "Invalid signature" },
          { status: 401 }
        );
      }
    }

    const event = body;
    const supabase = await createClient();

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
  const companyId = event.data?.id;
  if (!companyId) return;

  // Find user associated with this company
  const { data: company } = await supabase
    .from("companies")
    .select("user_id")
    .eq("corptools_company_id", companyId)
    .single();

  if (company) {
    await syncCompanyFromCorpTools(companyId, company.user_id);
    
    // Create notification for user
    await supabase.from("notifications").insert({
      user_id: company.user_id,
      type: "COMPANY_UPDATE",
      title: "Company Status Updated",
      message: `Your company ${event.data?.name} status has been updated.`,
      metadata: { company_id: companyId, event_type: event.type },
    });
  }
}

async function handleDocumentEvent(event: any, supabase: any) {
  const documentId = event.data?.id;
  const companyId = event.data?.company_id;

  if (!documentId || !companyId) return;

  // Find company and user
  const { data: company } = await supabase
    .from("companies")
    .select("user_id")
    .eq("corptools_company_id", companyId)
    .single();

  if (company) {
    // Create notification
    await supabase.from("notifications").insert({
      user_id: company.user_id,
      type: "DOCUMENT_READY",
      title: "Document Ready",
      message: `A new document is available for your company.`,
      metadata: { document_id: documentId, company_id: companyId },
    });
  }
}

async function handleFilingEvent(event: any, supabase: any) {
  // Similar implementation for filing events
  console.log("Filing event:", event);
}

async function handleServiceEvent(event: any, supabase: any) {
  // Similar implementation for service events
  console.log("Service event:", event);
}

async function handlePaymentEvent(event: any, supabase: any) {
  // Similar implementation for payment events
  console.log("Payment event:", event);
}

function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  const hmac = crypto.createHmac("sha256", secret);
  const digest = hmac.update(payload).digest("hex");
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  );
}
```

### Register Webhook with Corporate Tools

After deploying your webhook endpoint, register it with Corporate Tools:

```typescript
// One-time setup script: scripts/register-webhook.ts
import { getCorpToolsClient } from "@/lib/corptools/client";

async function registerWebhook() {
  const client = getCorpToolsClient();
  
  const response = await client.request('POST', '/callbacks', {
    url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/corptools`,
    events: [
      "company.created",
      "company.updated",
      "document.completed",
      "filing.submitted",
      "filing.approved",
      "filing.rejected",
      "service.renewed",
      "payment.completed",
    ],
    active: true,
  });

  console.log("Webhook registered:", response);
}
```

---

## Testing Strategy

### 1. Unit Tests

**File:** `__tests__/lib/corptools/client.test.ts`

```typescript
import { getCorpToolsClient } from "@/lib/corptools/client";

describe("CorpToolsClient", () => {
  it("should generate valid JWT token", async () => {
    const client = getCorpToolsClient();
    // Test token generation
  });

  it("should handle API errors gracefully", async () => {
    // Test error handling
  });
});
```

### 2. Integration Tests

Test the full flow:
1. Create company via API
2. Verify sync to database
3. Test webhook handling
4. Verify document retrieval

### 3. Sandbox Environment

Use Corporate Tools sandbox/test environment for development:
- Set `CORPTOOLS_API_URL` to sandbox URL
- Test all workflows before production

---

## Error Handling

### Error Types

1. **Authentication Errors** (401)
   - Token expired → Auto-refresh
   - Invalid credentials → Log and alert

2. **Validation Errors** (400, 422)
   - Return user-friendly messages
   - Log for debugging

3. **Rate Limiting** (429)
   - Implement exponential backoff
   - Queue requests if needed

4. **Server Errors** (500)
   - Retry with exponential backoff
   - Fallback to cached data if available

### Error Handler Utility

**File:** `lib/corptools/errors.ts`

```typescript
export class CorpToolsError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = "CorpToolsError";
  }
}

export function handleCorpToolsError(error: any): CorpToolsError {
  if (error.response?.data?.error) {
    const apiError = error.response.data.error;
    return new CorpToolsError(
      apiError.code,
      apiError.message,
      apiError.details
    );
  }

  return new CorpToolsError(
    "UNKNOWN_ERROR",
    error.message || "An unknown error occurred"
  );
}
```

---

## Migration Plan

### Phase 1: Setup (Week 1)
- [ ] Install dependencies
- [ ] Set up environment variables
- [ ] Create API client library
- [ ] Create basic proxy routes
- [ ] Test authentication

### Phase 2: Core Integration (Week 2)
- [ ] Integrate formation flow
- [ ] Implement company sync
- [ ] Update companies list endpoint
- [ ] Test company creation end-to-end

### Phase 3: Advanced Features (Week 3)
- [ ] Implement document retrieval
- [ ] Add compliance events
- [ ] Integrate registered agent services
- [ ] Update shopping cart flow

### Phase 4: Webhooks & Sync (Week 4)
- [ ] Implement webhook handlers
- [ ] Set up background sync jobs
- [ ] Add notification system
- [ ] Test async event handling

### Phase 5: Production (Week 5)
- [ ] Deploy to staging
- [ ] Load testing
- [ ] Security audit
- [ ] Production deployment
- [ ] Monitor and optimize

---

## Best Practices

### Security
1. **Never expose API credentials in frontend**
2. **Always use backend proxy routes**
3. **Validate webhook signatures**
4. **Implement rate limiting**
5. **Log all API calls for audit**

### Performance
1. **Cache frequently accessed data** (jurisdictions, entity types)
2. **Use pagination for large datasets**
3. **Implement request timeouts**
4. **Background sync for non-critical updates**

### Reliability
1. **Implement retry logic with exponential backoff**
2. **Handle partial failures gracefully**
3. **Maintain local data as fallback**
4. **Monitor API health**

### User Experience
1. **Show loading states during API calls**
2. **Provide clear error messages**
3. **Sync data in background when possible**
4. **Notify users of important updates**

---

## Troubleshooting

### Common Issues

1. **Token Expiration**
   - Solution: Token auto-refresh is implemented in client

2. **Sync Failures**
   - Check `corptools_sync_status` in database
   - Review error logs
   - Manually trigger sync if needed

3. **Webhook Not Receiving Events**
   - Verify webhook URL is accessible
   - Check webhook registration in Corporate Tools portal
   - Review webhook logs

4. **Rate Limiting**
   - Implement request queuing
   - Cache responses when possible
   - Contact Corporate Tools for higher limits

---

## Support & Resources

- **Corporate Tools API Docs**: See `docs/register_agent_INFO.md`
- **API Support**: api@corporatetools.com
- **Portal**: https://portal.corporatetools.com
- **JWT Documentation**: https://jwt.io/

---

## Next Steps

1. Review and understand this documentation
2. Set up Corporate Tools API credentials
3. Install required dependencies
4. Start with Phase 1 implementation
5. Test thoroughly in sandbox environment
6. Deploy incrementally following migration plan

---

**Last Updated:** November 26, 2025  
**Documentation Version:** 1.0

