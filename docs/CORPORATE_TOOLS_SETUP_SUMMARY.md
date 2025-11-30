# Corporate Tools API Setup - Summary

## Overview

This document provides a high-level summary of the Corporate Tools API integration setup for your website. For detailed implementation guides, refer to the other documentation files.

---

## Documentation Files

1. **CORPORATE_TOOLS_API_INTEGRATION.md** - Complete integration guide with code examples
2. **CORPORATE_TOOLS_QUICK_REFERENCE.md** - Quick reference for common operations
3. **CORPORATE_TOOLS_IMPLEMENTATION_CHECKLIST.md** - Step-by-step implementation checklist
4. **register_agent_INFO.md** - Original Corporate Tools API documentation

---

## What is Corporate Tools API?

Corporate Tools API is an external service that provides:
- **Company Formation** - Create LLCs, Corporations, etc.
- **Registered Agent Services** - Professional registered agent services
- **Compliance Management** - Track and manage compliance events
- **Document Management** - Generate and retrieve company documents
- **Filing Services** - Submit filings to state authorities

---

## Integration Architecture

```
Your Website (Next.js)
    ↓
Next.js API Routes (Proxy Layer)
    ↓
Corporate Tools API Client Library
    ↓
Corporate Tools External API
    ↓
Webhooks → Your Website
```

**Key Points:**
- All API calls go through your Next.js backend (never from frontend)
- Data is synchronized between Corporate Tools and your Supabase database
- Webhooks notify your system of async events (document ready, status changes, etc.)

---

## Quick Start (5 Steps)

### 1. Get API Credentials
- Log into Corporate Tools portal
- Navigate to Account Settings → API Management
- Generate API key pair

### 2. Add Environment Variables
```env
CORPTOOLS_ACCESS_KEY=your_access_key
CORPTOOLS_SECRET_KEY=your_secret_key
CORPTOOLS_API_URL=https://api.corporatetools.com
```

### 3. Install Dependencies
```bash
npm install jsonwebtoken axios @types/jsonwebtoken
```

### 4. Create API Client
- Copy the client library from `CORPORATE_TOOLS_API_INTEGRATION.md`
- Create `lib/corptools/client.ts`

### 5. Test Connection
- Use the test endpoint to verify credentials work
- Start with sandbox environment

---

## Integration Points

### 1. Formation Flow
**Current:** Creates company in local database only  
**After Integration:** Creates company via Corporate Tools API, syncs to database

**Files to Update:**
- `app/api/formation/create/route.ts`
- `components/companies/FormationWizard.tsx`

### 2. Companies Management
**Current:** Lists companies from local database  
**After Integration:** Syncs with Corporate Tools, shows real-time status

**Files to Update:**
- `app/api/companies/route.ts`
- `components/companies/CompanyList.tsx`

### 3. Documents
**Current:** Manual document upload  
**After Integration:** Retrieves documents from Corporate Tools API

**Files to Create:**
- `app/api/companies/[id]/documents/route.ts`
- Update `components/companies/DocumentsList.tsx`

### 4. Registered Agent Services
**Current:** Not implemented  
**After Integration:** Full registered agent service management

**Files to Create:**
- Registered agent selection in formation flow
- Service management UI

---

## Data Flow Examples

### Creating a Company

```
User fills formation form
    ↓
POST /api/formation/create
    ↓
Corporate Tools API: Create Company
    ↓
Corporate Tools returns company ID
    ↓
Save to Supabase with corptools_company_id
    ↓
Return success to user
```

### Syncing Company Status

```
Corporate Tools processes company
    ↓
Webhook: company.updated
    ↓
POST /api/webhooks/corptools
    ↓
Fetch latest data from Corporate Tools
    ↓
Update Supabase database
    ↓
Create notification for user
```

### Retrieving Documents

```
User requests documents
    ↓
GET /api/companies/[id]/documents
    ↓
Corporate Tools API: Get Documents
    ↓
Return document list
    ↓
User clicks download
    ↓
GET /api/corptools/documents/[id]/download
    ↓
Stream file to user
```

---

## Key Features to Implement

### Phase 1: Core Integration
- ✅ API client library
- ✅ Company creation via API
- ✅ Basic data synchronization

### Phase 2: Enhanced Features
- ✅ Document retrieval
- ✅ Registered agent services
- ✅ Compliance events tracking

### Phase 3: Advanced Features
- ✅ Webhook handling
- ✅ Background sync jobs
- ✅ Real-time notifications

---

## Database Changes Required

Add these fields to `companies` table:
- `corptools_company_id` - External company ID
- `corptools_order_id` - Order tracking ID
- `corptools_sync_status` - Sync state (NOT_SYNCED, SYNCING, SYNCED, SYNC_FAILED)
- `last_synced_at` - Last sync timestamp

See `CORPORATE_TOOLS_API_INTEGRATION.md` for migration SQL.

---

## Security Considerations

1. **Never expose API credentials**
   - ✅ Store in environment variables only
   - ✅ Never send to frontend
   - ✅ Use backend proxy routes

2. **Webhook Security**
   - ✅ Verify webhook signatures
   - ✅ Validate event data
   - ✅ Log all webhook events

3. **Error Handling**
   - ✅ Don't expose internal errors to users
   - ✅ Log errors for debugging
   - ✅ Implement retry logic

---

## Testing Strategy

### Development
- Use Corporate Tools sandbox environment
- Test all API endpoints
- Verify data synchronization
- Test error scenarios

### Staging
- Test with production-like data
- Load testing
- Webhook testing
- End-to-end user flows

### Production
- Monitor API usage
- Track error rates
- Monitor sync status
- User acceptance testing

---

## Common Use Cases

### Use Case 1: Form New LLC with Registered Agent
1. User selects jurisdiction (Delaware)
2. User selects entity type (LLC)
3. User enters company details
4. User selects registered agent service
5. System creates company via Corporate Tools API
6. System processes payment
7. Company is created and synced to database

### Use Case 2: Download Company Documents
1. User navigates to company details
2. System fetches documents from Corporate Tools
3. User sees list of available documents
4. User clicks download
5. System streams document from Corporate Tools

### Use Case 3: Handle Compliance Event
1. Corporate Tools detects annual report due
2. Webhook notifies your system
3. System creates notification for user
4. User sees compliance event in dashboard
5. User can file annual report through system

---

## Support & Resources

### Documentation
- **Integration Guide**: `docs/CORPORATE_TOOLS_API_INTEGRATION.md`
- **Quick Reference**: `docs/CORPORATE_TOOLS_QUICK_REFERENCE.md`
- **Checklist**: `docs/CORPORATE_TOOLS_IMPLEMENTATION_CHECKLIST.md`
- **API Reference**: `docs/register_agent_INFO.md`

### External Resources
- **Corporate Tools Portal**: https://portal.corporatetools.com
- **API Support**: api@corporatetools.com
- **JWT Documentation**: https://jwt.io/

---

## Next Steps

1. **Read the Integration Guide**
   - Start with `CORPORATE_TOOLS_API_INTEGRATION.md`
   - Understand the architecture and patterns

2. **Set Up Development Environment**
   - Get API credentials
   - Add environment variables
   - Install dependencies

3. **Follow the Implementation Checklist**
   - Use `CORPORATE_TOOLS_IMPLEMENTATION_CHECKLIST.md`
   - Work through phases systematically
   - Test each phase before moving on

4. **Start with Core Features**
   - Implement API client library
   - Integrate company creation
   - Test end-to-end flow

5. **Expand Gradually**
   - Add document retrieval
   - Implement webhooks
   - Add advanced features

---

## Questions?

If you have questions or need clarification:
1. Review the detailed documentation files
2. Check the Corporate Tools API reference (`register_agent_INFO.md`)
3. Contact Corporate Tools support: api@corporatetools.com

---

**Last Updated:** November 26, 2025  
**Status:** Ready for Implementation

