-- Migration: Add Corporate Tools Integration Fields
-- Description: Adds fields to companies table for Corporate Tools API integration
-- Date: 2025-11-26

-- Add Corporate Tools integration fields to companies table
ALTER TABLE companies
ADD COLUMN IF NOT EXISTS corptools_company_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS corptools_order_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS corptools_sync_status VARCHAR(50) DEFAULT 'NOT_SYNCED',
ADD COLUMN IF NOT EXISTS last_synced_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS sync_error TEXT;

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_companies_corptools_id 
ON companies(corptools_company_id) 
WHERE corptools_company_id IS NOT NULL;

-- Create index for sync status queries
CREATE INDEX IF NOT EXISTS idx_companies_sync_status 
ON companies(corptools_sync_status) 
WHERE corptools_sync_status IS NOT NULL;

-- Add check constraint for sync status values
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'companies_sync_status_check'
  ) THEN
    ALTER TABLE companies
    ADD CONSTRAINT companies_sync_status_check 
    CHECK (corptools_sync_status IN ('NOT_SYNCED', 'SYNCING', 'SYNCED', 'SYNC_FAILED'));
  END IF;
END $$;

-- Add comment to columns
COMMENT ON COLUMN companies.corptools_company_id IS 'External company ID from Corporate Tools API';
COMMENT ON COLUMN companies.corptools_order_id IS 'Order ID from Corporate Tools API';
COMMENT ON COLUMN companies.corptools_sync_status IS 'Synchronization status with Corporate Tools API';
COMMENT ON COLUMN companies.last_synced_at IS 'Timestamp of last successful sync with Corporate Tools API';
COMMENT ON COLUMN companies.sync_error IS 'Error message if sync failed';

