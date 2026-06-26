import { supabase, hasSupabase } from './supabase';
import { Service, Project, Testimonial, SiteSettings, PaymentProof, WhatIDoItem } from '../types';

// Initial Mock Data (used if Supabase is not configured)
const defaultSettings: SiteSettings = {
  id: 'default',
  bankName: 'OPAY',
  accountName: 'CHIEMEZIE CHIMUANYA',
  accountNumber: '8039542598',
  phone: '08039542598',
  email: 'bennygrace2001@gmail.com',
  whatsapp: '08039542598',
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  tiktok: 'https://tiktok.com',
  address: 'No 1 Ukana Street, Omagba phase 2, Onitsha',
  heroHeadline: 'Transforming Ideas Into Stunning Designs & AI-Powered Websites',
  heroSubheadline: 'We help businesses, brands, and entrepreneurs stand out through professional graphics design, modern websites, branding, and digital innovation.',
  aboutText: 'BENNY GRACE CREATIVES is a trusted digital design and web development brand helping businesses grow online. We empower businesses and individuals through innovative graphic design and AI-powered digital solutions. Our vision is to become a leading digital creativity and AI web design brand in Africa.',
  aboutImage: 'https://i.ibb.co/Z6hQdsFZ/20260623-172115.jpg',
  whyChooseUsImage: 'https://i.ibb.co/GfnZRNW8/20260623-172216.jpg',
  graphicsTrainingPrice: '₦10,000',
  webDesignTrainingPrice: '₦50,000',
};

const defaultServices: Service[] = [
  { id: '1', title: 'Graphics Design', description: 'Professional flyers, posters, and banners for your brand.', benefits: ['High Resolution', 'Custom Concepts', 'Quick Turnaround'], originalPrice: '₦50,000', promoPrice: '₦35,000', promoEnabled: true },
  { id: '2', title: 'AI Web Design', description: 'Modern, AI-powered websites built for conversion.', benefits: ['SEO Optimized', 'Mobile Responsive', 'Fast Loading'], originalPrice: '₦150,000', promoPrice: '₦100,000', promoEnabled: true },
  { id: '3', title: 'Branding', description: 'Complete brand identity and corporate designs.', benefits: ['Logo Design', 'Brand Guidelines', 'Marketing Materials'], originalPrice: '₦80,000', promoEnabled: false },
];

const defaultProjects: Project[] = [
  { id: '1', title: 'E-Commerce Redesign', category: 'Web Design', description: 'A modern e-commerce platform.', imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '2', title: 'Brand Identity', category: 'Branding', description: 'Complete branding for a startup.', imageUrl: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

const defaultTestimonials: Testimonial[] = [
  { id: '1', name: 'John Doe', role: 'CEO', company: 'StartupX', text: 'Benny Grace Creatives transformed our brand identity completely. Highly recommended!', status: 'approved' },
  { id: '2', name: 'Jane Smith', role: 'Founder', company: 'EcoStore', text: 'The AI web design was fast, modern, and exactly what we needed to scale.', status: 'approved' },
];

const defaultWhatIDo: WhatIDoItem[] = [
  { id: '1', title: 'Graphics Design', description: 'Stunning visual designs including flyers, social media creatives, posters, and marketing collateral.', imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '2', title: 'Branding & Logo Design', description: 'Distinctive brand identities, custom logo marks, color palettes, and comprehensive brand guidelines.', imageUrl: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '3', title: 'Photography', description: 'Professional product photography, corporate headshots, event coverage, and creative studio portraits.', imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '4', title: 'Videography & Video Edits', description: 'High-definition video shooting, dynamic reels, cinematic commercials, and AI-enhanced video editing.', imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '5', title: 'AI Web Design', description: 'Responsive, fast-loading, SEO-friendly websites powered by modern AI technology for businesses and individuals.', imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '6', title: 'Medical Student Project Writing', description: 'Dedicated research assistance, structured thesis formatting, data analysis support, and project writing for medical students.', imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

// Local Storage Helpers
const getLocal = <T>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(stored);
};
const setLocal = <T>(key: string, value: T) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e: any) {
    console.error('Error saving to localStorage', e);
    if (e.name === 'QuotaExceededError') {
      alert('Local storage is full. Please clear some data or configure Supabase for unlimited storage.');
    }
  }
};

// Database API
export const db = {
  // Settings
  async getSettings(): Promise<SiteSettings> {
    if (hasSupabase) {
      const { data } = await supabase!.from('site_settings').select('*').single();
      if (data) {
        return {
          id: data.id, bankName: data.bank_name, accountName: data.account_name, accountNumber: data.account_number, phone: data.phone, email: data.email, whatsapp: data.whatsapp, facebook: data.facebook, instagram: data.instagram, tiktok: data.tiktok, address: data.address, heroHeadline: data.hero_headline, heroSubheadline: data.hero_subheadline, aboutText: data.about_text, aboutImage: data.about_image || defaultSettings.aboutImage, whyChooseUsImage: data.why_choose_us_image || defaultSettings.whyChooseUsImage, graphicsTrainingPrice: data.graphics_training_price || defaultSettings.graphicsTrainingPrice, webDesignTrainingPrice: data.web_design_training_price || defaultSettings.webDesignTrainingPrice
        };
      }
    }
    let localSettings = getLocal('site_settings', defaultSettings);
    if (localSettings.whyChooseUsImage === 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') {
      localSettings.whyChooseUsImage = 'https://i.ibb.co/GfnZRNW8/20260623-172216.jpg';
      setLocal('site_settings', localSettings);
    }
    if (localSettings.aboutImage === 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') {
      localSettings.aboutImage = 'https://i.ibb.co/Z6hQdsFZ/20260623-172115.jpg';
      setLocal('site_settings', localSettings);
    }
    if (!localSettings.graphicsTrainingPrice) {
      localSettings.graphicsTrainingPrice = '₦10,000';
      setLocal('site_settings', localSettings);
    }
    if (!localSettings.webDesignTrainingPrice) {
      localSettings.webDesignTrainingPrice = '₦50,000';
      setLocal('site_settings', localSettings);
    }
    return localSettings;
  },
  async updateSettings(settings: SiteSettings) {
    if (hasSupabase) {
      const payload = { id: settings.id, bank_name: settings.bankName, account_name: settings.accountName, account_number: settings.accountNumber, phone: settings.phone, email: settings.email, whatsapp: settings.whatsapp, facebook: settings.facebook, instagram: settings.instagram, tiktok: settings.tiktok, address: settings.address, hero_headline: settings.heroHeadline, hero_subheadline: settings.heroSubheadline, about_text: settings.aboutText, about_image: settings.aboutImage, why_choose_us_image: settings.whyChooseUsImage, graphics_training_price: settings.graphicsTrainingPrice, web_design_training_price: settings.webDesignTrainingPrice };
      const { error } = await supabase!.from('site_settings').upsert(payload);
      if (error) throw error;
    } else {
      setLocal('site_settings', settings);
    }
  },

  // Services
  async getServices(): Promise<Service[]> {
    if (hasSupabase) {
      const { data } = await supabase!.from('services').select('*');
      if (data) {
        return data.map(d => ({ id: d.id, title: d.title, description: d.description, benefits: d.benefits || [], originalPrice: d.original_price, promoPrice: d.promo_price, promoEnabled: d.promo_enabled }));
      }
    }
    return getLocal('services', defaultServices);
  },
  async addService(service: Omit<Service, 'id'>) {
    if (hasSupabase) {
      const payload = { title: service.title, description: service.description, benefits: service.benefits, original_price: service.originalPrice, promo_price: service.promoPrice, promo_enabled: service.promoEnabled };
      const { error } = await supabase!.from('services').insert([payload]);
      if (error) throw error;
    } else {
      const newService = { ...service, id: crypto.randomUUID() };
      const services = await this.getServices();
      setLocal('services', [...services, newService]);
    }
  },
  async updateService(service: Service) {
    if (hasSupabase) {
      const payload = { title: service.title, description: service.description, benefits: service.benefits, original_price: service.originalPrice, promo_price: service.promoPrice, promo_enabled: service.promoEnabled };
      const { error } = await supabase!.from('services').update(payload).eq('id', service.id);
      if (error) throw error;
    } else {
      const services = await this.getServices();
      setLocal('services', services.map(s => s.id === service.id ? service : s));
    }
  },
  async deleteService(id: string) {
    if (hasSupabase) {
      const { error } = await supabase!.from('services').delete().eq('id', id);
      if (error) throw error;
    } else {
      const services = await this.getServices();
      setLocal('services', services.filter(s => s.id !== id));
    }
  },

  // Portfolio
  async getPortfolio(): Promise<Project[]> {
    if (hasSupabase) {
      const { data } = await supabase!.from('portfolio').select('*');
      if (data) {
        return data.map(d => ({ id: d.id, title: d.title, category: d.category, description: d.description, imageUrl: d.image_url }));
      }
    }
    return getLocal('portfolio', defaultProjects);
  },
  async addProject(project: Omit<Project, 'id'>) {
    if (hasSupabase) {
      const payload = { title: project.title, category: project.category, description: project.description, image_url: project.imageUrl };
      const { error } = await supabase!.from('portfolio').insert([payload]);
      if (error) throw error;
    } else {
      const newProject = { ...project, id: crypto.randomUUID() };
      const projects = await this.getPortfolio();
      setLocal('portfolio', [...projects, newProject]);
    }
  },
  async updateProject(project: Project) {
    if (hasSupabase) {
      const payload = { title: project.title, category: project.category, description: project.description, image_url: project.imageUrl };
      const { error } = await supabase!.from('portfolio').update(payload).eq('id', project.id);
      if (error) throw error;
    } else {
      const projects = await this.getPortfolio();
      setLocal('portfolio', projects.map(p => p.id === project.id ? project : p));
    }
  },
  async deleteProject(id: string) {
    if (hasSupabase) {
      const { error } = await supabase!.from('portfolio').delete().eq('id', id);
      if (error) throw error;
    } else {
      const projects = await this.getPortfolio();
      setLocal('portfolio', projects.filter(p => p.id !== id));
    }
  },

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    if (hasSupabase) {
      const { data } = await supabase!.from('testimonials').select('*');
      if (data) return data.map((d: any) => ({ ...d, imageUrl: d.image_url || d.imageUrl, status: d.status || 'approved' }));
    }
    const local = getLocal('testimonials', defaultTestimonials);
    return local.map(t => ({ ...t, status: t.status || 'approved' }));
  },
  async addTestimonial(testimonial: Omit<Testimonial, 'id'>) {
    if (hasSupabase) {
      const status = testimonial.status || 'pending';
      const createdAt = new Date().toISOString();
      const payload = { name: testimonial.name, role: testimonial.role, company: testimonial.company, text: testimonial.text, image_url: testimonial.imageUrl, status: status, created_at: createdAt };
      const { error } = await supabase!.from('testimonials').insert([payload]);
      if (error) throw error;
    } else {
      const newTestimonial = { ...testimonial, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
      if (!newTestimonial.status) newTestimonial.status = 'pending';
      const testimonials = await this.getTestimonials();
      setLocal('testimonials', [...testimonials, newTestimonial]);
    }
  },
  async updateTestimonial(testimonial: Testimonial) {
    if (hasSupabase) {
      const payload = { name: testimonial.name, role: testimonial.role, company: testimonial.company, text: testimonial.text, image_url: testimonial.imageUrl, status: testimonial.status };
      const { error } = await supabase!.from('testimonials').update(payload).eq('id', testimonial.id);
      if (error) throw error;
    } else {
      const testimonials = await this.getTestimonials();
      setLocal('testimonials', testimonials.map(t => t.id === testimonial.id ? testimonial : t));
    }
  },
  async deleteTestimonial(id: string) {
    if (hasSupabase) {
      const { error } = await supabase!.from('testimonials').delete().eq('id', id);
      if (error) throw error;
    } else {
      const testimonials = await this.getTestimonials();
      setLocal('testimonials', testimonials.filter(t => t.id !== id));
    }
  },

  // Payment Proofs
  async submitPaymentProof(proof: Omit<PaymentProof, 'id' | 'createdAt' | 'status'>) {
    if (hasSupabase) {
      const payload = { full_name: proof.fullName, email: proof.email, phone: proof.phone, proof_url: proof.proofUrl, program: proof.program, status: 'pending' };
      const { error } = await supabase!.from('payment_proofs').insert([payload]);
      if (error) throw error;
    } else {
      const newProof: PaymentProof = { ...proof, id: crypto.randomUUID(), status: 'pending', createdAt: new Date().toISOString() };
      const proofs = getLocal<PaymentProof[]>('payment_proofs', []);
      setLocal('payment_proofs', [...proofs, newProof]);
    }
  },
  async getPaymentProofs(): Promise<PaymentProof[]> {
    if (hasSupabase) {
      const { data } = await supabase!.from('payment_proofs').select('*').order('created_at', { ascending: false });
      if (data) {
        return data.map(d => ({ id: d.id, fullName: d.full_name, email: d.email, phone: d.phone, proofUrl: d.proof_url, program: d.program, status: d.status as any, createdAt: d.created_at }));
      }
    }
    return getLocal<PaymentProof[]>('payment_proofs', []);
  },
  async updatePaymentProofStatus(id: string, status: 'approved' | 'rejected') {
    if (hasSupabase) {
      const { error } = await supabase!.from('payment_proofs').update({ status }).eq('id', id);
      if (error) throw error;
    } else {
      const proofs = await this.getPaymentProofs();
      setLocal('payment_proofs', proofs.map(p => p.id === id ? { ...p, status } : p));
    }
  },
  async deletePaymentProof(id: string) {
    if (hasSupabase) {
      await supabase!.from('payment_proofs').delete().eq('id', id);
    } else {
      const proofs = await this.getPaymentProofs();
      setLocal('payment_proofs', proofs.filter(p => p.id !== id));
    }
  },

  // What I Do
  async getWhatIDo(): Promise<WhatIDoItem[]> {
    if (hasSupabase) {
      const { data, error } = await supabase!.from('what_i_do').select('*').order('created_at', { ascending: true });
      if (error) {
        console.error("Error fetching What I Do:", error);
        return getLocal('what_i_do', defaultWhatIDo);
      }
      return (data || []).map(d => ({ id: d.id, title: d.title, description: d.description || '', imageUrl: d.image_url || '' }));
    }
    return getLocal('what_i_do', defaultWhatIDo);
  },
  async addWhatIDo(item: Omit<WhatIDoItem, 'id'>) {
    if (hasSupabase) {
      const payload = { title: item.title, description: item.description, image_url: item.imageUrl };
      const { error } = await supabase!.from('what_i_do').insert([payload]);
      if (error) throw error;
    } else {
      const newItem = { ...item, id: crypto.randomUUID() };
      const items = await this.getWhatIDo();
      setLocal('what_i_do', [...items, newItem]);
    }
  },
  async updateWhatIDo(item: WhatIDoItem) {
    if (hasSupabase) {
      const payload = { title: item.title, description: item.description, image_url: item.imageUrl };
      const { error } = await supabase!.from('what_i_do').update(payload).eq('id', item.id);
      if (error) throw error;
    } else {
      const items = await this.getWhatIDo();
      setLocal('what_i_do', items.map(i => i.id === item.id ? item : i));
    }
  },
  async deleteWhatIDo(id: string) {
    if (hasSupabase) {
      const { error } = await supabase!.from('what_i_do').delete().eq('id', id);
      if (error) throw error;
    } else {
      const items = await this.getWhatIDo();
      setLocal('what_i_do', items.filter(i => i.id !== id));
    }
  },
  
  // Sync Local Data to Supabase
  async syncLocalToSupabase() {
    if (!hasSupabase || !supabase) return false;

    try {
      // 1. Sync Settings
      const localSettings = getLocal('site_settings', defaultSettings);
      if (localSettings) {
        const payload = {
          id: localSettings.id || 'default-settings',
          bank_name: localSettings.bankName,
          account_name: localSettings.accountName,
          account_number: localSettings.accountNumber,
          phone: localSettings.phone,
          email: localSettings.email,
          whatsapp: localSettings.whatsapp,
          facebook: localSettings.facebook,
          instagram: localSettings.instagram,
          tiktok: localSettings.tiktok,
          address: localSettings.address,
          hero_headline: localSettings.heroHeadline,
          hero_subheadline: localSettings.heroSubheadline,
          about_text: localSettings.aboutText,
          about_image: localSettings.aboutImage,
          why_choose_us_image: localSettings.whyChooseUsImage,
          graphics_training_price: localSettings.graphicsTrainingPrice,
          web_design_training_price: localSettings.webDesignTrainingPrice,
        };
        await supabase.from('site_settings').upsert([payload]);
      }

      // 2. Sync Portfolio
      const localPortfolio = getLocal('portfolio', defaultProjects);
      if (localPortfolio.length > 0) {
        const toUpsert = localPortfolio.map(p => ({
          id: p.id.startsWith('temp-') ? undefined : p.id,
          title: p.title,
          category: p.category,
          description: p.description,
          image_url: p.imageUrl
        }));
        await supabase.from('portfolio').upsert(toUpsert, { onConflict: 'title' });
      }

      // 3. Sync Services
      const localServices = getLocal('services', defaultServices);
      if (localServices.length > 0) {
        const toUpsert = localServices.map(s => ({
          id: s.id.startsWith('temp-') ? undefined : s.id,
          title: s.title,
          description: s.description,
          benefits: s.benefits || [],
          original_price: s.originalPrice,
          promo_price: s.promoPrice,
          promo_enabled: s.promoEnabled
        }));
        await supabase.from('services').upsert(toUpsert, { onConflict: 'title' });
      }

      // 4. Sync Testimonials
      const localTestimonials = getLocal('testimonials', defaultTestimonials);
      if (localTestimonials.length > 0) {
        const toUpsert = localTestimonials.map(t => ({
          id: t.id.startsWith('temp-') ? undefined : t.id,
          name: t.name,
          role: t.role,
          company: t.company,
          text: t.text,
          image_url: t.imageUrl,
          status: t.status || 'approved'
        }));
        await supabase.from('testimonials').upsert(toUpsert, { onConflict: 'name' });
      }

      // 5. Sync What I Do
      const localWhatIDo = getLocal('what_i_do', defaultWhatIDo);
      if (localWhatIDo.length > 0) {
        const toUpsert = localWhatIDo.map(w => ({
          id: w.id.startsWith('temp-') ? undefined : w.id,
          title: w.title,
          description: w.description,
          image_url: w.imageUrl
        }));
        await supabase.from('what_i_do').upsert(toUpsert, { onConflict: 'title' });
      }

      return true;
    } catch (error) {
      console.error('Error syncing to Supabase:', error);
      return false;
    }
  }
};
