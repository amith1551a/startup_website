# Company Formation Module Setup Guide

This guide will help you set up and use the complete 8-step company formation flow.

## Overview

The formation module provides a comprehensive multi-step wizard for users to form their US business entities (LLC, C-Corp, S-Corp, DAO LLC). The flow includes:

1. **Entity Type Selection** - Choose business structure
2. **State Selection** - Select formation state
3. **Company Details** - Company name and business information
4. **Member Information** - Add owners/members
5. **Package Selection** - Choose service package
6. **Additional Services** - Optional add-on services
7. **Agreements** - Review and sign required documents
8. **Review & Payment** - Final review and payment processing

## Database Setup

### Step 1: Run the Formation Schema

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Open `docs/formation-schema.sql`
4. Copy and paste the entire contents into the SQL Editor
5. Click **Run** (or press Ctrl+Enter)

This will create:
- `formations` table
- `formation_members` table
- `formation_agreements` table
- Required enums and indexes
- Row Level Security (RLS) policies

### Step 2: Verify Tables

1. Go to **Table Editor** in Supabase dashboard
2. Verify these tables exist:
   - `formations`
   - `formation_members`
   - `formation_agreements`

## Installation

### Required Dependencies

The formation module requires one additional dependency:

```bash
npm install @radix-ui/react-checkbox
```

This is needed for the checkbox component used in the company details and agreements pages.

## File Structure

```
app/
├── formation/
│   ├── layout.tsx                    # Formation layout with progress bar
│   ├── page.tsx                      # Redirects to first step
│   ├── entity-type/
│   │   └── page.tsx                 # Step 1: Entity type selection
│   ├── state/
│   │   └── page.tsx                 # Step 2: State selection
│   ├── company-details/
│   │   └── page.tsx                 # Step 3: Company details
│   ├── members/
│   │   └── page.tsx                 # Step 4: Member information
│   ├── packages/
│   │   └── page.tsx                 # Step 5: Package selection
│   ├── additional-services/
│   │   └── page.tsx                 # Step 6: Additional services
│   ├── agreements/
│   │   └── page.tsx                 # Step 7: Document signing
│   ├── review-payment/
│   │   └── page.tsx                 # Step 8: Review & payment
│   └── success/
│       └── [orderId]/
│           └── page.tsx             # Success page

app/api/
├── formation/
│   ├── save-draft/route.ts          # Save formation draft
│   ├── get-draft/route.ts            # Load formation draft
│   ├── submit/route.ts               # Submit formation
│   ├── [id]/route.ts                 # Get formation by ID
│   └── payment/
│       └── create-intent/route.ts   # Create payment intent

contexts/
└── FormationContext.tsx              # Formation state management

components/
└── formation/
    └── ProgressBar.tsx               # Progress indicator component
```

## Environment Variables

Ensure these are set in your `.env.local`:

```env
# Stripe (required for payment)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_..."
STRIPE_SECRET_KEY="sk_..."

# NextAuth (required for authentication)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret"

# Supabase (required for database)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

## Usage

### Starting a Formation

Users can start a formation by navigating to `/formation`. This will:
1. Check if user is authenticated
2. Redirect to `/formation/entity-type` (Step 1)

### Formation Flow

The formation uses React Context (`FormationContext`) to manage state across all steps. Data is automatically saved as a draft after each step.

### Key Features

1. **Auto-save**: Form data is saved after each step
2. **Draft Recovery**: Users can resume incomplete formations
3. **Progress Tracking**: Visual progress bar shows current step
4. **Validation**: Step-by-step validation before proceeding
5. **Payment Integration**: Stripe integration for payment processing

## API Endpoints

### Save Draft
```
POST /api/formation/save-draft
Body: { formationId?, data, currentStep }
```

### Get Draft
```
GET /api/formation/get-draft
Returns: { formation }
```

### Submit Formation
```
POST /api/formation/submit
Body: { formationId, data }
```

### Get Formation
```
GET /api/formation/[id]
Returns: { formation }
```

### Create Payment Intent
```
POST /api/formation/payment/create-intent
Body: { formationId, amount }
Returns: { clientSecret, paymentIntentId }
```

## Customization

### Package Pricing

Edit package prices in:
- `app/formation/packages/page.tsx` - Update `PACKAGE_PRICES` constant
- `app/formation/review-payment/page.tsx` - Update `PACKAGE_PRICES` constant

### Add-on Services

Modify add-on services in:
- `app/formation/packages/page.tsx` - Update `ADD_ONS` array
- `app/formation/additional-services/page.tsx` - Update `ADDITIONAL_SERVICES` array

### State Information

Update state-specific information in:
- `app/formation/state/page.tsx` - Modify `POPULAR_STATES` object

### Document Templates

For production, you'll need to:
1. Upload PDF documents to a storage service (S3, Cloudflare R2, etc.)
2. Update document URLs in `app/formation/agreements/page.tsx`
3. Implement PDF viewer component (consider using `react-pdf`)

## Testing

### Test the Complete Flow

1. Start the development server: `npm run dev`
2. Navigate to `/formation`
3. Complete all 8 steps
4. Verify data is saved after each step
5. Test payment flow (use Stripe test mode)

### Test Draft Recovery

1. Start a formation
2. Complete a few steps
3. Navigate away
4. Return to `/formation`
5. Verify draft is loaded

## Production Considerations

### Security

1. **SSN Encryption**: Implement encryption for SSN fields before storing
2. **Document Storage**: Use secure cloud storage (S3, etc.) for documents
3. **Payment Security**: Ensure PCI compliance for payment processing
4. **Rate Limiting**: Add rate limiting to API endpoints

### Enhancements

1. **PDF Viewer**: Implement proper PDF viewer for agreements
2. **Email Notifications**: Send confirmation emails after each step
3. **Admin Dashboard**: Add admin interface to manage formations
4. **Document Generation**: Auto-generate operating agreements based on entity type
5. **Name Availability**: Integrate with state APIs for real-time name checking

## Troubleshooting

### Formation Not Saving

- Check Supabase connection
- Verify RLS policies are set correctly
- Check browser console for errors
- Verify user is authenticated

### Payment Not Working

- Verify Stripe keys are set correctly
- Check Stripe dashboard for errors
- Ensure `NEXTAUTH_URL` matches your domain

### Draft Not Loading

- Check if user has a draft formation in database
- Verify formation status is "DRAFT"
- Check API route logs for errors

## Support

For issues or questions:
1. Check the main project documentation
2. Review Supabase logs
3. Check browser console for client-side errors
4. Review server logs for API errors

---

**Last Updated**: December 2024

