# Corporate Tools API Credentials Verification

## Current Status

Based on the test results, we're getting:
- **401 Unauthorized** on `/account` and `/jurisdictions` endpoints
- **404 Not Found** on `/resources/jurisdictions` and other paths

This suggests:
1. **Authentication is being attempted** (we're getting 401, not connection errors)
2. **The JWT token might not be valid** or the credentials might be incorrect
3. **The endpoint paths might be different** than documented

## Verification Steps

### 1. Verify Your API Credentials

**In Corporate Tools Portal:**
1. Log in at: https://portal.corporatetools.com
2. Navigate to: Account Settings → API Management → API Keys
3. Verify:
   - Your ACCESS_KEY matches exactly what's in `.env.local`
   - Your SECRET_KEY matches exactly what's in `.env.local`
   - The keys are active (not revoked)
   - Your account has API access enabled

### 2. Check for Common Issues

**In your `.env.local` file:**
- ✅ No extra spaces before/after the values
- ✅ No quotes around the values (unless they're part of the key)
- ✅ Keys are on separate lines
- ✅ No special characters that need escaping

**Example of CORRECT format:**
```env
CORPTOOLS_ACCESS_KEY=9526d5ce91ec521e97b83b925fb8e70ffea6370487f8def975cc546625decb91fd9d47bd1230c65e
CORPTOOLS_SECRET_KEY=346afacd80fc237e42cc371a9701b462ca98d395d51e462d81f1cdf245cdb9f7d23e4d99c85344b1
```

**Example of INCORRECT format:**
```env
CORPTOOLS_ACCESS_KEY="9526d5ce91..."  # ❌ Quotes
CORPTOOLS_ACCESS_KEY = 9526d5ce91...  # ❌ Spaces around =
CORPTOOLS_ACCESS_KEY=9526d5ce91... # ❌ Trailing space
```

### 3. Test JWT Token Generation

Visit this endpoint to verify token generation:
```
http://localhost:3000/api/corptools/test-token
```

This will show:
- If the token is being generated correctly
- The token payload structure
- Credential information (preview only, for security)

### 4. Contact Corporate Tools Support

If credentials are correct but still getting 401:
- **Email:** api@corporatetools.com
- **Include:**
  - Your account email
  - That you're getting 401 Unauthorized
  - The endpoints you're trying to access
  - Ask them to verify your API keys are active

### 5. Check API Documentation

The API might have:
- Different endpoint paths than documented
- Different authentication requirements
- Version-specific endpoints (e.g., `/v1/...`)

Ask Corporate Tools support:
- What is the correct base URL?
- What are the correct endpoint paths?
- Are there any API version requirements?

## Next Steps

1. **Verify credentials** in Corporate Tools portal
2. **Test token generation** at `/api/corptools/test-token`
3. **Contact support** if credentials are correct
4. **Check for API updates** - the documentation might be outdated

---

**Last Updated:** November 26, 2025

