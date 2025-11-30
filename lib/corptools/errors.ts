/**
 * Corporate Tools API Error Handling
 */

export class CorpToolsError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = "CorpToolsError";
    Object.setPrototypeOf(this, CorpToolsError.prototype);
  }
}

export interface CorpToolsErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}

/**
 * Handles errors from Corporate Tools API responses
 * @param error - The error object from axios or API response
 * @returns CorpToolsError instance
 */
export function handleCorpToolsError(error: any): CorpToolsError {
  // Check if it's an API error response
  if (error?.response?.data?.error) {
    const apiError = error.response.data.error;
    return new CorpToolsError(
      apiError.code || 'API_ERROR',
      apiError.message || 'An error occurred with the Corporate Tools API',
      apiError.details
    );
  }

  // Check if it's already a CorpToolsErrorResponse
  if (error?.error) {
    return new CorpToolsError(
      error.error.code || 'UNKNOWN_ERROR',
      error.error.message || 'An unknown error occurred',
      error.error.details
    );
  }

  // Handle axios errors
  if (error?.response) {
    const status = error.response.status;
    const statusText = error.response.statusText;
    
    return new CorpToolsError(
      `HTTP_${status}`,
      `HTTP ${status}: ${statusText}`,
      { status, statusText }
    );
  }

  // Handle network errors
  if (error?.code === 'ECONNREFUSED' || error?.code === 'ETIMEDOUT') {
    return new CorpToolsError(
      'NETWORK_ERROR',
      'Unable to connect to Corporate Tools API. Please check your internet connection.',
      { code: error.code }
    );
  }

  // Generic error
  return new CorpToolsError(
    'UNKNOWN_ERROR',
    error?.message || 'An unknown error occurred',
    error
  );
}

/**
 * Maps Corporate Tools error codes to user-friendly messages
 */
export function getUserFriendlyErrorMessage(code: string): string {
  const errorMessages: Record<string, string> = {
    'AUTHENTICATION_FAILED': 'Authentication failed. Please check your API credentials.',
    'VALIDATION_ERROR': 'The request data is invalid. Please check your input.',
    'RESOURCE_NOT_FOUND': 'The requested resource was not found.',
    'INSUFFICIENT_FUNDS': 'Insufficient funds in your account.',
    'RATE_LIMIT_EXCEEDED': 'Too many requests. Please try again later.',
    'DUPLICATE_ENTRY': 'This resource already exists.',
    'PAYMENT_FAILED': 'Payment processing failed. Please try again.',
    'NETWORK_ERROR': 'Network error. Please check your connection and try again.',
    'HTTP_401': 'Unauthorized. Please check your API credentials.',
    'HTTP_403': 'Access forbidden. You may not have permission for this action.',
    'HTTP_404': 'Resource not found.',
    'HTTP_429': 'Too many requests. Please wait before trying again.',
    'HTTP_500': 'Server error. Please try again later.',
  };

  return errorMessages[code] || 'An error occurred. Please try again.';
}

