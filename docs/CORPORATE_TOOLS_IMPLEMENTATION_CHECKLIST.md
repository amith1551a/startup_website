# Corporate Tools API Implementation Checklist

Use this checklist to track your implementation progress.

## Phase 1: Setup & Configuration

### Environment Setup
- [ ] Obtain Corporate Tools API credentials
- [ ] Add environment variables to `.env.local`
- [ ] Install required dependencies (`jsonwebtoken`, `axios`, `@types/jsonwebtoken`)
- [ ] Verify environment variables are loaded correctly
- [ ] Test API credentials in sandbox environment

### Project Structure
- [ ] Create `lib/corptools/` directory
- [ ] Create `app/api/corptools/` directory
- [ ] Create `app/api/webhooks/corptools/` directory

---

## Phase 2: Core API Client

### Client Library (`lib/corptools/client.ts`)
- [ ] Implement JWT token generation
- [ ] Implement token caching mechanism
- [ ] Add request/response interceptors
- [ ] Implement error handling
- [ ] Add retry logic for failed requests
- [ ] Implement companies API methods
- [ ] Implement documents API methods
- [ ] Implement resources API methods (jurisdictions, entity types)
- [ ] Implement registered agent products API
- [ ] Implement shopping cart API
- [ ] Implement compliance events API
- [ ] Implement services API
- [ ] Implement order items API
- [ ] Test all API methods in sandbox

### Error Handling (`lib/corptools/errors.ts`)
- [ ] Create custom error class
- [ ] Implement error handler utility
- [ ] Map Corporate Tools errors to user-friendly messages
- [ ] Add error logging

---

## Phase 3: Database Integration

### Schema Updates
- [ ] Create migration for `corptools_company_id` field
- [ ] Create migration for `corptools_order_id` field
- [ ] Create migration for `corptools_sync_status` field
- [ ] Create migration for `last_synced_at` field
- [ ] Create indexes for performance
- [ ] Run migrations in development
- [ ] Test migrations in staging

### Sync Service (`lib/corptools/sync.ts`)
- [ ] Implement `syncCompanyFromCorpTools` function
- [ ] Implement status mapping functions
- [ ] Implement entity type mapping functions
- [ ] Add error handling for sync failures
- [ ] Test sync functionality

---

## Phase 4: API Proxy Routes

### Companies Endpoints
- [ ] `GET /api/corptools/companies` - List companies
- [ ] `GET /api/corptools/companies/[id]` - Get company
- [ ] `POST /api/corptools/companies` - Create company
- [ ] `PUT /api/corptools/companies/[id]` - Update company
- [ ] Test all endpoints with authentication

### Documents Endpoints
- [ ] `GET /api/corptools/documents` - List documents
- [ ] `GET /api/corptools/documents/[id]` - Get document
- [ ] `GET /api/corptools/documents/[id]/download` - Download document
- [ ] Test document retrieval

### Resources Endpoints
- [ ] `GET /api/corptools/jurisdictions` - Get jurisdictions
- [ ] `GET /api/corptools/entity-types` - Get entity types
- [ ] `GET /api/corptools/filing-fees` - Get filing fees
- [ ] `GET /api/corptools/registered-agent-products` - Get RA products
- [ ] Test all resource endpoints

### Shopping Cart Endpoints
- [ ] `GET /api/corptools/cart` - Get cart
- [ ] `POST /api/corptools/cart/items` - Add to cart
- [ ] `PUT /api/corptools/cart/items/[id]` - Update cart item
- [ ] `DELETE /api/corptools/cart/items/[id]` - Remove from cart
- [ ] `POST /api/corptools/cart/checkout` - Checkout
- [ ] Test cart operations

---

## Phase 5: Formation Flow Integration

### Update Formation API
- [ ] Modify `app/api/formation/create/route.ts` to use Corporate Tools
- [ ] Integrate registered agent service selection
- [ ] Handle payment through Corporate Tools
- [ ] Sync created company to local database
- [ ] Update formation wizard to use new API
- [ ] Test complete formation flow

### Formation Wizard Updates
- [ ] Update jurisdiction selection to use Corporate Tools API
- [ ] Update entity type selection to use Corporate Tools API
- [ ] Add registered agent service selection step
- [ ] Update payment flow
- [ ] Add loading states
- [ ] Add error handling
- [ ] Test user experience

---

## Phase 6: Companies Management

### Update Companies List
- [ ] Modify `app/api/companies/route.ts` to sync with Corporate Tools
- [ ] Implement background sync job
- [ ] Update companies list component
- [ ] Add sync status indicators
- [ ] Test sync functionality

### Company Details
- [ ] Update company details page to show Corporate Tools data
- [ ] Add document list from Corporate Tools
- [ ] Add compliance events display
- [ ] Add registered agent information
- [ ] Test all features

---

## Phase 7: Documents Integration

### Documents API
- [ ] Create `app/api/companies/[id]/documents/route.ts`
- [ ] Implement document listing
- [ ] Implement document download
- [ ] Add document status filtering
- [ ] Test document operations

### Documents UI
- [ ] Update documents list component
- [ ] Add document download functionality
- [ ] Add document status badges
- [ ] Add document preview (if applicable)
- [ ] Test user experience

---

## Phase 8: Webhooks

### Webhook Endpoint
- [ ] Create `app/api/webhooks/corptools/route.ts`
- [ ] Implement signature verification
- [ ] Handle `company.created` event
- [ ] Handle `company.updated` event
- [ ] Handle `document.completed` event
- [ ] Handle `filing.submitted` event
- [ ] Handle `filing.approved` event
- [ ] Handle `filing.rejected` event
- [ ] Handle `service.renewed` event
- [ ] Handle `payment.completed` event
- [ ] Add error handling and logging
- [ ] Test webhook with Corporate Tools

### Webhook Registration
- [ ] Create webhook registration script
- [ ] Register webhook with Corporate Tools
- [ ] Verify webhook is receiving events
- [ ] Test all event types

### Notifications
- [ ] Create notifications for webhook events
- [ ] Update notification system to handle Corporate Tools events
- [ ] Test notification delivery

---

## Phase 9: Compliance & Services

### Compliance Events
- [ ] Create compliance events API endpoint
- [ ] Create compliance events UI component
- [ ] Add event filtering and sorting
- [ ] Add event completion functionality
- [ ] Test compliance features

### Services Management
- [ ] Create services API endpoint
- [ ] Create services UI component
- [ ] Add service renewal functionality
- [ ] Add service status tracking
- [ ] Test service management

---

## Phase 10: Testing & Quality Assurance

### Unit Tests
- [ ] Test API client methods
- [ ] Test sync functions
- [ ] Test error handling
- [ ] Test status mapping functions
- [ ] Achieve >80% code coverage

### Integration Tests
- [ ] Test company creation flow
- [ ] Test document retrieval
- [ ] Test webhook handling
- [ ] Test data synchronization
- [ ] Test error scenarios

### End-to-End Tests
- [ ] Test complete formation flow
- [ ] Test company management
- [ ] Test document download
- [ ] Test compliance events
- [ ] Test registered agent services

### Performance Testing
- [ ] Test API response times
- [ ] Test concurrent requests
- [ ] Test rate limiting handling
- [ ] Optimize slow endpoints

### Security Testing
- [ ] Verify credentials are not exposed
- [ ] Test webhook signature verification
- [ ] Test authentication and authorization
- [ ] Review error messages for information leakage

---

## Phase 11: Deployment

### Pre-Deployment
- [ ] Review all code changes
- [ ] Update environment variables in production
- [ ] Run database migrations in production
- [ ] Register webhook in production
- [ ] Test in staging environment
- [ ] Create rollback plan

### Deployment
- [ ] Deploy to staging
- [ ] Run smoke tests
- [ ] Deploy to production
- [ ] Monitor error logs
- [ ] Monitor API usage
- [ ] Verify webhook is working

### Post-Deployment
- [ ] Monitor application performance
- [ ] Monitor API rate limits
- [ ] Check error rates
- [ ] Verify data synchronization
- [ ] Collect user feedback
- [ ] Document any issues

---

## Phase 12: Documentation & Maintenance

### Documentation
- [ ] Update API documentation
- [ ] Create user guide for new features
- [ ] Document troubleshooting steps
- [ ] Update architecture diagrams
- [ ] Document environment variables

### Monitoring
- [ ] Set up API usage monitoring
- [ ] Set up error alerting
- [ ] Set up sync status monitoring
- [ ] Create dashboard for metrics

### Maintenance
- [ ] Schedule regular sync jobs
- [ ] Review and update error handling
- [ ] Optimize slow queries
- [ ] Update dependencies
- [ ] Review security practices

---

## Notes

- Test each phase thoroughly before moving to the next
- Keep Corporate Tools API documentation handy
- Use sandbox environment for all initial testing
- Monitor API rate limits during development
- Document any issues or workarounds

---

**Last Updated:** November 26, 2025

