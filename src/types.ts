export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  originalPrice: string;
  promoPrice?: string;
  promoEnabled: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  text: string;
  imageUrl?: string;
  status?: 'pending' | 'approved' | 'rejected';
  createdAt?: string;
}

export interface SiteSettings {
  id: string; // usually 'default'
  bankName: string;
  accountName: string;
  accountNumber: string;
  phone: string;
  email: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  address: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutText: string;
  aboutImage?: string;
  whyChooseUsImage: string;
  graphicsTrainingPrice: string;
  webDesignTrainingPrice: string;
}

export interface PaymentProof {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  proofUrl: string;
  program: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface WhatIDoItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}
