/**
 * Corporate Tools Data Synchronization
 * Handles syncing data between Corporate Tools API and local database
 */

import { getCorpToolsClient } from './client';
import { createClient } from '@/lib/supabase/server';

/**
 * Maps Corporate Tools entity type to local database entity type
 */
function mapEntityType(ctType: string): string {
  const typeMap: Record<string, string> = {
    'LLC': 'LLC',
    'Corporation': 'C_CORP',
    'C-Corp': 'C_CORP',
    'C_CORP': 'C_CORP',
    'S-Corp': 'S_CORP',
    'S_CORP': 'S_CORP',
    'LP': 'LP',
    'LLP': 'LLP',
  };
  return typeMap[ctType] || 'LLC';
}

/**
 * Maps Corporate Tools status to local database status
 */
function mapCorpToolsStatus(status: string): string {
  const statusMap: Record<string, string> = {
    'pending': 'PENDING',
    'in_progress': 'IN_PROGRESS',
    'active': 'ACTIVE',
    'completed': 'ACTIVE',
    'dissolved': 'DISSOLVED',
    'cancelled': 'CANCELLED',
  };
  return statusMap[status?.toLowerCase()] || 'PENDING';
}

/**
 * Syncs a company from Corporate Tools to local database
 * @param corptoolsCompanyId - The Corporate Tools company ID
 * @param userId - The user ID who owns the company
 * @returns The synced company data from local database
 */
export async function syncCompanyFromCorpTools(
  corptoolsCompanyId: string,
  userId: string
) {
  const corptools = getCorpToolsClient();
  const supabase = await createClient();

  // Get company from Corporate Tools
  const response = await corptools.getCompany(corptoolsCompanyId);
  
  if (!response.success || !response.data) {
    throw new Error(response.error?.message || 'Failed to fetch company from Corporate Tools');
  }

  const ctCompany = response.data;

  // Find existing company in local database
  const { data: existing } = await supabase
    .from('companies')
    .select('id')
    .eq('corptools_company_id', corptoolsCompanyId)
    .single();

  const companyData = {
    name: ctCompany.name || ctCompany.company_name,
    type: mapEntityType(ctCompany.entity_type),
    state: ctCompany.jurisdiction || ctCompany.jurisdiction_id,
    status: mapCorpToolsStatus(ctCompany.status),
    formation_date: ctCompany.formation_date || null,
    ein: ctCompany.ein || null,
    corptools_company_id: ctCompany.id,
    corptools_sync_status: 'SYNCED',
    last_synced_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  if (existing) {
    // Update existing company
    const { data, error } = await supabase
      .from('companies')
      .update(companyData)
      .eq('id', existing.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating company:', error);
      throw new Error(`Failed to update company: ${error.message}`);
    }
    return data;
  } else {
    // Create new company
    const { data, error } = await supabase
      .from('companies')
      .insert({
        ...companyData,
        user_id: userId,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating company:', error);
      throw new Error(`Failed to create company: ${error.message}`);
    }
    return data;
  }
}

/**
 * Syncs multiple companies from Corporate Tools
 * @param userId - The user ID
 * @param supabase - Supabase client instance
 */
export async function syncAllCompaniesFromCorpTools(
  userId: string,
  supabase: any
) {
  const corptools = getCorpToolsClient();
  
  // Get all companies from Corporate Tools
  const response = await corptools.getCompanies({
    page: 1,
    per_page: 100,
  });

  if (!response.success || !response.data) {
    console.error('Failed to fetch companies from Corporate Tools:', response.error);
    return;
  }

  const companies = Array.isArray(response.data) 
    ? response.data 
    : ((response.data as any)?.companies || []);

  // Sync each company
  for (const ctCompany of companies) {
    try {
      // Check if company exists locally
      const { data: existing } = await supabase
        .from('companies')
        .select('id, user_id')
        .eq('corptools_company_id', ctCompany.id)
        .single();

      const targetUserId = existing?.user_id || userId;

      const companyData = {
        name: ctCompany.name || ctCompany.company_name,
        type: mapEntityType(ctCompany.entity_type),
        state: ctCompany.jurisdiction || ctCompany.jurisdiction_id,
        status: mapCorpToolsStatus(ctCompany.status),
        formation_date: ctCompany.formation_date || null,
        ein: ctCompany.ein || null,
        corptools_company_id: ctCompany.id,
        corptools_sync_status: 'SYNCED',
        last_synced_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      if (existing) {
        // Update existing
        await supabase
          .from('companies')
          .update(companyData)
          .eq('id', existing.id);
      } else {
        // Insert new
        await supabase
          .from('companies')
          .insert({
            ...companyData,
            user_id: targetUserId,
          });
      }
    } catch (error) {
      console.error(`Error syncing company ${ctCompany.id}:`, error);
      // Continue with other companies even if one fails
    }
  }
}

/**
 * Updates sync status in database
 */
export async function updateSyncStatus(
  companyId: string,
  status: 'NOT_SYNCED' | 'SYNCING' | 'SYNCED' | 'SYNC_FAILED',
  error?: string
) {
  const supabase = await createClient();
  
  const updateData: any = {
    corptools_sync_status: status,
    last_synced_at: new Date().toISOString(),
  };

  if (error) {
    updateData.sync_error = error;
  }

  await supabase
    .from('companies')
    .update(updateData)
    .eq('id', companyId);
}

