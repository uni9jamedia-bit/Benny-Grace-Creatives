-- Run this in your Supabase SQL Editor

-- 1. Create Tables
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL UNIQUE,
    description TEXT,
    benefits JSONB,
    original_price TEXT,
    promo_price TEXT,
    promo_enabled BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE portfolio (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL UNIQUE,
    category TEXT,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    role TEXT,
    text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE what_i_do (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE site_settings (
    id TEXT PRIMARY KEY DEFAULT 'default',
    bank_name TEXT,
    account_name TEXT,
    account_number TEXT,
    phone TEXT,
    email TEXT,
    whatsapp TEXT,
    facebook TEXT,
    instagram TEXT,
    tiktok TEXT,
    address TEXT,
    hero_headline TEXT,
    hero_subheadline TEXT,
    about_text TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE payment_proofs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    proof_url TEXT,
    program TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Initial Data
INSERT INTO site_settings (id, bank_name, account_name, account_number, phone, email, whatsapp, address, hero_headline, hero_subheadline)
VALUES (
    'default', 
    'OPAY', 
    'CHIEMEZIE CHIMUANYA', 
    '8039542598', 
    '08039542598', 
    'bennygrace2001@gmail.com', 
    '08039542598', 
    'No 1 Ukana Street, Omagba phase 2, Onitsha',
    'Transforming Ideas Into Stunning Designs & AI-Powered Websites',
    'We help businesses, brands, and entrepreneurs stand out through professional graphics design, modern websites, branding, and digital innovation.'
) ON CONFLICT DO NOTHING;

-- 3. Row Level Security (RLS)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_proofs ENABLE ROW LEVEL SECURITY;
ALTER TABLE what_i_do ENABLE ROW LEVEL SECURITY;

-- Public can read everything except payment proofs
CREATE POLICY "Public can read services" ON services FOR SELECT USING (true);
CREATE POLICY "Public can read portfolio" ON portfolio FOR SELECT USING (true);
CREATE POLICY "Public can read testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Public can read settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public can read what_i_do" ON what_i_do FOR SELECT USING (true);

-- Public can insert payment proofs
CREATE POLICY "Public can insert payment proofs" ON payment_proofs FOR INSERT WITH CHECK (true);

-- Admin can do everything (requires authentication)
CREATE POLICY "Admin full access services" ON services FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access portfolio" ON portfolio FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access payment_proofs" ON payment_proofs FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access what_i_do" ON what_i_do FOR ALL USING (auth.role() = 'authenticated');
