-- Supabase SQL Schema for Benny Grace Creatives

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. site_settings Table
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    about_image TEXT,
    why_choose_us_image TEXT,
    graphics_training_price TEXT,
    web_design_training_price TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. services Table
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    benefits JSONB DEFAULT '[]'::jsonb,
    original_price TEXT,
    promo_price TEXT,
    promo_enabled BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. portfolio Table
CREATE TABLE IF NOT EXISTS public.portfolio (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    category TEXT,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 4. testimonials Table
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    role TEXT,
    company TEXT,
    text TEXT,
    image_url TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 5. payment_proofs Table
CREATE TABLE IF NOT EXISTS public.payment_proofs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    proof_url TEXT,
    program TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 6. what_i_do Table
CREATE TABLE IF NOT EXISTS public.what_i_do (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Set up Row Level Security (RLS) policies
-- Note: These policies allow completely public access for ease of setup.
-- You can tighten these in Supabase later for production if necessary.

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_proofs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.what_i_do ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Enable write access for all users" ON public.site_settings FOR ALL USING (true);

CREATE POLICY "Enable read access for all users" ON public.services FOR SELECT USING (true);
CREATE POLICY "Enable write access for all users" ON public.services FOR ALL USING (true);

CREATE POLICY "Enable read access for all users" ON public.portfolio FOR SELECT USING (true);
CREATE POLICY "Enable write access for all users" ON public.portfolio FOR ALL USING (true);

CREATE POLICY "Enable read access for all users" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Enable write access for all users" ON public.testimonials FOR ALL USING (true);

CREATE POLICY "Enable read access for all users" ON public.payment_proofs FOR SELECT USING (true);
CREATE POLICY "Enable write access for all users" ON public.payment_proofs FOR ALL USING (true);

CREATE POLICY "Enable read access for all users" ON public.what_i_do FOR SELECT USING (true);
CREATE POLICY "Enable write access for all users" ON public.what_i_do FOR ALL USING (true);
