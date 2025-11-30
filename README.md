# Business Platform - One-Stop Shop for US Business Formation

Complete platform for international entrepreneurs launching US businesses. This platform combines company formation, immigration services, IT/MSP support, and ongoing compliance into a single unified system.

## 🚀 Project Status

**Current Phase:** Phase 10 - Polish & Launch (In Progress)  
**Progress:** Core features complete, polishing and optimization in progress

## 📋 Tech Stack

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (Radix UI)
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod validation

### Backend
- **Database:** Supabase (PostgreSQL)
- **Authentication:** NextAuth.js with Supabase adapter
- **File Storage:** AWS S3 or Cloudflare R2 (configurable)
- **Email:** Resend or SendGrid (configurable)
- **Payment:** Stripe

### Additional Services
- **AI Chatbot:** OpenAI API (to be configured)
- **Document Signing:** DocuSign API (to be configured)

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── admin/        # Admin API endpoints
│   │   ├── auth/         # Authentication endpoints
│   │   ├── billing/      # Payment and subscription endpoints
│   │   ├── checkout/     # Stripe checkout endpoints
│   │   ├── companies/    # Company management endpoints
│   │   ├── immigration/  # Immigration case endpoints
│   │   ├── it-services/  # IT service endpoints
│   │   └── notifications/ # Notification endpoints
│   ├── dashboard/         # Dashboard pages
│   ├── admin/            # Admin panel pages
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   ├── loading.tsx       # Global loading state
│   ├── error.tsx         # Global error boundary
│   ├── not-found.tsx     # 404 page
│   ├── sitemap.ts        # SEO sitemap
│   └── robots.ts         # SEO robots.txt
├── components/            # React components
│   ├── admin/           # Admin components
│   ├── companies/       # Company management components
│   ├── dashboard/       # Dashboard components
│   ├── immigration/     # Immigration components
│   ├── it-services/    # IT service components
│   ├── layout/         # Layout components
│   ├── marketing/       # Marketing page components
│   └── ui/             # shadcn/ui components
├── lib/                  # Utility functions
│   ├── auth.ts          # NextAuth configuration
│   ├── auth-helpers.ts  # Authentication utilities
│   ├── permissions.ts   # Role-based access control
│   ├── middleware/      # Middleware utilities
│   │   ├── auth.ts      # Auth middleware
│   │   └── rate-limit.ts # Rate limiting
│   ├── security/        # Security utilities
│   │   ├── validation.ts # Input validation
│   │   └── csrf.ts      # CSRF protection
│   ├── supabase/        # Supabase client utilities
│   ├── email/           # Email templates and sender
│   └── stripe/          # Stripe configuration
├── docs/                 # Documentation
│   ├── PRD.md           # Product Requirements Document
│   ├── TODO.md          # Task list
│   ├── PROGRESS.md      # Progress tracker
│   └── ...
└── public/              # Static assets
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account (for database)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd StartupWebsite-1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   - Copy `.env.example` to `.env.local`
   - Fill in all required environment variables:
     ```env
     # Database
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
     
     # Authentication
     NEXTAUTH_URL=http://localhost:3000
     NEXTAUTH_SECRET=your_nextauth_secret
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     
     # Stripe
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
     STRIPE_SECRET_KEY=your_stripe_secret_key
     STRIPE_WEBHOOK_SECRET=your_webhook_secret
     
     # Email (optional)
     RESEND_API_KEY=your_resend_api_key
     EMAIL_FROM=noreply@yourdomain.com
     
     # File Storage (optional)
     AWS_ACCESS_KEY_ID=your_aws_access_key
     AWS_SECRET_ACCESS_KEY=your_aws_secret_key
     AWS_S3_BUCKET_NAME=your_bucket_name
     AWS_REGION=your_aws_region
     ```

4. **Setup Database**
   - Create a Supabase project
   - Run the SQL scripts in `docs/database-schema.sql`
   - Configure Row Level Security (RLS) policies

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🗄️ Database Setup

The project uses Supabase for the database. See `docs/DATABASE_SETUP.md` for detailed setup instructions.

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and API keys
3. Run the database schema SQL from `docs/database-schema.sql`
4. Configure RLS policies

## 🔐 Authentication

Authentication is handled by NextAuth.js with Supabase adapter. Supports:
- ✅ Email/Password authentication
- ✅ Google OAuth
- ✅ Role-based access control (CLIENT, ATTORNEY, ACCOUNTANT, IT_ADMIN, ADMIN)

See `docs/AUTHENTICATION_SETUP.md` for detailed setup.

## 💳 Payment Integration

Stripe is integrated for payment processing. See `docs/STRIPE_SETUP.md` for complete setup guide.

Features:
- ✅ Package selection and checkout
- ✅ Subscription management
- ✅ Invoice generation
- ✅ Webhook handling

## 📚 Documentation

All project documentation is in the `docs/` folder:

- **PRD.md** - Complete Product Requirements Document
- **TODO.md** - Detailed task list for all phases
- **PROGRESS.md** - Progress tracking and metrics
- **ROADMAP.md** - Development timeline and milestones
- **DATABASE_SETUP.md** - Database setup guide
- **AUTHENTICATION_SETUP.md** - Authentication setup guide
- **STRIPE_SETUP.md** - Stripe payment integration guide
- **API_DOCUMENTATION.md** - API endpoints documentation

## 🎯 Development Phases

1. **Phase 1: Setup** ✅ Complete
2. **Phase 2: Marketing Site** ✅ Complete
3. **Phase 3: Authentication & User Management** ✅ Complete
4. **Phase 4: Dashboard Core** ✅ Complete
5. **Phase 5: Company Formation Module** ✅ Complete
6. **Phase 6: Immigration Module** ✅ Complete
7. **Phase 7: IT Services Module** ✅ Complete
8. **Phase 8: Payment Integration** ✅ Complete
9. **Phase 9: Admin Panel** ✅ Complete
10. **Phase 10: Polish & Launch** 🚧 In Progress

## ✨ Key Features

### For Clients
- Company formation wizard
- Visa application management
- IT service requests
- Document upload and management
- Real-time progress tracking
- Support ticket system
- Subscription management

### For Admins
- User management
- Company approval workflow
- Immigration case assignment
- Support ticket management
- Analytics dashboard
- Platform statistics

### Security Features
- ✅ Role-based access control
- ✅ Rate limiting on API routes
- ✅ Input validation and sanitization
- ✅ CSRF protection
- ✅ XSS prevention
- ✅ SQL injection protection (via Supabase)

### Performance Optimizations
- ✅ Code splitting with dynamic imports
- ✅ React.memo for expensive components
- ✅ Image optimization with Next.js Image
- ✅ Loading states and skeletons
- ✅ Error boundaries

### SEO
- ✅ Metadata on all pages
- ✅ Open Graph tags
- ✅ Twitter Card tags
- ✅ Sitemap generation
- ✅ Robots.txt configuration

## 🚀 Deployment

### Production Checklist

Before deploying to production:

1. **Environment Variables**
   - Set all production environment variables
   - Use secure secrets management
   - Enable production database

2. **Database**
   - Run migrations on production database
   - Configure RLS policies
   - Set up backups

3. **Email Service**
   - Configure production email service (Resend/SendGrid)
   - Test email delivery

4. **File Storage**
   - Configure production file storage (AWS S3/Cloudflare R2)
   - Set up CORS policies

5. **Stripe**
   - Switch to production Stripe account
   - Configure webhook endpoints
   - Test payment flows

6. **Domain & SSL**
   - Configure custom domain
   - Set up SSL certificates
   - Update NEXTAUTH_URL

7. **Monitoring**
   - Set up error tracking (Sentry)
   - Configure logging
   - Set up uptime monitoring

## 🧪 Testing

### Running Tests
```bash
npm run test        # Run unit tests
npm run test:e2e    # Run E2E tests
npm run test:coverage # Run with coverage
```

### Test Coverage Goals
- Unit tests: 80%+ coverage
- Integration tests for critical flows
- E2E tests for user journeys

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Submit a pull request

## 📄 License

ISC

---

**Last Updated:** December 2024
