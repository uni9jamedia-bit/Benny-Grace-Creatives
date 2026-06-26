-- Run this script in your Supabase SQL Editor

-- 1. Ensure Row Level Security (RLS) is enabled for the portfolio table
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;

-- 2. Grant table permissions to the 'authenticated' role
-- (This role is automatically assigned by Supabase to users who are logged in)
GRANT SELECT, INSERT ON portfolio TO authenticated;

-- Optional: Grant usage on the schema if it was somehow revoked
-- GRANT USAGE ON SCHEMA public TO authenticated;

-- 3. Remove the previous public policies for SELECT and INSERT if they exist
DROP POLICY IF EXISTS "Allow public read access on portfolio" ON portfolio;
DROP POLICY IF EXISTS "Allow public insert access on portfolio" ON portfolio;

-- 4. Create policies to strictly allow authenticated users to SELECT and INSERT
CREATE POLICY "Allow authenticated read access on portfolio" 
ON portfolio FOR SELECT 
TO authenticated 
USING (true);

CREATE POLICY "Allow authenticated insert access on portfolio" 
ON portfolio FOR INSERT 
TO authenticated 
WITH CHECK (true);

-- Note: If you also want to restrict UPDATE and DELETE, you can run similar commands:
-- DROP POLICY IF EXISTS "Allow public update access on portfolio" ON portfolio;
-- DROP POLICY IF EXISTS "Allow public delete access on portfolio" ON portfolio;
-- CREATE POLICY "Allow authenticated update access on portfolio" ON portfolio FOR UPDATE TO authenticated USING (true);
-- CREATE POLICY "Allow authenticated delete access on portfolio" ON portfolio FOR DELETE TO authenticated USING (true);
