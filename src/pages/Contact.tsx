import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Section, Button } from '../components/ui';
import { db } from '../lib/db';
import { SiteSettings } from '../types';

export default function Contact() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    db.getSettings().then(setSettings);
  }, []);

  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('idle');
    setErrorMessage('');

    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem('phone') as HTMLInputElement).value.trim();
    const subject = (form.elements.namedItem('subject') as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();
    
    // Simple validation
    if (!name || !email || !message) {
      setFormStatus('error');
      setErrorMessage('Name, email, and message are required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Log the output to console
    console.log("Contact Form Submission:", { name, email, phone, subject, message });
    setFormStatus('success');

    if (settings?.whatsapp) {
      const waMessage = encodeURIComponent(`Hello, I am ${name}.\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\nMessage: ${message}`);
      window.open(`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${waMessage}`, '_blank');
      form.reset();
    }
  };

  const whatsappLink = settings?.whatsapp 
    ? `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}` 
    : '#';

  return (
    <div>
      <div className="bg-gray-50 dark:bg-[#050505] py-16 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">Contact Us</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Get in touch with us for your next big project.
          </p>
        </div>
      </div>

      <Section>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Get In Touch</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-12 text-lg">
              Whether you need a new website, branding, or want to join our training program, we are here to help. Reach out to us through any of the channels below.
            </p>

            <div className="space-y-8">
              {settings?.phone && (
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/10 p-4 rounded-full">
                    <Phone className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1 text-gray-900 dark:text-white">Phone Number</h4>
                    <a href={`tel:${settings.phone}`} className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                      {settings.phone}
                    </a>
                  </div>
                </div>
              )}

              {settings?.email && (
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/10 p-4 rounded-full">
                    <Mail className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1 text-gray-900 dark:text-white">Email Address</h4>
                    <a href={`mailto:${settings.email}`} className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                      {settings.email}
                    </a>
                  </div>
                </div>
              )}

              {settings?.whatsapp && (
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/10 p-4 rounded-full">
                    <MessageCircle className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1 text-gray-900 dark:text-white">WhatsApp</h4>
                    <a href={whatsappLink} target="_blank" rel="noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-white transition-colors">
                      {settings.whatsapp}
                    </a>
                  </div>
                </div>
              )}

              {settings?.address && (
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/10 p-4 rounded-full">
                    <MapPin className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1 text-gray-900 dark:text-white">Office Address</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {settings.address}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-12">
              <Button 
                as="a" 
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                size="lg"
                className="w-full sm:w-auto"
              >
                Chat With Me Now on WhatsApp
              </Button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-8 md:p-10 rounded-3xl shadow-sm dark:shadow-none">
            <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Send a Message</h3>
            
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  placeholder="Your Name"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    placeholder="Your phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea 
                  rows={5}
                  name="message"
                  required
                  className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              {formStatus === 'error' && (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-lg text-sm">
                  {errorMessage}
                </div>
              )}

              {formStatus === 'success' && (
                <div className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 p-4 rounded-lg text-sm">
                  Message submitted successfully! Check console for details. Redirecting to WhatsApp...
                </div>
              )}

              <Button type="submit" className="w-full" size="lg">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
}
