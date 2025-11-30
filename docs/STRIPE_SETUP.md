# Stripe Payment Integration Setup Guide

This guide will walk you through setting up Stripe for payment processing in your application.

## Prerequisites

- A Stripe account (free to create)
- Access to your application's environment variables
- Admin access to your Stripe Dashboard

## Step 1: Create Stripe Account

1. Go to [https://stripe.com](https://stripe.com)
2. Click **"Sign up"** or **"Start now"**
3. Fill in your business information:
   - Business name
   - Email address
   - Password
   - Country/Region
4. Verify your email address
5. Complete the onboarding process (business details, bank account, etc.)

## Step 2: Get Your API Keys

### For Development (Test Mode)

1. Log in to your [Stripe Dashboard](https://dashboard.stripe.com)
2. Make sure you're in **Test mode** (toggle in the top right)
3. Navigate to **Developers** → **API keys**
4. You'll see two keys:
   - **Publishable key** (starts with `pk_test_...`)
   - **Secret key** (starts with `sk_test_...`) - Click "Reveal test key" to see it

### For Production

1. Switch to **Live mode** in the Stripe Dashboard (toggle in top right)
2. Navigate to **Developers** → **API keys**
3. Get your live keys:
   - **Publishable key** (starts with `pk_live_...`)
   - **Secret key** (starts with `sk_live_...`)

⚠️ **Important**: Never commit your secret keys to version control!

## Step 3: Configure Environment Variables

Add these variables to your `.env.local` file:

```env
# Stripe Configuration (Test Mode)
STRIPE_SECRET_KEY=sk_test_your_test_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_test_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# App URL (for webhook callbacks and redirects)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### For Production

When deploying to production, update these in your hosting platform's environment variables:

```env
# Stripe Configuration (Live Mode)
STRIPE_SECRET_KEY=sk_live_your_live_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_live_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_production_webhook_secret_here

# Production App URL
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## Step 4: Set Up Webhook Endpoint

Webhooks allow Stripe to notify your application about payment events in real-time.

### For Local Development

#### Option A: Using Stripe CLI (Recommended)

1. **Install Stripe CLI**:
   - macOS: `brew install stripe/stripe-cli/stripe`
   - Windows: Download from [Stripe CLI releases](https://github.com/stripe/stripe-cli/releases)
   - Linux: See [Stripe CLI docs](https://stripe.com/docs/stripe-cli)

2. **Login to Stripe CLI**:
   ```bash
   stripe login
   ```
   This will open your browser to authorize the CLI.

3. **Forward webhooks to local server**:
   ```bash
   stripe listen --forward-to localhost:3000/api/checkout/webhook
   ```

4. **Copy the webhook signing secret**:
   The CLI will output something like:
   ```
   > Ready! Your webhook signing secret is whsec_xxxxxxxxxxxxx
   ```
   Copy this value to your `STRIPE_WEBHOOK_SECRET` in `.env.local`

#### Option B: Using ngrok (Alternative)

1. **Install ngrok**: [https://ngrok.com/download](https://ngrok.com/download)

2. **Start your Next.js server**:
   ```bash
   npm run dev
   ```

3. **Expose your local server**:
   ```bash
   ngrok http 3000
   ```

4. **Copy the HTTPS URL** (e.g., `https://abc123.ngrok.io`)

5. **Add webhook in Stripe Dashboard**:
   - Go to **Developers** → **Webhooks**
   - Click **"Add endpoint"**
   - Endpoint URL: `https://abc123.ngrok.io/api/checkout/webhook`
   - Select events to listen for (see Step 5)
   - Click **"Add endpoint"**
   - Copy the **Signing secret** to `STRIPE_WEBHOOK_SECRET`

### For Production

1. Go to **Developers** → **Webhooks** in Stripe Dashboard
2. Click **"Add endpoint"**
3. Enter your endpoint URL: `https://yourdomain.com/api/checkout/webhook`
4. Select events to listen for (see Step 5)
5. Click **"Add endpoint"**
6. Copy the **Signing secret** to your production environment variables

## Step 5: Select Webhook Events

When creating a webhook endpoint, select these events:

### Required Events:
- ✅ `checkout.session.completed` - Payment completed
- ✅ `customer.subscription.created` - New subscription created
- ✅ `customer.subscription.updated` - Subscription updated
- ✅ `customer.subscription.deleted` - Subscription cancelled
- ✅ `invoice.payment_succeeded` - Invoice paid successfully
- ✅ `invoice.payment_failed` - Invoice payment failed

### Optional Events (for advanced features):
- `payment_intent.succeeded` - Payment succeeded
- `payment_intent.payment_failed` - Payment failed
- `customer.subscription.trial_will_end` - Trial ending soon

## Step 6: Seed Packages in Database

Before users can purchase packages, you need to create them in your database.

### Using Supabase Dashboard:

1. Go to your Supabase project dashboard
2. Navigate to **Table Editor** → **packages**
3. Click **"Insert row"** and add packages:

**Starter Package:**
```sql
INSERT INTO packages (name, description, price, billing_cycle, features, is_active)
VALUES (
  'Starter',
  'Perfect for solo entrepreneurs starting their US business',
  299.00,
  'ONE_TIME',
  '["LLC Formation (any state)", "EIN (Tax ID) Application", "Operating Agreement Template", "State Filing Fees Included", "1 Month Email Support", "Basic Document Storage"]'::jsonb,
  true
);
```

**Professional Package:**
```sql
INSERT INTO packages (name, description, price, billing_cycle, features, is_active)
VALUES (
  'Professional',
  'Most popular for growing businesses with additional needs',
  499.00,
  'ONE_TIME',
  '["Everything in Starter", "C-Corp or S-Corp Option", "Registered Agent Service (1 Year)", "Custom Operating Agreement/Bylaws", "3 Months Email & Phone Support", "Immigration Consultation (30 min)", "Priority Document Processing", "Advanced Document Storage"]'::jsonb,
  true
);
```

**Enterprise Package (Monthly Subscription Example):**
```sql
INSERT INTO packages (name, description, price, billing_cycle, features, is_active)
VALUES (
  'Enterprise',
  'Complete solution with ongoing compliance and IT support',
  999.00,
  'MONTHLY',
  '["Everything in Professional", "Ongoing Compliance Management", "Annual Report Filing", "IT Infrastructure Setup", "Cloud Services (AWS/Azure/GCP)", "Google Workspace / Microsoft 365", "Dedicated Account Manager", "Priority 24/7 Support", "Unlimited Document Storage", "Custom Integrations"]'::jsonb,
  true
);
```

### Using SQL Editor:

1. Go to **SQL Editor** in Supabase
2. Run the INSERT statements above
3. Verify packages were created:
   ```sql
   SELECT * FROM packages WHERE is_active = true;
   ```

## Step 7: Test the Integration

### Test Cards (Stripe Test Mode)

Use these test card numbers in your checkout:

| Card Number | Description |
|------------|-------------|
| `4242 4242 4242 4242` | Success - Visa |
| `4000 0000 0000 0002` | Card declined |
| `4000 0025 0000 3155` | Requires 3D Secure authentication |
| `4000 0000 0000 9995` | Insufficient funds |

**Test Card Details:**
- **Expiry**: Any future date (e.g., `12/34`)
- **CVC**: Any 3 digits (e.g., `123`)
- **ZIP**: Any 5 digits (e.g., `12345`)

### Testing Checklist

- [ ] **Test One-Time Payment**:
  1. Go to `/packages`
  2. Click "Get Started" on Starter or Professional
  3. Complete checkout with test card `4242 4242 4242 4242`
  4. Verify redirect to success page
  5. Check Stripe Dashboard → Payments for the payment
  6. Check database `subscriptions` table for new record

- [ ] **Test Subscription Payment**:
  1. Select a package with `MONTHLY` or `ANNUAL` billing cycle
  2. Complete checkout
  3. Verify subscription created in Stripe Dashboard
  4. Check database for subscription record

- [ ] **Test Webhook Events**:
  1. Make a test payment
  2. Check Stripe CLI output (if using) or webhook logs in Dashboard
  3. Verify database was updated correctly

- [ ] **Test Subscription Cancellation**:
  1. Go to `/dashboard/billing`
  2. Click "Cancel Subscription"
  3. Verify status updated in database

- [ ] **Test Payment Failure**:
  1. Use card `4000 0000 0000 0002` (declined)
  2. Verify error handling
  3. Check webhook received `invoice.payment_failed`

## Step 8: Verify Webhook Security

Your webhook endpoint verifies signatures to ensure requests are from Stripe:

1. **Test webhook signature**:
   - Stripe CLI automatically includes correct signatures
   - For manual testing, use Stripe Dashboard → Webhooks → Send test webhook

2. **Check webhook logs**:
   - Stripe Dashboard → Developers → Webhooks
   - Click on your endpoint
   - View "Recent events" to see delivery status

3. **Common Issues**:
   - ❌ "Webhook signature verification failed" → Check `STRIPE_WEBHOOK_SECRET` is correct
   - ❌ "Webhook not received" → Check endpoint URL is accessible
   - ❌ "Event not handled" → Check event types are selected in webhook config

## Step 9: Go Live (Production)

When ready for production:

1. **Complete Stripe account verification**:
   - Add business information
   - Verify bank account
   - Complete identity verification

2. **Switch to Live Mode**:
   - Update environment variables with live keys
   - Update `NEXT_PUBLIC_APP_URL` to production domain
   - Set up production webhook endpoint

3. **Test with real card** (small amount):
   - Use your own card for a small test payment
   - Verify everything works end-to-end

4. **Monitor**:
   - Check Stripe Dashboard regularly
   - Monitor webhook delivery
   - Set up email alerts for failed payments

## Troubleshooting

### Common Issues

**Issue**: "Stripe API key is invalid"
- **Solution**: Check your API keys are correct and match the mode (test/live)

**Issue**: "Webhook signature verification failed"
- **Solution**: Ensure `STRIPE_WEBHOOK_SECRET` matches the webhook endpoint secret

**Issue**: "Package not found" error
- **Solution**: Verify packages are seeded in database and `is_active = true`

**Issue**: Webhooks not received
- **Solution**: 
  - Check webhook endpoint URL is correct
  - Verify endpoint is accessible (not behind firewall)
  - Check webhook events are selected
  - For local dev, ensure Stripe CLI is running

**Issue**: Subscription not created in database
- **Solution**: 
  - Check webhook is receiving events
  - Verify webhook handler is processing events correctly
  - Check database connection and permissions

## Additional Resources

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Testing Guide](https://stripe.com/docs/testing)
- [Stripe Webhooks Guide](https://stripe.com/docs/webhooks)
- [Stripe API Reference](https://stripe.com/docs/api)
- [Stripe Dashboard](https://dashboard.stripe.com)

## Security Best Practices

1. ✅ **Never commit API keys** to version control
2. ✅ **Use environment variables** for all secrets
3. ✅ **Verify webhook signatures** (already implemented)
4. ✅ **Use HTTPS** in production
5. ✅ **Rotate keys** if compromised
6. ✅ **Use test mode** during development
7. ✅ **Monitor webhook logs** for suspicious activity
8. ✅ **Set up rate limiting** on webhook endpoint (optional)

## Support

If you encounter issues:
1. Check Stripe Dashboard → Logs for errors
2. Review webhook delivery logs
3. Check application logs for errors
4. Consult [Stripe Support](https://support.stripe.com)

---

**Last Updated**: Phase 8 Implementation
**Status**: Ready for setup

