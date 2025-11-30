# Database Setup Guide

## Prerequisites
- Supabase project created
- Supabase URL and API keys in `.env.local`

## Steps to Setup Database

### 1. Access Supabase SQL Editor

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**

### 2. Run the Database Schema

1. Open the file `docs/database-schema.sql`
2. Copy the entire contents
3. Paste into the Supabase SQL Editor
4. Click **Run** (or press Ctrl+Enter)

This will create:
- All required tables (Users, Companies, ImmigrationCases, etc.)
- All enums (Role, CompanyType, VisaType, etc.)
- All indexes for performance
- Row Level Security (RLS) policies
- Triggers for automatic `updated_at` timestamps

### 3. Verify Tables Created

1. Go to **Table Editor** in Supabase dashboard
2. You should see all tables listed:
   - users
   - companies
   - immigration_cases
   - it_services
   - documents
   - support_tickets
   - messages
   - timeline_events
   - packages
   - subscriptions

### 4. Verify RLS Policies

1. Go to **Authentication** > **Policies** in Supabase dashboard
2. Verify that RLS is enabled on all tables
3. Check that policies are created for each table

### 5. Test Database Connection

The application should now be able to connect to your Supabase database. Test by:

1. Starting the dev server: `npm run dev`
2. Check for any database connection errors in the console
3. Try accessing the homepage

## Environment Variables Required

Make sure your `.env.local` file has:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google OAuth (optional for now)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

## Troubleshooting

### Error: "relation does not exist"
- Make sure you ran the entire SQL schema file
- Check that all tables were created in the Table Editor

### Error: "permission denied"
- Check that RLS policies are set up correctly
- Verify your Supabase API keys are correct

### Error: "connection refused"
- Verify your `NEXT_PUBLIC_SUPABASE_URL` is correct
- Check that your Supabase project is active

## Next Steps

After database setup:
1. ✅ Database schema created
2. ⏳ Test authentication (NextAuth.js)
3. ⏳ Create test user
4. ⏳ Test database queries

---

**Last Updated:** November 20, 2024

