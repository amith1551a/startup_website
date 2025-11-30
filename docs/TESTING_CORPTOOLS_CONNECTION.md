# Testing Corporate Tools API Connection

## Quick Test (Easiest Method)

### Step 1: Make sure dev server is running

If it's not already running, start it:
```bash
npm run dev
```

### Step 2: Open your browser

Visit this URL:
```
http://localhost:3000/api/corptools/test-connection
```

### Step 3: Check the response

You should see a JSON response. If successful, you'll see:
```json
{
  "success": true,
  "message": "✅ Corporate Tools API connection successful!",
  "data": {
    "jurisdictions_count": 50,
    "api_url": "https://api.corporatetools.com",
    "sample_jurisdictions": [...]
  }
}
```

If there's an error, you'll see details about what went wrong.

---

## Alternative: Using curl (Command Line)

### Windows (PowerShell)
```powershell
curl http://localhost:3000/api/corptools/test-connection
```

### Mac/Linux
```bash
curl http://localhost:3000/api/corptools/test-connection
```

---

## Alternative: Using the Test Script

### Step 1: Install dotenv (if not already installed)
```bash
npm install dotenv --save-dev
```

### Step 2: Run the test script
```bash
npm run test:corptools
```

---

## What to Check

### ✅ Success Indicators:
- `"success": true`
- `jurisdictions_count` > 0
- No error messages

### ❌ Common Issues:

1. **"Configuration error"**
   - Check that `.env.local` has all required variables:
     - `CORPTOOLS_ACCESS_KEY`
     - `CORPTOOLS_SECRET_KEY`
     - `CORPTOOLS_API_URL`

2. **"AUTHENTICATION_FAILED"**
   - Your API credentials may be incorrect
   - Check that the keys in `.env.local` match your Corporate Tools portal

3. **"Network error" or connection timeout**
   - Check your internet connection
   - Verify the API URL is correct
   - Check if Corporate Tools API is accessible

4. **"Unauthorized" (401)**
   - This is for the authenticated endpoint (`/api/corptools/test`)
   - Use `/api/corptools/test-connection` instead for quick testing

---

## Testing with Authentication

If you want to test the authenticated endpoint:

1. **Log in to your application** at `http://localhost:3000/login`

2. **Visit the authenticated test endpoint:**
   ```
   http://localhost:3000/api/corptools/test
   ```

This endpoint requires you to be logged in and will use your session.

---

## Next Steps After Successful Test

Once the connection test is successful:

1. ✅ API credentials are working
2. ✅ You can proceed with integration
3. ✅ Test other endpoints (jurisdictions, entity types, etc.)
4. ✅ Start integrating with your formation flow

---

## Troubleshooting

### Dev server not starting?
- Check if port 3000 is already in use
- Try: `npm run dev` in a new terminal

### Environment variables not loading?
- Make sure `.env.local` is in the project root
- Restart the dev server after changing `.env.local`
- Check for typos in variable names

### Still having issues?
- Check the browser console for errors
- Check the terminal where `npm run dev` is running for server errors
- Verify your API credentials in the Corporate Tools portal

---

**Last Updated:** November 26, 2025

