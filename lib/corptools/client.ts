/**
 * Corporate Tools API Client
 * Handles all communication with the Corporate Tools API
 */

import jwt from 'jsonwebtoken';
import axios, { AxiosInstance, AxiosError } from 'axios';
import { getCorpToolsConfig } from './config';
import { handleCorpToolsError, CorpToolsError } from './errors';

export interface CorpToolsResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any[];
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

class CorpToolsClient {
  private config: ReturnType<typeof getCorpToolsConfig>;
  private client: AxiosInstance;
  private tokenCache: { token: string; expiresAt: number } | null = null;


  constructor() {
    this.config = getCorpToolsConfig();
    
    this.client = axios.create({
      baseURL: this.config.apiUrl,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for token injection
    this.client.interceptors.request.use(async (config) => {
      const token = await this.getToken();
      config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired, clear cache and retry once
          this.tokenCache = null;
          const token = await this.getToken();
          if (error.config) {
            error.config.headers.Authorization = `Bearer ${token}`;
            return this.client.request(error.config);
          }
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Generate JWT token for Corporate Tools API
   * Tokens are cached and automatically refreshed when expired
   */
  private async getToken(): Promise<string> {
    // Check if cached token is still valid (with 5 minute buffer)
    if (this.tokenCache && this.tokenCache.expiresAt > Date.now() + 300000) {
      return this.tokenCache.token;
    }

    const now = Math.floor(Date.now() / 1000);
    const payload = {
      access_key: this.config.accessKey,
      iat: now,
      exp: now + 3600, // 1 hour expiration
    };

    // Sign with HS256 algorithm (default, but explicit for clarity)
    const token = jwt.sign(payload, this.config.secretKey, {
      algorithm: 'HS256',
    });
    this.tokenCache = {
      token,
      expiresAt: (now + 3600) * 1000,
    };

    return token;
  }

  /**
   * Make API request with error handling
   */
  private async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    endpoint: string,
    data?: any
  ): Promise<CorpToolsResponse<T>> {
    try {
      const response = await this.client.request<CorpToolsResponse<T>>({
        method,
        url: endpoint,
        data,
      });

      // Check if response indicates failure even with 200 status
      if (response.data && 'success' in response.data && !response.data.success) {
        return response.data;
      }

      return response.data;
    } catch (error) {
      // Enhanced error logging
      if (axios.isAxiosError(error)) {
        console.error('Axios Error Details:', {
          message: error.message,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          url: error.config?.url,
          method: error.config?.method,
        });
      }
      
      const corptoolsError = handleCorpToolsError(error);
      return {
        success: false,
        error: {
          code: corptoolsError.code,
          message: corptoolsError.message,
          details: {
            ...corptoolsError.details,
            axios_error: axios.isAxiosError(error) ? {
              status: error.response?.status,
              statusText: error.response?.statusText,
              data: error.response?.data,
            } : undefined,
          },
        },
      };
    }
  }

  // ==================== Companies API ====================

  async getCompanies(params?: {
    page?: number;
    per_page?: number;
    status?: string;
    jurisdiction_id?: string;
    search?: string;
  }): Promise<CorpToolsResponse> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/companies${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  async getCompany(companyId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/companies/${companyId}`);
  }

  async createCompany(data: {
    jurisdiction_id: string;
    company_name: string;
    entity_type: string;
    formation_type?: string;
    registered_agent?: {
      use_service: boolean;
      product_id: string;
    };
    management_structure?: string;
    members?: Array<{
      name: string;
      email: string;
      ownership_percentage: number;
    }>;
    business_purpose?: string;
    payment_method_id?: string;
  }): Promise<CorpToolsResponse> {
    return this.request('POST', '/companies', data);
  }

  async updateCompany(companyId: string, data: any): Promise<CorpToolsResponse> {
    return this.request('PUT', `/companies/${companyId}`, data);
  }

  // ==================== Registered Agent Products API ====================

  async getRegisteredAgentProducts(jurisdictionId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/registered-agent-products?jurisdiction_id=${jurisdictionId}`);
  }

  async getRegisteredAgentProduct(productId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/registered-agent-products/${productId}`);
  }

  // ==================== Documents API ====================

  async getDocuments(params?: {
    company_id?: string;
    status?: string;
    document_type?: string;
    date_from?: string;
    date_to?: string;
  }): Promise<CorpToolsResponse> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/documents${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  async getDocument(documentId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/documents/${documentId}`);
  }

  async downloadDocument(documentId: string): Promise<Buffer> {
    const token = await this.getToken();
    const response = await this.client.get(`/documents/${documentId}/download`, {
      responseType: 'arraybuffer',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return Buffer.from(response.data);
  }

  // ==================== Resources API ====================

  async getJurisdictions(): Promise<CorpToolsResponse> {
    return this.request('GET', '/resources/jurisdictions');
  }

  async getEntityTypes(jurisdictionId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/resources/entity-types?jurisdiction_id=${jurisdictionId}`);
  }

  async getFilingFees(jurisdictionId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/resources/filing-fees?jurisdiction_id=${jurisdictionId}`);
  }

  // ==================== Shopping Cart API ====================

  async getCart(): Promise<CorpToolsResponse> {
    return this.request('GET', '/shopping-cart');
  }

  async addToCart(data: {
    product_type: string;
    product_id?: string;
    company_id?: string;
    jurisdiction_id?: string;
    company_name?: string;
    entity_type?: string;
    registered_agent_product_id?: string;
    term_length?: number;
    quantity?: number;
    details?: any;
  }): Promise<CorpToolsResponse> {
    return this.request('POST', '/shopping-cart/items', data);
  }

  async updateCartItem(cartItemId: string, data: { quantity?: number }): Promise<CorpToolsResponse> {
    return this.request('PUT', `/shopping-cart/items/${cartItemId}`, data);
  }

  async removeFromCart(cartItemId: string): Promise<CorpToolsResponse> {
    return this.request('DELETE', `/shopping-cart/items/${cartItemId}`);
  }

  async checkout(data: {
    payment_method_id: string;
    billing_address?: any;
  }): Promise<CorpToolsResponse> {
    return this.request('POST', '/shopping-cart/checkout', data);
  }

  async clearCart(): Promise<CorpToolsResponse> {
    return this.request('DELETE', '/shopping-cart');
  }

  // ==================== Compliance Events API ====================

  async getComplianceEvents(companyId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/compliance-events?company_id=${companyId}`);
  }

  async getComplianceEvent(eventId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/compliance-events/${eventId}`);
  }

  async completeComplianceEvent(eventId: string, data: {
    completion_date?: string;
    notes?: string;
  }): Promise<CorpToolsResponse> {
    return this.request('POST', `/compliance-events/${eventId}/complete`, data);
  }

  // ==================== Services API ====================

  async getServices(params?: {
    company_id?: string;
    requires_attention?: boolean;
  }): Promise<CorpToolsResponse> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/services${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  async getService(serviceId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/services/${serviceId}`);
  }

  async updateService(serviceId: string, data: any): Promise<CorpToolsResponse> {
    return this.request('PUT', `/services/${serviceId}`, data);
  }

  async renewService(serviceId: string, data: {
    term_months: number;
    payment_method_id: string;
  }): Promise<CorpToolsResponse> {
    return this.request('POST', `/services/${serviceId}/renew`, data);
  }

  // ==================== Order Items API ====================

  async getOrderItems(params?: {
    status?: string;
    company_id?: string;
  }): Promise<CorpToolsResponse> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
    }
    const endpoint = `/order-items${queryParams.toString() ? `?${queryParams}` : ''}`;
    return this.request('GET', endpoint);
  }

  async getOrderItem(orderItemId: string): Promise<CorpToolsResponse> {
    return this.request('GET', `/order-items/${orderItemId}`);
  }

  async updateOrderItem(orderItemId: string, data: any): Promise<CorpToolsResponse> {
    return this.request('PUT', `/order-items/${orderItemId}`, data);
  }
}

// Singleton instance
let clientInstance: CorpToolsClient | null = null;

/**
 * Get the Corporate Tools API client instance (singleton)
 * @returns CorpToolsClient instance
 */
export function getCorpToolsClient(): CorpToolsClient {
  if (!clientInstance) {
    clientInstance = new CorpToolsClient();
  }
  return clientInstance;
}

export type { CorpToolsResponse };

