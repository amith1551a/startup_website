-- Database Schema for Business Platform
-- Supabase PostgreSQL Schema
-- Based on PRD requirements

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Enums
CREATE TYPE role_type AS ENUM ('CLIENT', 'ATTORNEY', 'ACCOUNTANT', 'IT_ADMIN', 'ADMIN');
CREATE TYPE company_type AS ENUM ('LLC', 'C_CORP', 'S_CORP');
CREATE TYPE company_status AS ENUM ('PENDING', 'IN_PROGRESS', 'ACTIVE', 'DISSOLVED');
CREATE TYPE visa_type AS ENUM ('E2', 'L1', 'O1', 'EB5', 'H1B', 'GREEN_CARD');
CREATE TYPE case_status AS ENUM ('CONSULTATION', 'DOCUMENT_COLLECTION', 'PREPARATION', 'REVIEW', 'FILED', 'INTERVIEW_SCHEDULED', 'APPROVED', 'DENIED');
CREATE TYPE it_service_type AS ENUM ('CLOUD_AWS', 'CLOUD_AZURE', 'CLOUD_GCP', 'GOOGLE_WORKSPACE', 'MICROSOFT_365', 'CYBERSECURITY', 'VPN', 'BACKUP', 'MONITORING');
CREATE TYPE service_status AS ENUM ('REQUESTED', 'SETUP_IN_PROGRESS', 'ACTIVE', 'SUSPENDED', 'CANCELLED');
CREATE TYPE document_category AS ENUM ('FORMATION', 'IMMIGRATION', 'TAX', 'FINANCIAL', 'IT', 'OTHER');
CREATE TYPE signature_status AS ENUM ('PENDING', 'SIGNED', 'EXPIRED');
CREATE TYPE priority_type AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');
CREATE TYPE ticket_status AS ENUM ('OPEN', 'IN_PROGRESS', 'WAITING_ON_CLIENT', 'RESOLVED', 'CLOSED');
CREATE TYPE ticket_category AS ENUM ('FORMATION', 'IMMIGRATION', 'IT_SUPPORT', 'ACCOUNTING', 'BILLING', 'OTHER');
CREATE TYPE billing_cycle AS ENUM ('MONTHLY', 'ANNUAL', 'ONE_TIME');
CREATE TYPE subscription_status AS ENUM ('ACTIVE', 'CANCELLED', 'PAST_DUE', 'PAUSED');

-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255),
  role role_type DEFAULT 'CLIENT',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Companies Table
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  type company_type NOT NULL,
  state VARCHAR(50) NOT NULL,
  ein VARCHAR(50),
  formation_date TIMESTAMP WITH TIME ZONE,
  status company_status DEFAULT 'PENDING',
  registered_agent VARCHAR(255),
  address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Immigration Cases Table
CREATE TABLE immigration_cases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  visa_type visa_type NOT NULL,
  status case_status DEFAULT 'CONSULTATION',
  progress INTEGER DEFAULT 0,
  attorney_id UUID REFERENCES users(id) ON DELETE SET NULL,
  next_deadline TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- IT Services Table
CREATE TABLE it_services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_type it_service_type NOT NULL,
  status service_status DEFAULT 'REQUESTED',
  monthly_cost DECIMAL(10, 2) NOT NULL,
  setup_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Documents Table
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  file_name VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_type VARCHAR(50) NOT NULL,
  category document_category NOT NULL,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  immigration_case_id UUID REFERENCES immigration_cases(id) ON DELETE CASCADE,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  requires_signature BOOLEAN DEFAULT FALSE,
  signature_status signature_status
);

-- Support Tickets Table
CREATE TABLE support_tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  priority priority_type DEFAULT 'MEDIUM',
  status ticket_status DEFAULT 'OPEN',
  category ticket_category NOT NULL,
  it_service_id UUID REFERENCES it_services(id) ON DELETE SET NULL,
  assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Messages Table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ticket_id UUID REFERENCES support_tickets(id) ON DELETE CASCADE,
  immigration_case_id UUID REFERENCES immigration_cases(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Timeline Events Table
CREATE TABLE timeline_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  immigration_case_id UUID NOT NULL REFERENCES immigration_cases(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  date TIMESTAMP WITH TIME ZONE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Packages Table
CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  features JSONB NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  billing_cycle billing_cycle NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscriptions Table
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  package_id UUID NOT NULL REFERENCES packages(id) ON DELETE RESTRICT,
  status subscription_status DEFAULT 'ACTIVE',
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  next_billing_date TIMESTAMP WITH TIME ZONE,
  stripe_subscription_id VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Indexes for Performance
CREATE INDEX idx_companies_user_id ON companies(user_id);
CREATE INDEX idx_companies_status ON companies(status);
CREATE INDEX idx_immigration_cases_user_id ON immigration_cases(user_id);
CREATE INDEX idx_immigration_cases_attorney_id ON immigration_cases(attorney_id);
CREATE INDEX idx_immigration_cases_status ON immigration_cases(status);
CREATE INDEX idx_it_services_user_id ON it_services(user_id);
CREATE INDEX idx_documents_company_id ON documents(company_id);
CREATE INDEX idx_documents_immigration_case_id ON documents(immigration_case_id);
CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_support_tickets_assigned_to ON support_tickets(assigned_to);
CREATE INDEX idx_messages_ticket_id ON messages(ticket_id);
CREATE INDEX idx_messages_immigration_case_id ON messages(immigration_case_id);
CREATE INDEX idx_timeline_events_immigration_case_id ON timeline_events(immigration_case_id);
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);

-- Create Updated At Trigger Function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add Updated At Triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_immigration_cases_updated_at BEFORE UPDATE ON immigration_cases
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_it_services_updated_at BEFORE UPDATE ON it_services
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_support_tickets_updated_at BEFORE UPDATE ON support_tickets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_packages_updated_at BEFORE UPDATE ON packages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON subscriptions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE immigration_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE it_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE timeline_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- Users: Users can read their own data, admins can read all
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all users" ON users
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'ADMIN'
        )
    );

-- Companies: Users can manage their own companies
CREATE POLICY "Users can view own companies" ON companies
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own companies" ON companies
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own companies" ON companies
    FOR UPDATE USING (auth.uid() = user_id);

-- Immigration Cases: Users can manage their own cases, attorneys can view assigned cases
CREATE POLICY "Users can view own cases" ON immigration_cases
    FOR SELECT USING (auth.uid() = user_id OR auth.uid() = attorney_id);

CREATE POLICY "Users can create own cases" ON immigration_cases
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Attorneys can update assigned cases" ON immigration_cases
    FOR UPDATE USING (
        auth.uid() = user_id OR 
        (auth.uid() = attorney_id AND EXISTS (
            SELECT 1 FROM users WHERE id = auth.uid() AND role = 'ATTORNEY'
        ))
    );

-- IT Services: Users can manage their own services
CREATE POLICY "Users can view own IT services" ON it_services
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own IT services" ON it_services
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Documents: Users can view documents related to their companies/cases
CREATE POLICY "Users can view related documents" ON documents
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM companies WHERE id = documents.company_id AND user_id = auth.uid()
        ) OR
        EXISTS (
            SELECT 1 FROM immigration_cases WHERE id = documents.immigration_case_id AND user_id = auth.uid()
        )
    );

-- Support Tickets: Users can view their own tickets
CREATE POLICY "Users can view own tickets" ON support_tickets
    FOR SELECT USING (auth.uid() = user_id OR auth.uid() = assigned_to);

CREATE POLICY "Users can create own tickets" ON support_tickets
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Messages: Users can view messages in their tickets/cases
CREATE POLICY "Users can view related messages" ON messages
    FOR SELECT USING (
        auth.uid() = sender_id OR
        EXISTS (
            SELECT 1 FROM support_tickets 
            WHERE id = messages.ticket_id AND (user_id = auth.uid() OR assigned_to = auth.uid())
        ) OR
        EXISTS (
            SELECT 1 FROM immigration_cases 
            WHERE id = messages.immigration_case_id AND (user_id = auth.uid() OR attorney_id = auth.uid())
        )
    );

-- Timeline Events: Users can view events for their cases
CREATE POLICY "Users can view case timeline" ON timeline_events
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM immigration_cases 
            WHERE id = timeline_events.immigration_case_id 
            AND (user_id = auth.uid() OR attorney_id = auth.uid())
        )
    );

-- Packages: Public read access
CREATE POLICY "Anyone can view packages" ON packages
    FOR SELECT USING (is_active = TRUE);

-- Subscriptions: Users can view their own subscriptions
CREATE POLICY "Users can view own subscriptions" ON subscriptions
    FOR SELECT USING (auth.uid() = user_id);

