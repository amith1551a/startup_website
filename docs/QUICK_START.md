# Quick Start Guide - Company Formation Module

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
npm install @radix-ui/react-checkbox
```

### Step 2: Setup Database

1. Open your Supabase project dashboard
2. Go to **SQL Editor**
3. Open the file `docs/formation-schema.sql`
4. Copy the entire SQL content
5. Paste into Supabase SQL Editor
6. Click **Run** (or press Ctrl+Enter)

This creates:
- `formations` table
- `formation_members` table  
- `formation_agreements` table
- All required enums and indexes
- Row Level Security policies

### Step 3: Verify Environment Variables

Make sure your `.env.local` has:

```env
# Stripe (for payments)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"

# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Test the Flow

1. Navigate to `http://localhost:3000/formation`
2. You'll be redirected to login if not authenticated
3. After login, you'll see Step 1: Entity Type Selection
4. Complete all 8 steps:
   - Step 1: Choose entity type (LLC, C-Corp, S-Corp, DAO LLC)
   - Step 2: Select formation state
   - Step 3: Enter company details
   - Step 4: Add members/owners
   - Step 5: Select service package
   - Step 6: Choose additional services (optional)
   - Step 7: Review and sign agreements
   - Step 8: Review and complete payment

## ✅ What's Working

- ✅ All 8 step pages are functional
- ✅ Auto-save after each step
- ✅ Draft recovery on page reload
- ✅ Progress tracking
- ✅ Form validation
- ✅ Payment integration (Stripe)
- ✅ Authentication integration
- ✅ Database persistence

## 🔧 Troubleshooting

### Issue: "Module not found: @radix-ui/react-checkbox"
**Solution**: Run `npm install @radix-ui/react-checkbox`

### Issue: "Table 'formations' does not exist"
**Solution**: Run the SQL schema in Supabase SQL Editor (Step 2 above)

### Issue: "Unauthorized" errors
**Solution**: 
- Make sure you're logged in
- Check that Supabase RLS policies are set up correctly
- Verify your Supabase credentials in `.env.local`

### Issue: Payment not working
**Solution**:
- Verify Stripe keys are set in `.env.local`
- Use Stripe test mode keys for development
- Check Stripe dashboard for errors

## 📝 Next Steps for Production

1. **Document Management**
   - Upload PDF documents to cloud storage (S3, Cloudflare R2)
   - Implement PDF viewer (consider `react-pdf`)
   - Generate signed PDF copies

2. **Email Notifications**
   - Set up email service (SendGrid, Resend, etc.)
   - Create email templates
   - Send confirmations after each step

3. **Security**
   - Encrypt SSN fields before storage
   - Add rate limiting to API endpoints
   - Implement CSRF protection

4. **Enhancements**
   - Company name availability checking
   - Address autocomplete
   - Real-time form validation
   - Admin dashboard

## 📚 Documentation

- Full setup guide: `docs/FORMATION_SETUP.md`
- Implementation details: `docs/FORMATION_IMPLEMENTATION_SUMMARY.md`
- Original specification: `docs/Companyformation.md`

## 🎯 Testing Checklist

- [ ] Can access `/formation` route
- [ ] Authentication redirect works
- [ ] All 8 steps are accessible
- [ ] Data saves after each step
- [ ] Draft loads on page reload
- [ ] Progress bar updates correctly
- [ ] Form validation works
- [ ] Payment flow works (test mode)
- [ ] Success page displays correctly

---

**Ready to go!** Start with Step 1 above and you'll be up and running in minutes.

