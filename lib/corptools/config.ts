/**
 * Corporate Tools API Configuration
 * Validates and exports configuration for Corporate Tools API integration
 */

export interface CorpToolsConfig {
  accessKey: string;
  secretKey: string;
  apiUrl: string;
  webhookSecret?: string;
}

/**
 * Validates that all required Corporate Tools environment variables are set
 * @throws Error if any required variables are missing
 */
export function validateCorpToolsConfig(): void {
  const required = [
    'CORPTOOLS_ACCESS_KEY',
    'CORPTOOLS_SECRET_KEY',
    'CORPTOOLS_API_URL'
  ];
  
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(
      `Missing required Corporate Tools environment variables: ${missing.join(', ')}`
    );
  }
}

/**
 * Gets the Corporate Tools configuration from environment variables
 * @returns CorpToolsConfig object
 * @throws Error if configuration is invalid
 */
export function getCorpToolsConfig(): CorpToolsConfig {
  validateCorpToolsConfig();
  
  // Trim whitespace and remove quotes that might be in .env file
  const accessKey = process.env.CORPTOOLS_ACCESS_KEY!.trim().replace(/^["']|["']$/g, '');
  const secretKey = process.env.CORPTOOLS_SECRET_KEY!.trim().replace(/^["']|["']$/g, '');
  
  return {
    accessKey,
    secretKey,
    apiUrl: (process.env.CORPTOOLS_API_URL || 'https://api.corporatetools.com').trim(),
    webhookSecret: process.env.CORPTOOLS_WEBHOOK_SECRET?.trim(),
  };
}

