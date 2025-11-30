# API Documentation

This document describes all API endpoints available in the Business Platform.

## Base URL

- Development: `http://localhost:3000/api`
- Production: `https://yourdomain.com/api`

## Authentication

Most endpoints require authentication via NextAuth.js session. Include the session cookie in requests.

Admin endpoints require `ADMIN` role. Some endpoints are accessible to specific roles (e.g., `IT_ADMIN` for ticket management).

## Rate Limiting

API endpoints are rate-limited:
- General API: 100 requests per 15 minutes
- Authentication endpoints: 5 requests per 15 minutes
- Strict endpoints: 10 requests per hour

Rate limit headers are included in responses:
- `X-RateLimit-Limit`: Maximum requests allowed
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Reset time (ISO timestamp)
- `Retry-After`: Seconds until retry (when rate limited)

## Error Responses

All errors follow this format:
```json
{
  "error": "Error message",
  "details": "Optional detailed error information"
}
```

## Endpoints

### Authentication

#### POST `/api/auth/register`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:** `201 Created`
```json
{
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### POST `/api/auth/forgot-password`
Request password reset.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response:** `200 OK`

### Companies

#### GET `/api/companies`
Get all companies for the authenticated user.

**Query Parameters:**
- `status` (optional): Filter by status (PENDING, IN_PROGRESS, ACTIVE, DISSOLVED)
- `search` (optional): Search by name or state

**Response:** `200 OK`
```json
{
  "companies": [
    {
      "id": "uuid",
      "name": "My Company LLC",
      "type": "LLC",
      "state": "Delaware",
      "status": "ACTIVE",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

#### POST `/api/companies`
Create a new company.

**Request Body:**
```json
{
  "name": "My Company LLC",
  "type": "LLC",
  "state": "Delaware",
  "registered_agent": "Optional agent name",
  "address": "Optional address"
}
```

**Response:** `201 Created`

#### GET `/api/companies/[id]`
Get a specific company.

**Response:** `200 OK`

#### PUT `/api/companies/[id]`
Update a company.

**Request Body:**
```json
{
  "name": "Updated Name",
  "status": "ACTIVE"
}
```

**Response:** `200 OK`

### Immigration Cases

#### GET `/api/immigration`
Get all immigration cases for the authenticated user.

**Query Parameters:**
- `status` (optional): Filter by status
- `visa_type` (optional): Filter by visa type
- `search` (optional): Search by name

**Response:** `200 OK`
```json
{
  "cases": [
    {
      "id": "uuid",
      "visa_type": "H1B",
      "first_name": "John",
      "last_name": "Doe",
      "status": "IN_PROGRESS",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

#### POST `/api/immigration`
Create a new immigration case.

**Request Body:**
```json
{
  "visa_type": "H1B",
  "first_name": "John",
  "last_name": "Doe",
  "date_of_birth": "1990-01-01",
  "country_of_birth": "USA",
  "passport_number": "ABC123456",
  "passport_expiry": "2030-01-01"
}
```

**Response:** `201 Created`

#### GET `/api/immigration/[id]`
Get a specific immigration case.

**Response:** `200 OK`

#### PATCH `/api/immigration/[id]`
Update an immigration case.

**Response:** `200 OK`

### IT Services

#### GET `/api/it-services`
Get all IT services for the authenticated user.

**Query Parameters:**
- `status` (optional): Filter by status
- `service_type` (optional): Filter by service type

**Response:** `200 OK`

#### POST `/api/it-services`
Create a new IT service request.

**Request Body:**
```json
{
  "service_type": "CLOUD_AWS",
  "monthly_cost": 100
}
```

**Response:** `201 Created`

### Support Tickets

#### GET `/api/it-services/tickets`
Get all support tickets for the authenticated user.

**Query Parameters:**
- `status` (optional): Filter by status
- `priority` (optional): Filter by priority
- `category` (optional): Filter by category

**Response:** `200 OK`

#### POST `/api/it-services/tickets`
Create a new support ticket.

**Request Body:**
```json
{
  "title": "Service Issue",
  "description": "Detailed description",
  "priority": "HIGH",
  "category": "TECHNICAL"
}
```

**Response:** `201 Created`

#### GET `/api/it-services/tickets/[id]`
Get a specific ticket with messages.

**Response:** `200 OK`

#### PATCH `/api/it-services/tickets/[id]`
Update a ticket.

**Request Body:**
```json
{
  "status": "RESOLVED",
  "priority": "MEDIUM"
}
```

**Response:** `200 OK`

#### POST `/api/it-services/tickets/[id]/messages`
Add a message to a ticket.

**Request Body:**
```json
{
  "content": "Message content"
}
```

**Response:** `201 Created`

### Billing

#### GET `/api/billing/subscriptions`
Get user subscriptions.

**Response:** `200 OK`

#### GET `/api/billing/invoices`
Get user invoices.

**Response:** `200 OK`

#### POST `/api/billing/subscriptions/[id]/cancel`
Cancel a subscription.

**Response:** `200 OK`

#### POST `/api/billing/subscriptions/[id]/reactivate`
Reactivate a cancelled subscription.

**Response:** `200 OK`

### Notifications

#### GET `/api/notifications`
Get all notifications for the authenticated user.

**Response:** `200 OK`
```json
{
  "notifications": [
    {
      "id": "uuid",
      "title": "Notification Title",
      "message": "Notification message",
      "type": "info",
      "read": false,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

#### POST `/api/notifications`
Create a notification (admin only).

**Request Body:**
```json
{
  "title": "Notification Title",
  "message": "Notification message",
  "type": "info",
  "userId": "optional-user-id"
}
```

**Response:** `201 Created`

#### PATCH `/api/notifications/[id]`
Mark notification as read.

**Response:** `200 OK`

#### POST `/api/notifications/mark-all-read`
Mark all notifications as read.

**Response:** `200 OK`

### Admin Endpoints

All admin endpoints require `ADMIN` role (except tickets which also allow `IT_ADMIN`).

#### GET `/api/admin/users`
Get all users (admin only).

**Query Parameters:**
- `role` (optional): Filter by role
- `search` (optional): Search by name or email
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 50)

**Response:** `200 OK`
```json
{
  "users": [...],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 100,
    "totalPages": 2
  }
}
```

#### PATCH `/api/admin/users/[id]`
Update user (admin only).

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "newemail@example.com",
  "role": "ADMIN"
}
```

**Response:** `200 OK`

#### GET `/api/admin/companies`
Get all companies (admin only).

**Query Parameters:** Same as `/api/companies` plus pagination

**Response:** `200 OK`

#### PATCH `/api/admin/companies/[id]`
Update company status (admin only).

**Request Body:**
```json
{
  "status": "ACTIVE",
  "notes": "Optional notes"
}
```

**Response:** `200 OK`

#### GET `/api/admin/immigration`
Get all immigration cases (admin only).

**Query Parameters:** Same as `/api/immigration` plus pagination

**Response:** `200 OK`

#### PATCH `/api/admin/immigration/[id]`
Update immigration case (admin only).

**Request Body:**
```json
{
  "status": "APPROVED",
  "attorney_id": "uuid",
  "priority": "HIGH"
}
```

**Response:** `200 OK`

#### GET `/api/admin/tickets`
Get all tickets (admin/IT_ADMIN only).

**Query Parameters:** Same as `/api/it-services/tickets` plus pagination

**Response:** `200 OK`

#### PATCH `/api/admin/tickets/[id]`
Update ticket (admin/IT_ADMIN only).

**Request Body:**
```json
{
  "status": "RESOLVED",
  "assigned_to": "uuid",
  "priority": "MEDIUM"
}
```

**Response:** `200 OK`

### Checkout

#### POST `/api/checkout`
Create Stripe checkout session.

**Request Body:**
```json
{
  "packageId": "uuid",
  "packageName": "Starter"
}
```

**Response:** `200 OK`
```json
{
  "sessionId": "stripe_session_id",
  "url": "https://checkout.stripe.com/..."
}
```

#### POST `/api/checkout/webhook`
Stripe webhook endpoint (handles payment events).

**Note:** This endpoint is called by Stripe, not by your application.

## Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

## Pagination

Endpoints that support pagination use query parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 50, max: 100)

Response includes pagination metadata:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 150,
    "totalPages": 3
  }
}
```

## Webhooks

### Stripe Webhooks

The `/api/checkout/webhook` endpoint handles Stripe webhook events:
- `checkout.session.completed` - Payment successful
- `customer.subscription.created` - Subscription created
- `customer.subscription.updated` - Subscription updated
- `customer.subscription.deleted` - Subscription cancelled
- `invoice.payment_failed` - Payment failed

Configure webhook URL in Stripe dashboard: `https://yourdomain.com/api/checkout/webhook`

