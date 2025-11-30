# Corporate Tools API - GitHub Examples Reference

Based on the [official GitHub examples repository](https://github.com/corptools-api/CorpTools-API-Examples), here are key insights for implementation.

## Key Findings from GitHub Repository

### Environment Variables

According to the repository README, the examples use:
```env
ACCESS_KEY='<access-key>'
SECRET_KEY='<secret-key>'
API_URL='https://api.corporatetools.com'
```

**Note:** The examples use `ACCESS_KEY` and `SECRET_KEY` (not prefixed with `CORPTOOLS_`), but our implementation uses `CORPTOOLS_ACCESS_KEY` and `CORPTOOLS_SECRET_KEY` which is fine - we just need to map them correctly.

### Important Notes from Repository

1. **JWT Library Recommended**: The repository strongly recommends using a JWT library (which we're doing with `jsonwebtoken`)

2. **JWT Debugger**: They mention JWT has a helpful debugger on the homepage (https://jwt.io/) to test token structure

3. **Gitter Channel**: They recommend reaching out to api@corporatetools.com to get invited to a Gitter channel for fast communication with API maintainers

4. **Examples Available**: Examples are available in:
   - JavaScript
   - Python
   - PHP
   - Ruby
   - C#

## What to Check

### 1. Verify Token Structure

Use the JWT debugger at https://jwt.io/ to verify your token structure:
- Decode your generated token
- Verify the payload contains:
  - `access_key`: Your access key
  - `iat`: Issued at timestamp
  - `exp`: Expiration timestamp

### 2. Compare with Examples

The repository examples should show:
- Exact endpoint paths
- Request format
- Response format
- Error handling

### 3. Contact Support

Since you're getting 401 errors, it's recommended to:
1. **Email**: api@corporatetools.com
2. **Request**: Invitation to Gitter channel for faster support
3. **Include**: 
   - Your account email
   - That you're following the GitHub examples
   - The 401 authentication errors you're experiencing

## Next Steps

1. **Test Token at JWT.io**: 
   - Generate a token using our code
   - Paste it into https://jwt.io/
   - Verify the payload structure matches expected format

2. **Review JavaScript Examples**:
   - Check the actual JavaScript files in the repository
   - Compare endpoint paths
   - Compare request format

3. **Contact Support**:
   - Reach out to api@corporatetools.com
   - Request Gitter channel access
   - Ask for clarification on authentication

## Repository Links

- **Main Repository**: https://github.com/corptools-api/CorpTools-API-Examples
- **JavaScript Examples**: https://github.com/corptools-api/CorpTools-API-Examples/tree/master/javascript
- **JWT Debugger**: https://jwt.io/

---

**Last Updated:** November 26, 2025

