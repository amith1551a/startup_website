/**
 * Test Corporate Tools API Connection
 * 
 * Run this script to test your Corporate Tools API connection:
 * node scripts/test-corptools-connection.js
 * 
 * Or with npm:
 * npm run test:corptools
 */

const https = require('https');
const http = require('http');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const API_URL = process.env.CORPTOOLS_API_URL || 'https://api.corporatetools.com';
const ACCESS_KEY = process.env.CORPTOOLS_ACCESS_KEY;
const SECRET_KEY = process.env.CORPTOOLS_SECRET_KEY;

console.log('\n🔍 Testing Corporate Tools API Connection...\n');
console.log('API URL:', API_URL);
console.log('Has Access Key:', !!ACCESS_KEY);
console.log('Has Secret Key:', !!SECRET_KEY);
console.log('');

if (!ACCESS_KEY || !SECRET_KEY) {
  console.error('❌ ERROR: Missing API credentials!');
  console.error('Please ensure CORPTOOLS_ACCESS_KEY and CORPTOOLS_SECRET_KEY are set in .env.local');
  process.exit(1);
}

// Simple test - we'll use the Next.js endpoint instead
const testUrl = 'http://localhost:3000/api/corptools/test-connection';

console.log('Testing via Next.js endpoint:', testUrl);
console.log('Make sure your dev server is running (npm run dev)\n');

const client = testUrl.startsWith('https') ? https : http;

const req = client.get(testUrl, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const result = JSON.parse(data);
      
      if (result.success) {
        console.log('✅ SUCCESS!');
        console.log('Message:', result.message);
        console.log('Jurisdictions found:', result.data.jurisdictions_count);
        if (result.data.sample_jurisdictions?.length > 0) {
          console.log('\nSample jurisdictions:');
          result.data.sample_jurisdictions.forEach(j => {
            console.log(`  - ${j.name} (${j.id})`);
          });
        }
        console.log('\n🎉 Your Corporate Tools API is working correctly!');
      } else {
        console.log('❌ FAILED');
        console.log('Error:', result.error);
        console.log('Message:', result.message);
        if (result.details) {
          console.log('Details:', JSON.stringify(result.details, null, 2));
        }
      }
    } catch (error) {
      console.error('❌ Error parsing response:', error);
      console.log('Raw response:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Request failed:', error.message);
  console.error('\nMake sure:');
  console.error('1. Your dev server is running (npm run dev)');
  console.error('2. The server is accessible at http://localhost:3000');
});

req.end();

