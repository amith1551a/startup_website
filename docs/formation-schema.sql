-- Formation Module Database Schema
-- Add this to your Supabase SQL Editor
-- Run this after the main database-schema.sql

-- Create Formation Enums
CREATE TYPE formation_status AS ENUM (
  'DRAFT',
  'IN_REVIEW',
  'DOCUMENTS_SIGNED',
  'PAYMENT_PENDING',
  'PAID',
  'PROCESSING',
  'COMPLETED',
  'CANCELLED'
);

CREATE TYPE entity_type AS ENUM (
  'LLC',
  'C_CORP',
  'S_CORP',
  'DAO_LLC'
);

CREATE TYPE formation_package AS ENUM (
  'STARTER',
  'SILVER_COMPLIANCE',
  'GOLD_STANDARDS'
);

-- Formations Table
CREATE TABLE formations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status formation_status DEFAULT 'DRAFT',
  
  -- Step 1: Entity Type
  entity_type entity_type NOT NULL,
  
  -- Step 2: State Selection
  state_of_formation VARCHAR(50) NOT NULL,
  is_us_resident BOOLEAN DEFAULT TRUE,
  
  -- Step 3: Company Details
  company_name VARCHAR(255),
  business_address JSONB,
  business_purpose TEXT,
  industry VARCHAR(255),
  
  -- Step 5: Package Selection
  selected_package formation_package,
  add_ons TEXT[] DEFAULT '{}',
  discount_code VARCHAR(50),
  
  -- Step 6: Additional Services
  additional_services TEXT[] DEFAULT '{}',
  
  -- Step 7: Agreements
  all_agreements_accepted BOOLEAN DEFAULT FALSE,
  
  -- Step 8: Payment
  billing_email VARCHAR(255),
  billing_address JSONB,
  payment_intent_id VARCHAR(255),
  total_amount DECIMAL(10, 2),
  paid_at TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Formation Members Table
CREATE TABLE formation_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  formation_id UUID NOT NULL REFERENCES formations(id) ON DELETE CASCADE,
  
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  address JSONB NOT NULL,
  ownership_percentage DECIMAL(5, 2) NOT NULL,
  role VARCHAR(100) NOT NULL,
  ssn TEXT, -- Encrypted field
  citizenship VARCHAR(100) NOT NULL,
  is_primary_contact BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Formation Agreements Table
CREATE TABLE formation_agreements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  formation_id UUID NOT NULL REFERENCES formations(id) ON DELETE CASCADE,
  
  document_id VARCHAR(255) NOT NULL,
  document_name VARCHAR(255) NOT NULL,
  document_url TEXT NOT NULL,
  agreed BOOLEAN DEFAULT FALSE,
  signed_by VARCHAR(255),
  signature TEXT,
  signed_at TIMESTAMP WITH TIME ZONE,
  ip_address VARCHAR(45),
  signed_pdf_url TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Indexes
CREATE INDEX idx_formations_user_id ON formations(user_id);
CREATE INDEX idx_formations_status ON formations(status);
CREATE INDEX idx_formation_members_formation_id ON formation_members(formation_id);
CREATE INDEX idx_formation_agreements_formation_id ON formation_agreements(formation_id);
CREATE INDEX idx_formation_agreements_document_id ON formation_agreements(document_id);

-- Add Updated At Triggers
CREATE TRIGGER update_formations_updated_at BEFORE UPDATE ON formations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_formation_members_updated_at BEFORE UPDATE ON formation_members
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_formation_agreements_updated_at BEFORE UPDATE ON formation_agreements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE formations ENABLE ROW LEVEL SECURITY;
ALTER TABLE formation_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE formation_agreements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for Formations
CREATE POLICY "Users can view own formations" ON formations
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own formations" ON formations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own formations" ON formations
    FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for Formation Members
CREATE POLICY "Users can view own formation members" ON formation_members
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM formations 
            WHERE id = formation_members.formation_id 
            AND user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create own formation members" ON formation_members
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM formations 
            WHERE id = formation_members.formation_id 
            AND user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update own formation members" ON formation_members
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM formations 
            WHERE id = formation_members.formation_id 
            AND user_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete own formation members" ON formation_members
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM formations 
            WHERE id = formation_members.formation_id 
            AND user_id = auth.uid()
        )
    );

-- RLS Policies for Formation Agreements
CREATE POLICY "Users can view own formation agreements" ON formation_agreements
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM formations 
            WHERE id = formation_agreements.formation_id 
            AND user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create own formation agreements" ON formation_agreements
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM formations 
            WHERE id = formation_agreements.formation_id 
            AND user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update own formation agreements" ON formation_agreements
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM formations 
            WHERE id = formation_agreements.formation_id 
            AND user_id = auth.uid()
        )
    );

