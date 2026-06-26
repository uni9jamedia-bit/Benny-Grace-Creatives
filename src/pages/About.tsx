import { useEffect, useState } from 'react';
import { Section } from '../components/ui';
import { db } from '../lib/db';
import { SiteSettings } from '../types';

export default function About() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    db.getSettings().then(setSettings);
  }, []);

  return (
    <div>
      <div className="bg-gray-50 dark:bg-[#050505] py-16 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">About Us</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Discover the passion and purpose behind BENNY GRACE CREATIVES.
          </p>
        </div>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src={settings?.aboutImage || "https://i.ibb.co/Z6hQdsFZ/20260623-172115.jpg"} 
              alt="Our Workspace" 
              loading="lazy"
              className="rounded-2xl border border-gray-200 dark:border-white/10 w-full object-cover shadow-sm dark:shadow-none"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Our Company Story</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {settings?.aboutText || "Introduce BENNY GRACE CREATIVES as a trusted digital design and web development brand helping businesses grow online."}
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-gray-50 dark:bg-[#0a0a0a]">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          <div className="p-8 border border-gray-200 dark:border-white/5 rounded-2xl bg-white dark:bg-black shadow-sm dark:shadow-none">
            <h3 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-500">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To empower businesses and individuals through innovative graphic design and AI-powered digital solutions.
            </p>
          </div>
          <div className="p-8 border border-gray-200 dark:border-white/5 rounded-2xl bg-white dark:bg-black shadow-sm dark:shadow-none">
            <h3 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-500">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To become a leading digital creativity and AI web design brand in Africa.
            </p>
          </div>
          <div className="p-8 border border-gray-200 dark:border-white/5 rounded-2xl bg-white dark:bg-black shadow-sm dark:shadow-none">
            <h3 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-500">Core Values</h3>
            <ul className="text-gray-600 dark:text-gray-400 space-y-2">
              <li>Creativity</li>
              <li>Innovation</li>
              <li>Excellence</li>
              <li>Professionalism</li>
              <li>Customer Satisfaction</li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
