# Corporate Tools API - Quick Reference

## Quick Setup Checklist

- [ ] Get API credentials from Corporate Tools portal
- [ ] Add environment variables to `.env.local`
- [ ] Install dependencies: `npm install jsonwebtoken axios @types/jsonwebtoken`
- [ ] Create `lib/corptools/client.ts` (copy from integration guide)
- [ ] Create API proxy routes in `app/api/corptools/`
- [ ] Update database schema with Corporate Tools fields
- [ ] Register webhook endpoint
- [ ] Test in sandbox environment

---

## Environment Variables

```env
CORPTOOLS_ACCESS_KEY=9526d5ce91ec521e97b83b925fb8e70ffea6370487f8def975cc546625decb91fd9d47bd1230c65e
CORPTOOLS_SECRET_KEY=346afacd80fc237e42cc371a9701b462ca98d395d51e462d81f1cdf245cdb9f7d23e4d99c85344b1
CORPTOOLS_API_URL=https://api.corporatetools.com
CORPTOOLS_WEBHOOK_SECRET=your_webhook_secret
```

---

## Common API Calls

### Get Jurisdictions
```typescript
const client = getCorpToolsClient();
const response = await client.getJurisdictions();
```

### Get Registered Agent Products
```typescript
const response = await client.getRegisteredAgentProducts('DE');
```

### Create Company
```typescript
const response = await client.createCompany({
  jurisdiction_id: 'DE',
  company_name: 'My Company LLC',
  entity_type: 'LLC',
  registered_agent: {
    use_service: true,
    product_id: 'ra_123'
  },
  members: [{
    name: 'John Doe',
    email: 'john@example.com',
    ownership_percentage: 100
  }],
  payment_method_id: 'pm_123'
});
```

### Get Company Documents
```typescript
const response = await client.getDocuments({
  company_id: 'comp_123',
  status: 'completed'
});
```

### Get Compliance Events
```typescript
const response = await client.getComplianceEvents('comp_123');
```

---

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Success message"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": { ... }
  }
}
```

---

## Status Mapping

### Company Status
- `pending` → `PENDING`
- `in_progress` → `IN_PROGRESS`
- `active` → `ACTIVE`
- `completed` → `ACTIVE`
- `dissolved` → `DISSOLVED`

### Entity Type
- `LLC` → `LLC`
- `Corporation` / `C-Corp` → `C_CORP`
- `S-Corp` → `S_CORP`

---

## Webhook Events

- `company.created` - New company created
- `company.updated` - Company information updated
- `document.completed` - Document ready for download
- `filing.submitted` - Filing submitted to state
- `filing.approved` - Filing approved
- `filing.rejected` - Filing rejected
- `service.renewed` - Service renewed
- `payment.completed` - Payment processed

---

## Error Codes

- `AUTHENTICATION_FAILED` - Invalid/expired token
- `VALIDATION_ERROR` - Request validation failed
- `RESOURCE_NOT_FOUND` - Resource doesn't exist
- `INSUFFICIENT_FUNDS` - Account balance too low
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `DUPLICATE_ENTRY` - Resource already exists
- `PAYMENT_FAILED` - Payment processing error

---

## File Structure

```
lib/
  corptools/
    client.ts          # API client library
    sync.ts            # Data synchronization
    errors.ts          # Error handling

app/
  api/
    corptools/
      companies/
        route.ts       # Companies proxy
      documents/
        route.ts       # Documents proxy
      jurisdictions/
        route.ts       # Jurisdictions proxy
    webhooks/
      corptools/
        route.ts       # Webhook handler
```

---

## Testing Endpoints

### Test Token Generation
```typescript
const client = getCorpToolsClient();
// Token is auto-generated on first request
```

### Test Company Creation
```bash
curl -X POST http://localhost:3000/api/corptools/companies \
  -H "Content-Type: application/json" \
  -d '{
    "jurisdiction_id": "DE",
    "company_name": "Test Company",
    "entity_type": "LLC"
  }'
```

---

## Support

- **Full Documentation**: See `docs/CORPORATE_TOOLS_API_INTEGRATION.md`
- **API Reference**: See `docs/register_agent_INFO.md`
- **Support Email**: api@corporatetools.com

