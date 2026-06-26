import React, { useEffect, useState } from 'react';
import { Section, Button } from '../components/ui';
import { db } from '../lib/db';
import { SiteSettings } from '../types';

export default function Training() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: 'Graphics Design',
    proofUrl: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    db.getSettings().then(setSettings);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await db.submitPaymentProof(formData);
      
      if (settings?.whatsapp) {
        const message = encodeURIComponent(`Hello, this is the proof of my payment. I am interested in joining the ${formData.program} Training Program.\nName: ${formData.fullName}\nEmail: ${formData.email}\nProof Link: ${formData.proofUrl}`);
        window.open(`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${message}`, '_blank');
      }
      
      setFormData({ fullName: '', email: '', phone: '', program: 'Graphics Design', proofUrl: '' });
      alert("Payment proof submitted successfully!");
    } catch (error) {
      alert("Failed to submit proof. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="bg-gray-50 dark:bg-[#050505] py-16 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">Digital Training</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
            Learn Graphics Design & AI Web Design from industry experts.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-4xl mx-auto">
            <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-8 rounded-2xl w-full md:w-1/2 shadow-sm dark:shadow-none">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Graphics Design</h3>
              <p className="text-red-600 dark:text-red-500 text-3xl font-bold">{settings?.graphicsTrainingPrice || '₦10,000'}</p>
            </div>
            <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-8 rounded-2xl w-full md:w-1/2 shadow-sm dark:shadow-none">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">AI Web Design</h3>
              <p className="text-red-600 dark:text-red-500 text-3xl font-bold">{settings?.webDesignTrainingPrice || '₦50,000'}</p>
            </div>
          </div>
        </div>
      </div>

      <Section>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Enrollment Process</h2>
            
            <div className="space-y-8">
              <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-8 rounded-2xl shadow-sm dark:shadow-none">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">Make Payment</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6 ml-14">
                  Please make your payment to the following account details to secure your spot in the training program.
                </p>
                
                <div className="ml-14 bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/5 p-6 rounded-xl space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Bank Name</p>
                    <p className="font-semibold text-lg text-gray-900 dark:text-white">{settings?.bankName || 'Loading...'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Account Name</p>
                    <p className="font-semibold text-lg text-gray-900 dark:text-white">{settings?.accountName || 'Loading...'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Account Number</p>
                    <p className="font-semibold text-2xl tracking-wider text-red-600 dark:text-red-500">{settings?.accountNumber || 'Loading...'}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-8 rounded-2xl shadow-sm dark:shadow-none">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">Upload Proof</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 ml-14">
                  Fill out the form with your details and a link to your payment receipt (Google Drive, DropBox, or image hosting link). You will be redirected to WhatsApp to complete registration.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-8 md:p-10 rounded-2xl shadow-sm dark:shadow-none">
              <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Submit Payment Proof</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Program of Interest</label>
                  <select 
                    required
                    value={formData.program}
                    onChange={(e) => setFormData({...formData, program: e.target.value})}
                    className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  >
                    <option value="Graphics Design">Graphics Design Training</option>
                    <option value="AI Web Design">AI Web Design Training</option>
                    <option value="Both">Both Programs</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Proof of Payment</label>
                  {formData.proofUrl ? (
                    <div className="relative inline-block w-full">
                      <img src={formData.proofUrl} alt="Payment Proof" loading="lazy" className="w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-white/10" />
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, proofUrl: ''})}
                        className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors"
                        title="Delete image"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 dark:border-white/10 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-[#0a0a0a] hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg className="w-8 h-8 mb-4 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                          </svg>
                          <p className="mb-2 text-sm text-gray-600 dark:text-gray-400"><span className="font-semibold text-gray-900 dark:text-white">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF</p>
                        </div>
                        <input 
                          type="file" 
                          className="hidden" 
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setFormData({...formData, proofUrl: reader.result as string});
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Proof & Continue to WhatsApp'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
