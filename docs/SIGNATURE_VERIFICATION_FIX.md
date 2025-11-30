# Fixing JWT Signature Verification Failure

## Problem

If signature verification fails on jwt.io, it means the secret key being used doesn't match what was used to sign the token.

## Common Causes

### 1. Quotes in .env.local File

**WRONG:**
```env
CORPTOOLS_SECRET_KEY="346afacd80fc237e42cc371a9701b462..."
```

**CORRECT:**
```env
CORPTOOLS_SECRET_KEY=346afacd80fc237e42cc371a9701b462...
```

### 2. Extra Spaces

**WRONG:**
```env
CORPTOOLS_SECRET_KEY = 346afacd80fc237e42cc371a9701b462...
CORPTOOLS_SECRET_KEY= 346afacd80fc237e42cc371a9701b462...
CORPTOOLS_SECRET_KEY=346afacd80fc237e42cc371a9701b462... 
```

**CORRECT:**
```env
CORPTOOLS_SECRET_KEY=346afacd80fc237e42cc371a9701b462...
```

### 3. Wrong Secret Key

- Double-check the SECRET_KEY in your Corporate Tools portal
- Make sure you copied the entire key (no truncation)
- Verify the key matches exactly

## How to Fix

### Step 1: Check Your .env.local File

Open `.env.local` and verify:

```env
CORPTOOLS_ACCESS_KEY=9526d5ce91ec521e97b83b925fb8e70ffea6370487f8def975cc546625decb91fd9d47bd1230c65e
CORPTOOLS_SECRET_KEY=346afacd80fc237e42cc371a9701b462ca98d395d51e462d81f1cdf245cdb9f7d23e4d99c85344b1
```

**Check for:**
- ✅ No quotes around values
- ✅ No spaces before/after the `=`
- ✅ No trailing spaces
- ✅ Keys are on separate lines

### Step 2: Restart Dev Server

After fixing `.env.local`:
1. Stop the dev server (Ctrl+C)
2. Start it again: `npm run dev`

### Step 3: Test Again

1. Visit: `http://localhost:3000/api/corptools/verify-token`
2. Copy the token
3. Go to https://jwt.io/
4. Paste token in "Encoded" section
5. In "Verify Signature", paste your SECRET_KEY **exactly as it appears in .env.local** (no quotes, no spaces)

### Step 4: Verify in Corporate Tools Portal

1. Log into: https://portal.corporatetools.com
2. Go to: Account Settings → API Management → API Keys
3. Verify your SECRET_KEY matches exactly what's in `.env.local`

## Updated Code

I've updated the code to automatically:
- Trim whitespace from keys
- Remove quotes if present
- Verify tokens locally before returning

This should handle most common issues automatically.

## If Still Failing

If signature verification still fails after fixing `.env.local`:

1. **Regenerate API Keys** in Corporate Tools portal
2. **Update .env.local** with new keys
3. **Restart dev server**
4. **Test again**

If it still fails, contact Corporate Tools support:
- Email: api@corporatetools.com
- Include: That signature verification is failing even with correct keys

---

**Last Updated:** November 26, 2025

