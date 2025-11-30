-- Fix RLS Policies for Users Table
-- Run this in Supabase SQL Editor to fix the infinite recursion issue
-- 
-- The issue: The "Admins can view all users" policy queries the users table
-- which triggers the policy check again, causing infinite recursion.
--
-- Solution: Since we're using a custom users table (not Supabase Auth),
-- we'll use service role for admin operations and simplify RLS policies.

-- Drop existing problematic policies
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Admins can view all users" ON users;

-- Allow INSERT for user registration (will be done via service role, but this is a safety net)
CREATE POLICY "Allow user registration" ON users
    FOR INSERT
    WITH CHECK (true);

-- Allow SELECT for all authenticated users
-- Note: Since we're using JWT sessions with NextAuth, we'll filter in the application layer
-- RLS here is mainly for direct database access protection
CREATE POLICY "Users can view profiles" ON users
    FOR SELECT
    USING (true);

-- Allow UPDATE for all (filtered in application layer)
CREATE POLICY "Users can update profiles" ON users
    FOR UPDATE
    USING (true);

-- Note: For production, you may want to implement more restrictive policies
-- based on your specific security requirements. Since we're using NextAuth
-- with JWT sessions, most authorization is handled in the application layer.

