# Environment Variables Check

## Required Environment Variables

Make sure your `.env.local` file contains these variables with the exact names:

```env
# Supabase (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL="https://your-project-id.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-here"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key-here"

# NextAuth (REQUIRED)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
```

## Important Notes

1. **Variable Names Must Match Exactly:**
   - `NEXT_PUBLIC_SUPABASE_URL` (not `SUPABASE_URL`)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (not `SUPABASE_ANON_KEY`)
   - The `NEXT_PUBLIC_` prefix is required for client-side access

2. **No Quotes Needed:**
   ```env
   # Correct
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   
   # Wrong
   NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"
   ```

3. **No Spaces Around Equals:**
   ```env
   # Correct
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   
   # Wrong
   NEXT_PUBLIC_SUPABASE_URL = https://xxx.supabase.co
   ```

4. **Restart Dev Server:**
   After adding/changing environment variables, you must:
   - Stop the dev server (Ctrl+C)
   - Start it again: `npm run dev`

## How to Get Supabase Credentials

1. Go to your Supabase project dashboard
2. Click **Settings** (gear icon) in the left sidebar
3. Click **API** under Project Settings
4. You'll find:
   - **Project URL** → Use for `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → Use for `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → Use for `SUPABASE_SERVICE_ROLE_KEY`

## Troubleshooting

### Error: "Your project's URL and Key are required"
- Check that variables are in `.env.local` (not `.env`)
- Check that variable names match exactly
- Restart the dev server
- Check for typos in the values

### Error: "Environment variable not found"
- Make sure file is named `.env.local` (not `.env` or `.env.example`)
- Check that file is in the root directory (same level as `package.json`)
- Restart the dev server

---

**Last Updated:** November 20, 2024

