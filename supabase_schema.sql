-- Copy and paste this into the Supabase SQL Editor and run it

CREATE TABLE IF NOT EXISTS site_settings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  bank_name text,
  account_name text,
  account_number text,
  phone text,
  email text,
  whatsapp text,
  facebook text,
  instagram text,
  tiktok text,
  address text,
  hero_headline text,
  hero_subheadline text,
  about_text text,
  about_image text,
  why_choose_us_image text,
  graphics_training_price text,
  web_design_training_price text
);

CREATE TABLE IF NOT EXISTS services (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text,
  description text,
  benefits text[],
  original_price text,
  promo_price text,
  promo_enabled boolean
);

CREATE TABLE IF NOT EXISTS portfolio (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text,
  category text,
  description text,
  image_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text,
  role text,
  company text,
  text text,
  image_url text,
  status text DEFAULT 'approved',
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS what_i_do (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text,
  description text,
  image_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS payment_proofs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text,
  email text,
  service text,
  amount text,
  image_url text,
  date timestamp with time zone DEFAULT timezone('utc'::text, now()),
  status text DEFAULT 'pending'
);

-- Insert default site settings if it's empty
INSERT INTO site_settings (
  id, bank_name, account_name, account_number, phone, email, whatsapp, 
  hero_headline, hero_subheadline, about_text
) 
SELECT 
  gen_random_uuid(), 'OPAY', 'CHIEMEZIE CHIMUANYA', '8039542598', '08039542598', 'bennygrace2001@gmail.com', '08039542598',
  'Transforming Ideas Into Stunning Designs & AI-Powered Websites',
  'We help businesses, brands, and entrepreneurs stand out through professional graphics design, modern websites, branding, and digital innovation.',
  'BENNY GRACE CREATIVES is a trusted digital design and web development brand.'
WHERE NOT EXISTS (SELECT 1 FROM site_settings);

-- Disable Row Level Security (RLS) so the app can freely read and write
-- Since this is a personal portfolio app and you don't have user accounts set up for visitors
ALTER TABLE site_settings DISABLE ROW LEVEL SECURITY;
ALTER TABLE services DISABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio DISABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials DISABLE ROW LEVEL SECURITY;
ALTER TABLE what_i_do DISABLE ROW LEVEL SECURITY;
ALTER TABLE payment_proofs DISABLE ROW LEVEL SECURITY;
