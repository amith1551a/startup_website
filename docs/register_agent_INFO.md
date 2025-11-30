# Corporate Tools API - Complete Documentation

## Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [API Base URL](#api-base-url)
4. [Common Patterns](#common-patterns)
5. [Implementation Guides](#implementation-guides)
6. [Endpoints Reference](#endpoints-reference)
7. [Error Handling](#error-handling)
8. [Best Practices](#best-practices)

---

## Overview

The Corporate Tools API provides a REST-like interface for managing company formations, registered agent services, compliance events, filings, and related business entity management tasks.

**Key Features:**
- Company formation and management
- Registered agent service management
- Document retrieval and management
- Filing submissions and tracking
- Compliance event monitoring
- Payment processing
- Shopping cart functionality
- Webhook callbacks for async operations

---

## Authentication

### JWT Token Authentication

All API requests must be authenticated using JWT (JSON Web Token) with your API credentials.

**Required Credentials:**
- `ACCESS_KEY` - Your API access key
- `SECRET_KEY` - Your API secret key

**Token Generation:**
```javascript
const jwt = require('jsonwebtoken');

function generateToken() {
  const payload = {
    access_key: process.env.ACCESS_KEY,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (60 * 60) // 1 hour
  };
  
  return jwt.sign(payload, process.env.SECRET_KEY);
}
```

**Authorization Header:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Getting API Credentials:**
1. Log into your Corporate Tools portal
2. Navigate to Account Settings → API Management
3. Select "API Keys" from the left panel
4. Generate new API key pair

---

## API Base URL

```
https://api.corporatetools.com
```

All endpoints are relative to this base URL.

---

## Common Patterns

### Request Headers
```
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>
```

### Response Format
```json
{
  "success": true,
  "data": { ... },
  "message": "Success message",
  "errors": []
}
```

### Pagination
Many list endpoints support pagination:
```
GET /endpoint?page=1&per_page=25
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description"
  }
}
```

---

## Implementation Guides

### 1. Adding Company with Registered Agent Service

**Workflow:**
1. Check available jurisdictions
2. Select registered agent product
3. Add company to shopping cart
4. Add registered agent service to cart
5. Checkout and process payment
6. Monitor order status

**Key Steps:**

```javascript
// Step 1: Get available jurisdictions
GET /jurisdictions

// Step 2: Get registered agent products for jurisdiction
GET /registered-agent-products?jurisdiction_id={id}

// Step 3: Add company to cart
POST /shopping-cart/items
{
  "product_type": "company_formation",
  "jurisdiction_id": "...",
  "company_name": "Example Corp",
  "entity_type": "LLC",
  // ... additional company details
}

// Step 4: Add RA service to cart
POST /shopping-cart/items
{
  "product_type": "registered_agent",
  "company_id": "...",
  "registered_agent_product_id": "...",
  "term_length": 12 // months
}

// Step 5: Checkout
POST /shopping-cart/checkout
{
  "payment_method_id": "..."
}
```

### 2. Registered Agent Service with Formation

**Combined Formation + RA Service:**

```javascript
POST /companies
{
  "jurisdiction_id": "...",
  "company_name": "Example Corp",
  "entity_type": "LLC",
  "formation_details": {
    // Formation specifics
  },
  "registered_agent_service": {
    "product_id": "...",
    "term_months": 12,
    "address": {
      // RA address details
    }
  },
  "payment_method_id": "..."
}
```

### 3. Retrieving Documents

**Document Retrieval Workflow:**

```javascript
// Get all documents for a company
GET /companies/{company_id}/documents

// Get specific document
GET /documents/{document_id}

// Download document
GET /documents/{document_id}/download

// Filter documents by status
GET /documents?status=completed&company_id={id}
```

**Document Statuses:**
- `pending` - Document being prepared
- `completed` - Document ready
- `filed` - Document filed with state
- `rejected` - Filing rejected

### 4. Order Items Requiring Attention

**Monitoring Orders:**

```javascript
// Get orders requiring attention
GET /order-items?status=requires_attention

// Get specific order details
GET /order-items/{order_item_id}

// Update order item
PUT /order-items/{order_item_id}
{
  "status": "in_progress",
  "notes": "Updated information"
}

// Common attention reasons:
// - Additional information needed
// - Payment required
// - Document signature required
// - Clarification needed
```

### 5. Services Requiring Attention

**Service Management:**

```javascript
// Get services needing action
GET /services?requires_attention=true

// Get service details
GET /services/{service_id}

// Update service
PUT /services/{service_id}
{
  "action": "renew",
  "payment_method_id": "..."
}

// Service types:
// - Registered agent renewals
// - Annual report filings
// - Compliance events
// - Document updates
```

### 6. Signed Forms

**Form Signing Workflow:**

```javascript
// Get forms requiring signature
GET /signed-forms?status=pending

// Get specific form
GET /signed-forms/{form_id}

// Upload signed form
POST /signed-forms/{form_id}/upload
{
  "document": "base64_encoded_pdf",
  "signature_date": "2025-11-26"
}

// Submit form electronically (if supported)
POST /signed-forms/{form_id}/sign
{
  "signature": "electronic_signature_data",
  "signer_name": "John Doe",
  "signer_email": "john@example.com"
}
```

---

## Endpoints Reference

### Account Endpoints

#### Get Account Information
```
GET /account
```

**Response:**
```json
{
  "id": "account_123",
  "name": "Company Name",
  "email": "account@example.com",
  "balance": 1000.00,
  "status": "active"
}
```

#### Update Account
```
PUT /account
{
  "name": "New Company Name",
  "email": "new@example.com"
}
```

---

### Callback Endpoints

#### List Callbacks
```
GET /callbacks
```

#### Create Callback
```
POST /callbacks
{
  "url": "https://your-site.com/webhook",
  "events": ["company.created", "document.completed"],
  "active": true
}
```

#### Update Callback
```
PUT /callbacks/{callback_id}
{
  "active": false
}
```

#### Delete Callback
```
DELETE /callbacks/{callback_id}
```

**Webhook Events:**
- `company.created`
- `company.updated`
- `document.completed`
- `filing.submitted`
- `filing.approved`
- `filing.rejected`
- `service.renewed`
- `payment.completed`

---

### Companies Endpoints

#### List Companies
```
GET /companies?page=1&per_page=25
```

**Query Parameters:**
- `page` - Page number
- `per_page` - Items per page (max 100)
- `status` - Filter by status
- `jurisdiction_id` - Filter by jurisdiction
- `search` - Search by company name

#### Get Company
```
GET /companies/{company_id}
```

**Response:**
```json
{
  "id": "comp_123",
  "name": "Example Corp LLC",
  "jurisdiction": "Delaware",
  "entity_type": "LLC",
  "status": "active",
  "formation_date": "2025-01-15",
  "registered_agent": {
    "name": "RA Service",
    "address": "..."
  },
  "contacts": [...],
  "filing_details": {...}
}
```

#### Create Company
```
POST /companies
{
  "jurisdiction_id": "DE",
  "company_name": "Example Corp",
  "entity_type": "LLC",
  "formation_type": "domestic",
  "registered_agent": {
    "use_service": true,
    "product_id": "ra_prod_123"
  },
  "management_structure": "member_managed",
  "members": [
    {
      "name": "John Doe",
      "email": "john@example.com",
      "ownership_percentage": 100
    }
  ],
  "business_purpose": "General business purposes",
  "payment_method_id": "pm_123"
}
```

#### Update Company
```
PUT /companies/{company_id}
{
  "name": "New Company Name",
  "contacts": [...]
}
```

#### Delete Company
```
DELETE /companies/{company_id}
```

---

### Compliance Events Endpoints

#### List Compliance Events
```
GET /compliance-events?company_id={id}
```

**Response:**
```json
{
  "events": [
    {
      "id": "event_123",
      "company_id": "comp_123",
      "event_type": "annual_report",
      "due_date": "2025-03-31",
      "status": "pending",
      "description": "Annual Report Due"
    }
  ]
}
```

#### Get Compliance Event
```
GET /compliance-events/{event_id}
```

#### Complete Compliance Event
```
POST /compliance-events/{event_id}/complete
{
  "completion_date": "2025-11-26",
  "notes": "Filed successfully"
}
```

---

### Documents Endpoints

#### List Documents
```
GET /documents?company_id={id}&status=completed
```

**Query Parameters:**
- `company_id` - Filter by company
- `status` - Filter by status
- `document_type` - Filter by type
- `date_from` - Start date
- `date_to` - End date

#### Get Document
```
GET /documents/{document_id}
```

**Response:**
```json
{
  "id": "doc_123",
  "company_id": "comp_123",
  "document_type": "articles_of_organization",
  "status": "completed",
  "file_name": "articles.pdf",
  "created_at": "2025-11-26T10:00:00Z",
  "download_url": "/documents/doc_123/download"
}
```

#### Download Document
```
GET /documents/{document_id}/download
```

Returns PDF or document file.

#### Upload Document
```
POST /documents
{
  "company_id": "comp_123",
  "document_type": "signed_form",
  "file": "base64_encoded_content",
  "file_name": "signed_form.pdf"
}
```

---

### Filing Methods Endpoints

#### List Filing Methods
```
GET /filing-methods?jurisdiction_id={id}
```

**Response:**
```json
{
  "filing_methods": [
    {
      "id": "method_123",
      "name": "Standard Filing",
      "processing_time": "7-10 business days",
      "price": 150.00
    },
    {
      "id": "method_124",
      "name": "Expedited Filing",
      "processing_time": "1-2 business days",
      "price": 350.00
    }
  ]
}
```

---

### Filing Products Endpoints

#### List Filing Products
```
GET /filing-products?jurisdiction_id={id}
```

#### Get Filing Product
```
GET /filing-products/{product_id}
```

**Response:**
```json
{
  "id": "prod_123",
  "name": "LLC Formation",
  "jurisdiction": "Delaware",
  "price": 299.00,
  "description": "Form a Delaware LLC",
  "required_fields": [...]
}
```

---

### Invoices Endpoints

#### List Invoices
```
GET /invoices?status=unpaid
```

#### Get Invoice
```
GET /invoices/{invoice_id}
```

**Response:**
```json
{
  "id": "inv_123",
  "amount": 500.00,
  "status": "unpaid",
  "due_date": "2025-12-01",
  "line_items": [
    {
      "description": "LLC Formation",
      "amount": 299.00
    },
    {
      "description": "Registered Agent (12 months)",
      "amount": 201.00
    }
  ]
}
```

#### Pay Invoice
```
POST /invoices/{invoice_id}/pay
{
  "payment_method_id": "pm_123"
}
```

---

### Order Items Endpoints

#### List Order Items
```
GET /order-items?status=requires_attention
```

#### Get Order Item
```
GET /order-items/{order_item_id}
```

**Response:**
```json
{
  "id": "order_123",
  "company_id": "comp_123",
  "product_name": "LLC Formation",
  "status": "requires_attention",
  "attention_reason": "Additional information needed",
  "attention_details": "Please provide EIN",
  "created_at": "2025-11-26T10:00:00Z"
}
```

#### Update Order Item
```
PUT /order-items/{order_item_id}
{
  "status": "in_progress",
  "additional_info": {
    "ein": "12-3456789"
  }
}
```

---

### Payment Methods Endpoints

#### List Payment Methods
```
GET /payment-methods
```

#### Add Payment Method
```
POST /payment-methods
{
  "type": "credit_card",
  "card_number": "4111111111111111",
  "exp_month": "12",
  "exp_year": "2028",
  "cvv": "123",
  "billing_address": {...}
}
```

#### Delete Payment Method
```
DELETE /payment-methods/{payment_method_id}
```

---

### Registered Agent Products Endpoints

#### List RA Products
```
GET /registered-agent-products?jurisdiction_id={id}
```

**Response:**
```json
{
  "products": [
    {
      "id": "ra_123",
      "jurisdiction": "Delaware",
      "annual_price": 199.00,
      "features": [
        "Mail forwarding",
        "Document scanning",
        "Compliance alerts"
      ]
    }
  ]
}
```

#### Get RA Product
```
GET /registered-agent-products/{product_id}
```

---

### Resources Endpoints

#### Get Jurisdictions
```
GET /resources/jurisdictions
```

**Response:**
```json
{
  "jurisdictions": [
    {
      "id": "DE",
      "name": "Delaware",
      "entity_types": ["LLC", "Corporation", "LP"],
      "formation_time": "7-10 days"
    }
  ]
}
```

#### Get Entity Types
```
GET /resources/entity-types?jurisdiction_id={id}
```

#### Get State Filing Fees
```
GET /resources/filing-fees?jurisdiction_id={id}
```

---

### Services Endpoints

#### List Services
```
GET /services?company_id={id}&requires_attention=true
```

#### Get Service
```
GET /services/{service_id}
```

**Response:**
```json
{
  "id": "svc_123",
  "company_id": "comp_123",
  "service_type": "registered_agent",
  "status": "active",
  "renewal_date": "2026-01-15",
  "requires_attention": false,
  "auto_renew": true
}
```

#### Update Service
```
PUT /services/{service_id}
{
  "auto_renew": true
}
```

#### Renew Service
```
POST /services/{service_id}/renew
{
  "term_months": 12,
  "payment_method_id": "pm_123"
}
```

---

### Shopping Cart Endpoints

#### Get Cart
```
GET /shopping-cart
```

**Response:**
```json
{
  "items": [
    {
      "id": "cart_item_123",
      "product_type": "company_formation",
      "product_name": "Delaware LLC Formation",
      "price": 299.00
    }
  ],
  "subtotal": 299.00,
  "tax": 0.00,
  "total": 299.00
}
```

#### Add to Cart
```
POST /shopping-cart/items
{
  "product_type": "company_formation",
  "product_id": "prod_123",
  "quantity": 1,
  "details": {...}
}
```

#### Update Cart Item
```
PUT /shopping-cart/items/{cart_item_id}
{
  "quantity": 2
}
```

#### Remove from Cart
```
DELETE /shopping-cart/items/{cart_item_id}
```

#### Checkout
```
POST /shopping-cart/checkout
{
  "payment_method_id": "pm_123",
  "billing_address": {...}
}
```

**Response:**
```json
{
  "order_id": "order_123",
  "status": "processing",
  "total": 299.00,
  "items": [...]
}
```

#### Clear Cart
```
DELETE /shopping-cart
```

---

### Signed Forms Endpoints

#### List Signed Forms
```
GET /signed-forms?status=pending
```

#### Get Signed Form
```
GET /signed-forms/{form_id}
```

**Response:**
```json
{
  "id": "form_123",
  "company_id": "comp_123",
  "form_type": "operating_agreement",
  "status": "pending_signature",
  "required_signatures": [
    {
      "signer_name": "John Doe",
      "signer_email": "john@example.com",
      "signed": false
    }
  ],
  "form_url": "/signed-forms/form_123/view"
}
```

#### Upload Signed Form
```
POST /signed-forms/{form_id}/upload
{
  "document": "base64_encoded_pdf",
  "signature_date": "2025-11-26"
}
```

#### Request Signature
```
POST /signed-forms/{form_id}/request-signature
{
  "signer_email": "john@example.com",
  "signer_name": "John Doe"
}
```

---

### Simple Products Endpoints

#### List Simple Products
```
GET /simple-products?category={category}
```

#### Get Simple Product
```
GET /simple-products/{product_id}
```

#### Purchase Simple Product
```
POST /simple-products/{product_id}/purchase
{
  "company_id": "comp_123",
  "payment_method_id": "pm_123"
}
```

---

### Websites Endpoints

#### List Company Websites
```
GET /websites?company_id={id}
```

#### Create Website Record
```
POST /websites
{
  "company_id": "comp_123",
  "url": "https://example.com",
  "description": "Company website"
}
```

#### Update Website
```
PUT /websites/{website_id}
{
  "url": "https://newdomain.com"
}
```

#### Delete Website
```
DELETE /websites/{website_id}
```

---

## Error Handling

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `429` - Rate Limited
- `500` - Server Error

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "company_name": ["Company name is required"],
      "jurisdiction_id": ["Invalid jurisdiction"]
    }
  }
}
```

### Common Error Codes
- `AUTHENTICATION_FAILED` - Invalid or expired JWT token
- `VALIDATION_ERROR` - Request validation failed
- `RESOURCE_NOT_FOUND` - Requested resource doesn't exist
- `INSUFFICIENT_FUNDS` - Account balance too low
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `DUPLICATE_ENTRY` - Resource already exists
- `PAYMENT_FAILED` - Payment processing error

---

## Best Practices

### Security
1. **Never expose credentials in frontend code**
2. **Use environment variables for sensitive data**
3. **Implement backend API proxy layer**
4. **Validate all input data**
5. **Use HTTPS only**
6. **Implement rate limiting**
7. **Log requests for audit trail**

### Performance
1. **Cache frequently accessed data** (jurisdictions, product lists)
2. **Use pagination for large datasets**
3. **Implement request timeouts**
4. **Handle retries with exponential backoff**

### Error Handling
1. **Always check response status**
2. **Handle all error cases gracefully**
3. **Provide user-friendly error messages**
4. **Log errors for debugging**
5. **Implement retry logic for transient failures**

### Development Workflow
1. **Use test/sandbox environment first**
2. **Test all critical paths**
3. **Implement webhook handlers for async operations**
4. **Monitor API usage and limits**
5. **Keep API documentation handy**

### Example Backend Implementation (Node.js/Express)

```javascript
const express = require('express');
const jwt = require('jsonwebtoken');
const axios = require('axios');

const app = express();
app.use(express.json());

// Environment variables
const ACCESS_KEY = process.env.CORPTOOLS_ACCESS_KEY;
const SECRET_KEY = process.env.CORPTOOLS_SECRET_KEY;
const API_URL = 'https://api.corporatetools.com';

// Generate JWT token
function generateToken() {
  return jwt.sign(
    {
      access_key: ACCESS_KEY,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600
    },
    SECRET_KEY
  );
}

// API client wrapper
async function callCorpToolsAPI(endpoint, method = 'GET', data = null) {
  try {
    const token = generateToken();
    
    const response = await axios({
      method,
      url: `${API_URL}${endpoint}`,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      data
    });
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
}

// Example endpoint: Create company
app.post('/api/companies', async (req, res) => {
  try {
    const result = await callCorpToolsAPI('/companies', 'POST', req.body);
    res.json(result);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.response?.data || { message: 'Internal server error' }
    });
  }
});

// Example endpoint: Get companies
app.get('/api/companies', async (req, res) => {
  try {
    const result = await callCorpToolsAPI('/companies');
    res.json(result);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.response?.data || { message: 'Internal server error' }
    });
  }
});

// Webhook handler
app.post('/webhooks/corptools', (req, res) => {
  const event = req.body;
  
  console.log('Webhook received:', event.type);
  
  // Handle different event types
  switch(event.type) {
    case 'company.created':
      // Handle company creation
      break;
    case 'document.completed':
      // Handle document completion
      break;
    // ... more event handlers
  }
  
  res.json({ received: true });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

---

## Support & Resources

- **API Support:** api@corporatetools.com
- **GitHub Examples:** https://github.com/corptools-api/examples
- **JWT Documentation:** https://jwt.io/
- **Portal:** https://portal.corporatetools.com

---

## Quick Start Checklist

- [ ] Obtain API credentials from portal
- [ ] Set up environment variables
- [ ] Install JWT library
- [ ] Implement token generation
- [ ] Create backend API proxy
- [ ] Test authentication
- [ ] Implement basic endpoints
- [ ] Set up webhook handlers
- [ ] Test in sandbox environment
- [ ] Implement error handling
- [ ] Add logging and monitoring
- [ ] Deploy to production

---

## Appendix: Common Use Cases

### Use Case 1: Form a New LLC with Registered Agent

```javascript
// 1. Get available jurisdictions
const jurisdictions = await callAPI('/resources/jurisdictions');

// 2. Get RA products for chosen jurisdiction
const raProducts = await callAPI(`/registered-agent-products?jurisdiction_id=DE`);

// 3. Create company with RA service
const company = await callAPI('/companies', 'POST', {
  jurisdiction_id: 'DE',
  company_name: 'My New LLC',
  entity_type: 'LLC',
  registered_agent: {
    use_service: true,
    product_id: raProducts.products[0].id
  },
  members: [...],
  payment_method_id: 'pm_123'
});

// 4. Monitor status
const status = await callAPI(`/companies/${company.id}`);
```

### Use Case 2: File Annual Report

```javascript
// 1. Get compliance events
const events = await callAPI(`/compliance-events?company_id=${companyId}`);

// 2. Find annual report event
const annualReport = events.events.find(e => e.event_type === 'annual_report');

// 3. Add to cart and checkout
await callAPI('/shopping-cart/items', 'POST', {
  product_type: 'annual_report',
  company_id: companyId,
  compliance_event_id: annualReport.id
});

await callAPI('/shopping-cart/checkout', 'POST', {
  payment_method_id: 'pm_123'
});
```

### Use Case 3: Download All Company Documents

```javascript
const documents = await callAPI(`/documents?company_id=${companyId}`);

for (const doc of documents.documents) {
  const file = await callAPI(`/documents/${doc.id}/download`);
  // Save file locally
  fs.writeFileSync(`${doc.file_name}`, file);
}
```

---

**Last Updated:** November 26, 2025
**API Version:** v1
**Documentation Version:** 1.0