import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Section, Button } from '../components/ui';
import { db } from '../lib/db';
import { Service, SiteSettings } from '../types';
import SEO from '../components/SEO';

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    db.getServices().then(setServices);
    db.getSettings().then(setSettings);
  }, []);

  const whatsappLink = settings?.whatsapp 
    ? `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}` 
    : '#';

  return (
    <div>
      <SEO 
        title="Services" 
        description="Comprehensive digital solutions designed to elevate your brand."
      />
      <div className="bg-gray-50 dark:bg-[#050505] py-16 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">Our Services</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to elevate your brand.
          </p>
        </div>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div 
              key={service.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-10 rounded-3xl flex flex-col h-full hover:border-red-600/30 transition-all shadow-sm dark:shadow-none"
            >
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{service.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">{service.description}</p>
              
              <div className="mb-8 flex-grow">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Key Benefits:</h4>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="text-red-600 w-5 h-5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-200 dark:border-white/10 pt-8 mt-auto flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Starting from</p>
                  {service.promoEnabled && service.promoPrice ? (
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">{service.promoPrice}</span>
                      <span className="text-lg text-gray-500 line-through">{service.originalPrice}</span>
                    </div>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">{service.originalPrice}</span>
                  )}
                </div>
                
                <Button 
                  as="a" 
                  href={`${whatsappLink}?text=Hello,%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service.`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Hire Me
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}
