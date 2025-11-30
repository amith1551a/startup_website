# Authentication Setup Guide

## Overview

Authentication is configured using NextAuth.js with Supabase adapter. The system supports:
- Email/Password authentication
- Google OAuth (optional)
- JWT-based sessions

## Configuration Files

### 1. `lib/auth.ts`
Main NextAuth configuration file with:
- Supabase adapter setup
- Google OAuth provider
- Credentials provider (email/password)
- JWT session strategy
- Custom callbacks for role management

### 2. `app/api/auth/[...nextauth]/route.ts`
NextAuth API route handler

### 3. `middleware.ts`
Supabase session refresh middleware

### 4. `lib/auth-helpers.ts`
Password hashing utilities (bcrypt)

## Environment Variables

Required in `.env.local`:

```env
# Supabase (Required)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# NextAuth (Required)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-a-random-secret-here"

# Google OAuth (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Generating NEXTAUTH_SECRET

You can generate a secure secret using:
```bash
openssl rand -base64 32
```

Or use an online generator: https://generate-secret.vercel.app/32

## API Endpoints

### Registration
**POST** `/api/auth/register`

Request body:
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "name": "John Doe"
}
```

Response (201):
```json
{
  "message": "User created successfully",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "CLIENT"
  }
}
```

### Login
**POST** `/api/auth/signin` (handled by NextAuth)

Use NextAuth's signIn function from `next-auth/react`

### Logout
**POST** `/api/auth/signout` (handled by NextAuth)

Use NextAuth's signOut function from `next-auth/react`

## Usage in Components

### Client Components

```tsx
"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;

  if (session) {
    return (
      <>
        <p>Signed in as {session.user?.email}</p>
        <button onClick={() => signOut()}>Sign out</button>
      </>
    );
  }

  return (
    <>
      <p>Not signed in</p>
      <button onClick={() => signIn()}>Sign in</button>
    </>
  );
}
```

### Server Components

```tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function ServerComponent() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p>Not authenticated</p>;
  }

  return <p>Welcome, {session.user?.name}!</p>;
}
```

## Protected Routes

### Using Middleware

The `middleware.ts` file automatically refreshes Supabase sessions. For route protection, you can extend it:

```tsx
// middleware.ts
export async function middleware(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // ... existing code
}
```

### Using Server Components

```tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function ProtectedPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return <div>Protected content</div>;
}
```

## Role-Based Access

User roles are stored in the session:

```tsx
const session = await getServerSession(authOptions);

if (session?.user?.role === "ADMIN") {
  // Admin-only content
}
```

Available roles:
- `CLIENT` - Default role for regular users
- `ATTORNEY` - Immigration attorneys
- `ACCOUNTANT` - Accounting professionals
- `IT_ADMIN` - IT service administrators
- `ADMIN` - Platform administrators

## Testing Authentication

### 1. Test Registration

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "testpassword123",
    "name": "Test User"
  }'
```

### 2. Test Login

Use the NextAuth sign-in page at `/api/auth/signin` or implement a custom login form.

### 3. Verify Session

Check that the session is created and stored correctly.

## Next Steps

1. ✅ Authentication configuration complete
2. ⏳ Create login page (`/app/login/page.tsx`)
3. ⏳ Create signup page (`/app/signup/page.tsx`)
4. ⏳ Test authentication flow
5. ⏳ Implement password reset functionality
6. ⏳ Add email verification

---

**Last Updated:** November 20, 2024

