# Troubleshooting Corporate Tools API Errors

## Common Error: "API_ERROR"

If you're getting `"error": "API_ERROR"`, this usually means:

1. **The API call was made but returned an error response**
2. **The API credentials might be incorrect**
3. **The API endpoint might have changed**
4. **There might be a network/connectivity issue**

## Steps to Debug

### 1. Check the Full Error Response

The updated test endpoint now includes `raw_response` in the error. Look for:
- `raw_response.error.code` - The actual error code from Corporate Tools
- `raw_response.error.message` - The actual error message
- `raw_response.error.details` - Additional error details

### 2. Verify Your Credentials

Check in your Corporate Tools portal:
- Log in at: https://portal.corporatetools.com
- Go to: Account Settings → API Management → API Keys
- Verify your ACCESS_KEY and SECRET_KEY match what's in `.env.local`

### 3. Check the API Endpoint

According to the documentation, the jurisdictions endpoint should be:
```
GET /resources/jurisdictions
```

Make sure the base URL is correct:
```
https://api.corporatetools.com
```

### 4. Test JWT Token Generation

The error might be in JWT token generation. Check:
- Are your credentials the correct length?
- Do they contain any special characters that need escaping?
- Are there any extra spaces in your `.env.local` file?

### 5. Check Server Logs

Look at the terminal where `npm run dev` is running. You should see:
- "Testing Corporate Tools API connection..."
- "API Response: ..." with the full response

This will show you exactly what the API is returning.

## Common Issues and Solutions

### Issue: "AUTHENTICATION_FAILED"
**Solution:** 
- Double-check your ACCESS_KEY and SECRET_KEY
- Make sure there are no extra spaces or quotes in `.env.local`
- Regenerate your API keys in the Corporate Tools portal

### Issue: "HTTP_404" or "RESOURCE_NOT_FOUND"
**Solution:**
- Check if the API endpoint path is correct
- Verify the API base URL is correct
- Check if the API version has changed

### Issue: "HTTP_401" or "HTTP_403"
**Solution:**
- Your API credentials might not have the right permissions
- Check your API key permissions in the Corporate Tools portal
- Make sure your account is active

### Issue: Network/Timeout Errors
**Solution:**
- Check your internet connection
- Verify the API URL is accessible: `https://api.corporatetools.com`
- Check if there's a firewall blocking the connection
- Try from a different network

## Next Steps

1. **Check the server logs** - Look at the terminal output for detailed error information
2. **Review the raw_response** - The error response now includes the full API response
3. **Verify credentials** - Double-check your API keys in the portal
4. **Contact Support** - If the issue persists, contact Corporate Tools support: api@corporatetools.com

## Getting More Debug Information

The test endpoint now logs:
- The full API response
- Request details
- Configuration status

Check your server terminal (where `npm run dev` is running) for these logs.

---

**Last Updated:** November 26, 2025

