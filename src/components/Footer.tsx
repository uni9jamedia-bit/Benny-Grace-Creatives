import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, Mail, MessageCircle } from 'lucide-react';
import { db } from '../lib/db';
import { SiteSettings } from '../types';

export default function Footer() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    db.getSettings().then(setSettings);
  }, []);

  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold tracking-tighter mb-4">
              BENNY GRACE <span className="text-red-600">CREATIVES</span>
            </h3>
            <p className="text-gray-400 max-w-sm">
              Empowering businesses and individuals through innovative graphic design and AI-powered digital solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/about" className="hover:text-red-500 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-red-500 transition-colors">Portfolio</Link></li>
              <li><Link to="/training" className="hover:text-red-500 transition-colors">Training</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Connect With Us</h4>
            <div className="flex space-x-4 mb-6">
              {settings?.facebook && (
                <a href={settings.facebook} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-red-500 transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
              )}
              {settings?.instagram && (
                <a href={settings.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-red-500 transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
              )}
              {settings?.whatsapp && (
                <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-red-500 transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </a>
              )}
            </div>
            <div className="space-y-2 text-gray-400">
              {settings?.email && (
                <a href={`mailto:${settings.email}`} className="flex items-center space-x-2 hover:text-white transition-colors group">
                  <Mail className="w-5 h-5 group-hover:text-red-500" />
                  <span>{settings.email}</span>
                </a>
              )}
              {settings?.phone && (
                <a href={`tel:${settings.phone}`} className="flex items-center space-x-2 hover:text-white transition-colors group">
                  <Phone className="w-5 h-5 group-hover:text-red-500" />
                  <span>{settings.phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Benny Grace Creatives. All rights reserved.</p>
          <Link to="/admin/login" className="opacity-10 hover:opacity-100 transition-opacity" title="Admin">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
