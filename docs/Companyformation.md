

## Complete User Flow (8 Major Steps)

### Step 1: Entity Type Selection
**Route**: `/formation/entity-type`

**UI Components**:
- Hero section with clear headline: "Form Your Business Entity"
- Card-based selection grid with 3-4 entity options:
  - LLC (Limited Liability Company)
  - C-Corporation
  - S-Corporation
  - DAO LLC (optional)

**Card Details for Each Entity**:
- Entity name and icon
- Short description (2-3 sentences)
- Key benefits (3-4 bullet points)
- "Best for" use case
- Visual indicator for popular choice
- "Learn More" expandable section
- "Select" button

**Features**:
- Comparison modal/drawer to compare entity types side-by-side
- Entity type quiz/recommendation tool
- Help tooltips explaining technical terms
- Progress indicator (Step 1 of 8)
- Back/Continue navigation

**Data to Collect**:
```typescript
{
  entityType: 'LLC' | 'C-Corp' | 'S-Corp' 
}
```

---

### Step 2: State Selection
**Route**: `/formation/state`

**UI Components**:
- State selection dropdown with search functionality
- Popular states highlighted (Wyoming, Delaware, Texas, etc.)
- State comparison table showing:
  - Filing fees
  - Annual fees
  - Tax benefits
  - Processing time
  - Privacy level

**Conditional Logic**:
- US residents: Recommend home state
- Non-US residents: Recommend Wyoming or Delaware

**Features**:
- Interactive US map
- State-specific information cards
- Cost calculator showing total first-year costs
- "Why this state?" explanation for each selection

**Data to Collect**:
```typescript
{
  stateOfFormation: string,
  isUSResident: boolean
}
```

---

### Step 3: Company Details
**Route**: `/formation/company-details`

**Form Fields**:
1. **Company Name**
   - Text input with real-time availability check
   - Alternative name suggestions if taken
   - Name suffix options (LLC, Inc., Corp.)
   - "Skip for now" option

2. **Business Address**
   - Street address
   - City
   - State (auto-filled from Step 2)
   - ZIP code
   - Option to use virtual address service

3. **Business Purpose** (optional)
   - Textarea describing business activities
   - Character limit: 500 chars

4. **Industry/Category**
   - Dropdown selection
   - Primary and secondary industry

**Features**:
- Company name validation API endpoint
- Address autocomplete
- Save as draft functionality
- Help text for each field

**Data to Collect**:
```typescript
{
  companyName: string,
  businessAddress: {
    street: string,
    city: string,
    state: string,
    zipCode: string,
    useVirtualAddress: boolean
  },
  businessPurpose: string,
  industry: string
}
```

---

### Step 4: Owner/Member Information
**Route**: `/formation/members`

**UI Components**:
- Dynamic form for adding multiple members/shareholders
- "Add Member" button to add unlimited members
- Member cards showing entered information

**Form Fields per Member**:
1. Full Legal Name
2. Email Address
3. Phone Number
4. Residential Address
5. Ownership Percentage (%)
6. Member Role (Managing Member, Member, etc.)
7. SSN/EIN (encrypted, optional for international)
8. Citizenship/Residency Status

**Features**:
- Ownership percentage validator (must equal 100%)
- Remove member functionality
- Drag-to-reorder members
- Primary contact designation
- International member support

**Data to Collect**:
```typescript
{
  members: Array<{
    fullName: string,
    email: string,
    phone: string,
    address: Address,
    ownershipPercentage: number,
    role: string,
    ssn?: string,
    citizenship: string,
    isPrimaryContact: boolean
  }>
}
```

---

### Step 5: Service Package Selection
**Route**: `/formation/packages`

**UI Components**:
- 3-tier pricing cards (Starter, Silver Compliance, Gold Standards)
- Feature comparison table
- Package recommendation based on answers

**Package Details**:

**Starter Package** ($297 + state fees)
- LLC Formation
- Registered Agent (1 year free)
- Operating Agreement
- EIN Application
- State filing

**Silver Compliance** ($497 + state fees)
- Everything in Starter
- Annual state filings
- IRS tax filings
- CPA consultation
- Compliance calendar

**Gold Standards** ($797 + state fees)
- Everything in Total Compliance
- Bookkeeping services
- Monthly financial reports
- Tax preparation
- Business bank account assistance

**Features**:
- Toggle between monthly/annual pricing
- Add-on services (checkboxes):
  - Business bank account setup (+$100)
  - BOI filing (+$50)
  - Operating Agreement customization (+$75)
  - Trademark search (+$150)
- Cart summary sidebar
- Discount code input

**Data to Collect**:
```typescript
{
  selectedPackage: 'starter' | 'Silver Compliance' | 'Gold Standards',
  addOns: string[],
  discountCode?: string,
  totalPrice: number
}
```

---

### Step 6: Additional Services & Options
**Route**: `/formation/additional-services`

**UI Components**:
- Checkbox grid of optional services
- Service cards with descriptions

**Optional Services**:
1. Registered Agent Service (if not in package)
2. Virtual Mailbox Address
3. Business Phone Number
4. Business Email Setup
5. Website Domain Registration
6. Business License Research
7. S-Corp Tax Election
8. Foreign Qualification (multi-state)

**Features**:
- "Recommended for you" section
- Bulk selection options
- Service information modals
- Skip option

**Data to Collect**:
```typescript
{
  additionalServices: string[],
  registeredAgent?: boolean,
  virtualMailbox?: boolean
}
```

---

### Step 7: Agreement & Document Signing (NEW SECTION)
**Route**: `/formation/agreements`

**UI Components**:
- Document preview panel (left side)
- Signature and acceptance panel (right side)
- Multi-document tabs if multiple agreements

**Documents to Present**:
1. **Terms of Service Agreement**
   - Uploaded by admin (you provide PDF)
   - Scrollable PDF viewer
   - Must scroll to bottom to proceed

2. **Operating Agreement** (generated based on entity type)
   - Preview of personalized agreement
   - Key terms highlighted

3. **Service Agreement**
   - Scope of services
   - Payment terms
   - Refund policy

4. **Privacy Policy & Consent**
   - Data usage agreement
   - Consent to process information

**Signature Section**:
For each document:
- Document title and version
- "I have read and agree to the [Document Name]" checkbox
- Electronic signature field (type full name)
- Date (auto-filled)
- IP address capture (backend)
- "Download Copy" button

**Features**:
- PDF viewer with zoom controls
- Search within document
- Progress indicator (e.g., "2 of 4 documents signed")
- All agreements must be accepted to proceed
- Generate signed PDF copies for download
- Email signed copies to user
- Signature validation (must match member name)

**Data to Collect**:
```typescript
{
  agreements: Array<{
    documentId: string,
    documentName: string,
    documentUrl: string,
    agreed: boolean,
    signedBy: string,
    signedAt: Date,
    ipAddress: string,
    signature: string
  }>,
  allAgreementsAccepted: boolean
}
```

**Technical Implementation**:
```typescript
// API endpoint for document signing
POST /api/agreements/sign
{
  formationId: string,
  documentId: string,
  signature: string,
  agreed: boolean
}

// Generate signed PDF with signature overlay
POST /api/agreements/generate-signed-pdf
{
  formationId: string,
  documentId: string
}
```

---

### Step 8: Review & Payment
**Route**: `/formation/review-payment`

**UI Layout**: Two-column layout

**Left Column - Order Review**:
- Company formation summary
- Entity type & state
- Company name
- Members list
- Selected package
- Additional services
- Itemized pricing
- Subtotal
- State filing fees
- Tax (if applicable)
- **Total Amount**

**Right Column - Payment Form**:

**Contact Information**:
- Email (pre-filled)
- Phone (pre-filled)
- Billing address (checkbox to use business address)

**Payment Method Tabs**:
1. Credit/Debit Card
   - Card number
   - Expiration date
   - CVC
   - Cardholder name
   - ZIP code

2. ACH/Bank Transfer (for higher amounts)
3. PayPal (optional)

**Legal Checkboxes**:
- [ ] I certify that all information provided is accurate
- [ ] I authorize the filing of formation documents
- [ ] I agree to the payment terms and refund policy
- [ ] I agree to receive email communications

**Submit Button**:
- "Complete Formation & Pay $XXX"
- Loading state during processing
- Security badges (SSL, PCI compliance)

**Features**:
- Stripe Payment Element integration
- Payment validation
- Error handling and retry logic
- Order summary sticky sidebar
- Edit buttons for each section (go back to specific step)
- Print/Download order summary

**Data to Collect**:
```typescript
{
  billingEmail: string,
  billingPhone: string,
  billingAddress: Address,
  paymentMethod: string,
  paymentIntentId: string,
  certifications: boolean[],
  orderTotal: number,
  orderDate: Date
}
```

---

## Confirmation & Post-Payment

### Success Page
**Route**: `/formation/success/[orderId]`

**Content**:
- Celebration animation/confetti
- Order confirmation number
- "What happens next" timeline:
  1. Confirmation email (immediate)
  2. Document filing (1-2 business days)
  3. EIN application (1-2 weeks)
  4. Completion notification
- Download signed documents
- Access dashboard button
- Email support contact

### Confirmation Email
- Order summary
- Next steps
- Signed agreements attached
- Link to customer portal
- Support contact information

---

## Technical Architecture

### Database Schema (Prisma)

**Add these models to your existing Prisma schema:**

```prisma
// Add to your existing schema.prisma file

model Formation {
  id                    String   @id @default(cuid())
  userId                String   // Link to existing User model
  user                  User     @relation(fields: [userId], references: [id]) // Adjust based on your User model
  status                FormationStatus @default(DRAFT)
  
  // Step 1
  entityType            EntityType
  
  // Step 2
  stateOfFormation      String
  isUSResident          Boolean
  
  // Step 3
  companyName           String?
  businessAddress       Json?
  businessPurpose       String?
  industry              String?
  
  // Step 4
  members               Member[]
  
  // Step 5
  selectedPackage       Package
  addOns                String[]
  discountCode          String?
  
  // Step 6
  additionalServices    String[]
  
  // Step 7
  agreements            Agreement[]
  allAgreementsAccepted Boolean @default(false)
  
  // Step 8
  billingEmail          String?
  billingAddress        Json?
  paymentIntentId       String?
  totalAmount           Decimal?
  paidAt                DateTime?
  
  createdAt             DateTime @default(now())
  updatedAt             DateTime @updatedAt
  
  @@index([userId])
  @@index([status])
}

model Member {
  id                  String   @id @default(cuid())
  formationId         String
  formation           Formation @relation(fields: [formationId], references: [id])
  
  fullName            String
  email               String
  phone               String
  address             Json
  ownershipPercentage Float
  role                String
  ssn                 String?  @db.Text // Encrypted
  citizenship         String
  isPrimaryContact    Boolean
  
  @@index([formationId])
}

model Agreement {
  id              String   @id @default(cuid())
  formationId     String
  formation       Formation @relation(fields: [formationId], references: [id])
  
  documentId      String
  documentName    String
  documentUrl     String
  agreed          Boolean  @default(false)
  signedBy        String?
  signature       String?
  signedAt        DateTime?
  ipAddress       String?
  signedPdfUrl    String?
  
  @@index([formationId])
  @@index([documentId])
}

// Enums - add these to your schema
  DRAFT
  IN_REVIEW
  DOCUMENTS_SIGNED
  PAYMENT_PENDING
  PAID
  PROCESSING
  COMPLETED
  CANCELLED
}

enum EntityType {
  LLC
  C_CORP
  S_CORP
  DAO_LLC
}

enum Package {
  STARTER
  TOTAL_COMPLIANCE
  BUSINESS_IN_A_BOX
}
```

### Folder Structure

**IMPORTANT**: Integrate this into your existing folder structure. Adjust paths based on your current setup.

```
app/
├── (existing routes)
├── formation/                     # NEW MODULE - add to existing app folder
│   ├── layout.tsx                 # Shared layout with progress bar
│   ├── entity-type/
│   │   └── page.tsx
│   ├── state/
│   │   └── page.tsx
│   ├── company-details/
│   │   └── page.tsx
│   ├── members/
│   │   └── page.tsx
│   ├── packages/
│   │   └── page.tsx
│   ├── additional-services/
│   │   └── page.tsx
│   ├── agreements/
│   │   └── page.tsx              
│   ├── review-payment/
│   │   └── page.tsx
│   └── success/
│       └── [orderId]/
│           └── page.tsx
├── api/
│   ├── (existing API routes)
│   ├── formation/                 # NEW API routes
│   │   ├── create/route.ts
│   │   ├── update/route.ts
│   │   └── [id]/route.ts
│   ├── agreements/                # NEW API routes
│   │   ├── sign/route.ts         
│   │   ├── generate-pdf/route.ts 
│   │   └── upload/route.ts       
│   ├── company-name/              # NEW API routes
│   │   └── check/route.ts
│   └── payment/                   # NEW API routes (or extend existing)
│       ├── create-intent/route.ts
│       └── confirm/route.ts

components/
├── (existing components)
├── formation/                     # NEW MODULE components
│   ├── ProgressBar.tsx
│   ├── EntityTypeCard.tsx
│   ├── StateSelector.tsx
│   ├── MemberForm.tsx
│   ├── PackageCard.tsx
│   ├── AgreementViewer.tsx        
│   ├── SignatureField.tsx         
│   ├── PaymentForm.tsx
│   └── OrderSummary.tsx

lib/
├── (existing lib files)
├── validation/
│   ├── (existing validations)
│   ├── entityType.ts              # NEW
│   ├── companyDetails.ts          # NEW
│   ├── members.ts                 # NEW
│   └── agreements.ts              # NEW
└── utils/
    ├── (existing utils)
    ├── pdfGeneration.ts           # NEW
    └── formationHelpers.ts        # NEW

contexts/
├── (existing contexts)
└── FormationContext.tsx           # NEW - formation state management
```

**Alternative Route Structure** (if you prefer):
- `/services/formation/*` - if you have a services section
- `/products/formation/*` - if treated as a product
- `/dashboard/formation/*` - if behind user dashboard

### State Management Pattern

Use React Context for multi-step form state:

```typescript
// contexts/FormationContext.tsx
interface FormationContextType {
  formationData: FormationData;
  updateFormationData: (step: string, data: any) => void;
  currentStep: number;
  goToStep: (step: number) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  saveAsDraft: () => Promise<void>;
  submitFormation: () => Promise<void>;
}

const FormationContext = createContext<FormationContextType | null>(null);

export function FormationProvider({ children }: { children: React.ReactNode }) {
  const [formationData, setFormationData] = useState<FormationData>({});
  const [currentStep, setCurrentStep] = useState(1);

  // Implementation...
  
  return (
    <FormationContext.Provider value={contextValue}>
      {children}
    </FormationContext.Provider>
  );
}
```

---

## UI/UX Requirements

### Design System Integration
**CRITICAL**: Match your existing design system instead of creating new styles

- **Use existing color variables** from your Tailwind config
- **Use existing typography** (font families, sizes, weights)
- **Match existing spacing** patterns
- **Reuse existing component styles** (buttons, inputs, cards)
- **Follow existing animation patterns**

### Adapting the Design
```typescript
// Example: Use your existing design tokens
// Instead of hardcoded colors, use your CSS variables or Tailwind classes

// If you have:
// Primary color: --color-primary or bg-primary-500
// Use that instead of bg-blue-600

// If you have existing Button component:
import { Button } from '@/components/ui/Button' // Use your existing button

// Instead of creating new button styles
```

### Layout Integration
- Use your existing page layouts and wrappers
- Match existing padding/margins for consistency
- Integrate with existing header/footer
- Use existing container widths
- Follow existing responsive breakpoint behavior

### Responsive Design
- Follow your existing responsive patterns
- Use your established breakpoints
- Match existing mobile navigation behavior
- Single column on mobile, two-column on desktop for review/payment

### Animations & Interactions
- Use existing animation utilities
- Match existing loading states
- Follow existing transition patterns
- Reuse existing skeleton loaders

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader friendly
- Focus indicators
- ARIA labels
- Color contrast ratios

---

## Key Features to Implement

### Progress Persistence
- Auto-save on each step
- Resume from last completed step
- Draft expiration (30 days)
- Session timeout warning

### Validation
- Real-time field validation
- Step-level validation before proceeding
- Final validation before payment
- Error messages with helpful suggestions

### Security
- SSN encryption at rest
- PCI compliance for payments
- HTTPS only
- CSRF protection
- Rate limiting on API endpoints
- Document signing audit trail

### Email Notifications
- Use existing email templates and styling
- Integrate with existing email service (SendGrid/AWS SES/Resend)
- Follow existing email notification patterns
- Add formation-specific email types:
  - Formation started
  - Document signing reminders
  - Payment confirmation
  - Formation completion

### Admin Dashboard (Bonus)
- Integrate into existing admin panel (if you have one)
- Add formation management section
- Use existing admin UI components
- Follow existing admin authentication/authorization

---

## Agreement/Document Signing Implementation Details

### PDF Upload & Management
```typescript
// Admin uploads agreement PDFs
POST /api/admin/documents/upload
- Multipart form data
- Store in S3 or similar
- Generate document ID
- Version tracking

// Retrieve documents for signing
GET /api/agreements/documents?formationId=xxx
- Returns list of required documents
- Document URLs
- Document metadata
```

### Signature Capture
```typescript
// Component: SignatureField.tsx
interface SignatureFieldProps {
  documentId: string;
  onSign: (signature: string) => void;
  memberName: string;
}

// Validates signature matches member name
// Captures timestamp and IP
// Prevents proceeding until all signed
```

### Signed PDF Generation
```typescript
// Use pdf-lib to add signature overlay
import { PDFDocument, rgb } from 'pdf-lib';

async function generateSignedPDF(
  originalPdfUrl: string,
  signature: string,
  signedBy: string,
  signedAt: Date
) {
  // Load original PDF
  // Add signature overlay
  // Add timestamp and signatory info
  // Generate unique signed PDF
  // Upload to storage
  // Return signed PDF URL
}
```

---

## Stripe Payment Integration

```typescript
// Create payment intent
POST /api/payment/create-intent
{
  formationId: string,
  amount: number
}

Response:
{
  clientSecret: string,
  paymentIntentId: string
}

// Confirm payment
POST /api/payment/confirm
{
  paymentIntentId: string,
  formationId: string
}

// Webhook for payment status
POST /api/webhooks/stripe
- Handle payment success
- Update formation status
- Send confirmation email
- Trigger formation processing
```

---

## Environment Variables

**Add these to your existing .env file:**

```env
# Add to existing .env file

# Stripe (Formation Module)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_..."
STRIPE_SECRET_KEY="sk_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# File Storage (if not already configured)
# Option 1: AWS S3
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
AWS_REGION=""
AWS_S3_BUCKET_FORMATION_DOCS=""

# Option 2: Cloudflare R2, DigitalOcean Spaces, etc.
# Configure based on your existing setup

# Encryption (Formation Module)
FORMATION_ENCRYPTION_KEY=""  # For SSN encryption

# Formation Module Settings
NEXT_PUBLIC_FORMATION_BASE_PATH="/formation"  # Customize route prefix
```

**Note**: Reuse existing environment variables where possible (email service, database, authentication, etc.)

---

## Testing Checklist

- [ ] Complete formation flow end-to-end
- [ ] Form validation on each step
- [ ] State persistence and resume
- [ ] Document signing workflow
- [ ] All agreements must be accepted
- [ ] Payment processing (test mode)
- [ ] Responsive design on all viewports
- [ ] Email notifications
- [ ] Error handling
- [ ] Loading states
- [ ] Accessibility (keyboard navigation, screen readers)
- [ ] PDF generation and download
- [ ] Back navigation without data loss
- [ ] Concurrent user sessions

---

## Additional Notes

1. **Company Name Availability**: Integrate with state secretary of state APIs or third-party services for real-time name availability checking.

2. **Document Templates**: Create customizable document templates (Operating Agreement, etc.) based on entity type and state.

3. **Pricing Logic**: Implement dynamic pricing based on:
   - Entity type
   - State filing fees (maintain database)
   - Selected package
   - Add-ons
   - Discount codes

4. **User Authentication**: Implement NextAuth.js or similar for user accounts, allowing users to save and return to their application.

5. **Customer Portal**: Post-formation dashboard where users can:
   - View formation status
   - Download documents
   - Access signed agreements
   - Manage services
   - Track EIN application

6. **Notifications**: Implement notification system for:
   - Formation milestones
   - Document requests
   - Compliance deadlines
   - Renewal reminders

---

## Getting Started - Integration Steps

### Step 1: Analyze Your Existing Codebase
Before implementing, review:
- [ ] Current routing structure (where to place `/formation`)
- [ ] Existing UI component library
- [ ] Design tokens (colors, typography, spacing)
- [ ] State management approach
- [ ] Authentication system
- [ ] Database models and relationships
- [ ] File upload/storage solution
- [ ] Email service configuration
- [ ] Payment integration (if exists)

### Step 2: Database Setup
```bash
# Add new models to your existing schema.prisma
# Run migration
npx prisma migrate dev --name add_formation_module

# Generate Prisma client
npx prisma generate
```

### Step 3: Install Additional Dependencies (if needed)
```bash
npm install react-hook-form zod @hookform/resolvers
npm install react-pdf pdf-lib  # For PDF handling
npm install @stripe/stripe-js @stripe/react-stripe-js  # If not already installed
```

### Step 4: Create Formation Module Structure
```bash
# Create formation route directory
mkdir -p app/formation/{entity-type,state,company-details,members,packages,additional-services,agreements,review-payment,success/[orderId]}

# Create formation components directory
mkdir -p components/formation

# Create formation API routes
mkdir -p app/api/formation app/api/agreements app/api/company-name

# Create formation utilities
mkdir -p lib/validation lib/formation
```

### Step 5: Build Core Foundation
1. Create FormationContext for state management
2. Set up formation database models
3. Create basic layout with progress indicator
4. Build reusable form components (matching your existing UI)

### Step 6: Implement Step-by-Step
Build in this order for testing:
1. Step 1-2: Entity type and state selection (simple, no DB writes yet)
2. Step 3-4: Company details and members (with form validation)
3. Database integration and save/resume functionality
4. Step 5-6: Package selection and add-ons
5. Step 7: Agreement signing module
6. Step 8: Payment integration
7. Success page and email notifications

### Step 7: Connect to Existing Features
- Link to formation from main navigation or landing page
- Add formation status to user dashboard (if exists)
- Integrate with existing user account system
- Connect to existing email templates
- Add formation orders to existing admin panel

### Step 8: Testing & Launch
- Test complete flow end-to-end
- Test with existing user accounts
- Verify design consistency with rest of site
- Test payment flow in Stripe test mode
- Test document signing and PDF generation
- Deploy alongside existing application

---

## Priority Build Order

**Phase 1 (Core Flow)**:
1. Project setup and configuration
2. Database schema and Prisma setup
3. Form state management context
4. Steps 1-4 (Entity to Members)
5. Basic navigation and progress tracking

**Phase 2 (Monetization)**:
6. Step 5 (Package selection)
7. Step 6 (Additional services)
8. Pricing calculator
9. Step 8 (Payment integration)

**Phase 3 (Legal/Compliance)**: 
10. Step 7 (Agreement signing) ⭐ YOUR NEW FEATURE
11. PDF viewer and signature capture
12. Signed PDF generation
13. Document storage and retrieval

**Phase 4 (Polish)**:
14. Email notifications
15. Success page and confirmations
16. Admin dashboard
17. Testing and bug fixes
18. Deploy

---

## Navigation Integration Examples

### Option 1: Main Navigation Link
```typescript
// In your existing navigation component
const navItems = [
  // ... existing items
  {
    label: 'Start a Company',
    href: '/formation/entity-type',
    icon: Building2Icon, // or your icon
  }
]
```

### Option 2: Dashboard Integration
```typescript
// In user dashboard
<Card>
  <CardTitle>Company Formation</CardTitle>
  <CardDescription>Form your business entity</CardDescription>
  <Button href="/formation/entity-type">
    Start Formation
  </Button>
</Card>
```

### Option 3: Landing Page CTA
```typescript
// On homepage or services page
<Hero>
  <h1>Start Your Business Today</h1>
  <Button size="lg" href="/formation/entity-type">
    Form Your Company
  </Button>
</Hero>
```

### Resume Formation Banner (for returning users)
```typescript
// Show if user has incomplete formation
{hasIncompleteFormation && (
  <Alert>
    <AlertTitle>Resume Your Formation</AlertTitle>
    <AlertDescription>
      You have an incomplete company formation. Continue where you left off.
    </AlertDescription>
    <Button href={`/formation/${lastCompletedStep}`}>
      Continue Formation
    </Button>
  </Alert>
)}
```

---

## Example: Connecting to Existing Auth

```typescript
// app/formation/layout.tsx
import { auth } from '@/lib/auth' // Your existing auth
import { redirect } from 'next/navigation'

export default async function FormationLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const session = await auth()
  
  if (!session) {
    redirect('/login?returnTo=/formation/entity-type')
  }

  return (
    <div className="formation-layout">
      {/* Use your existing layout wrapper */}
      <FormationProgressBar />
      {children}
    </div>
  )
}
```

---

## Example: Using Existing UI Components

```typescript
// components/formation/EntityTypeCard.tsx
import { Card } from '@/components/ui/card' // Your existing card
import { Button } from '@/components/ui/button' // Your existing button
import { Badge } from '@/components/ui/badge' // Your existing badge

export function EntityTypeCard({ entityType }) {
  return (
    <Card className="hover:border-primary"> {/* Use your existing styles */}
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{entityType.name}</CardTitle>
          {entityType.isPopular && (
            <Badge variant="secondary">Most Popular</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{entityType.description}</p>
        {/* Use your existing text styles */}
      </CardContent>
      <CardFooter>
        <Button 
          onClick={() => handleSelect(entityType)}
          className="w-full"
        >
          Select {entityType.name}
        </Button>
      </CardFooter>
    </Card>
  )
}
```

---

## Checklist: Integration Compatibility

Before starting, ensure:
- [ ] Formation routes don't conflict with existing routes
- [ ] Database models don't conflict with existing models
- [ ] API routes don't conflict with existing endpoints
- [ ] Component names don't conflict with existing components
- [ ] Environment variables don't conflict
- [ ] Stripe integration works with existing setup (if any)
- [ ] File storage works with existing solution
- [ ] Email service works with existing provider
- [ ] Authentication seamlessly integrates
- [ ] Design system components are compatible

---

## Customization Options

### Route Prefix
Choose based on your site structure:
- `/formation/*` (default, simple)
- `/services/formation/*` (if in services section)
- `/products/business-formation/*` (if product-focused)
- `/dashboard/formation/*` (if behind dashboard)

### Update all route references in the code accordingly.

### Branding
Replace all mentions of entity types, packages, pricing with your offerings:
- Customize package names and features
- Adjust pricing tiers
- Add/remove entity types
- Modify state recommendations
- Customize email templates with your brand

### Features to Enable/Disable
Modular features you can toggle:
- [ ] Virtual address service
- [ ] Registered agent service
- [ ] EIN application
- [ ] Business banking setup
- [ ] Trademark services
- [ ] Compliance calendar
- [ ] Bookkeeping integration

---

This prompt now provides a complete blueprint for integrating the formation module into your existing Next.js website. The key is to adapt the structure, components, and styling to match your current application while maintaining the core formation flow functionality.