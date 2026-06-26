import React, { useState } from 'react';
import { db } from '../lib/db';
import { Button } from './ui';
import { Image as ImageIcon, Send, CheckCircle2 } from 'lucide-react';

export default function ReviewForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    text: '',
    imageUrl: ''
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await db.addTestimonial({
        ...formData,
        status: 'pending' // Will be added as pending by default
      });
      setIsSuccess(true);
      setFormData({ name: '', role: '', company: '', text: '', imageUrl: '' });
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Failed to submit review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-8 rounded-2xl text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-500 mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Review Submitted!</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Thank you for your feedback. Your review has been submitted and is pending approval.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-8 rounded-2xl shadow-lg dark:shadow-none">
      <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white text-center">Write a Review</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Office Position *</label>
            <input
              type="text"
              required
              value={formData.role}
              onChange={e => setFormData({ ...formData, role: e.target.value })}
              className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
              placeholder="CEO, Marketing Manager"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Company Name</label>
          <input
            type="text"
            value={formData.company}
            onChange={e => setFormData({ ...formData, company: e.target.value })}
            className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
            placeholder="StartupX (Optional)"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Review *</label>
          <textarea
            required
            value={formData.text}
            onChange={e => setFormData({ ...formData, text: e.target.value })}
            className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 min-h-[120px]"
            placeholder="Tell us about your experience working with us..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Profile Image</label>
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
              {formData.imageUrl ? (
                <img src={formData.imageUrl} alt="Profile preview" loading="lazy" className="w-full h-full object-cover" />
              ) : (
                <ImageIcon className="w-6 h-6 text-gray-400" />
              )}
            </div>
            <div className="flex-1 space-y-3">
              <label className="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-900 dark:text-white rounded-lg cursor-pointer transition-colors border border-gray-200 dark:border-white/10 text-sm">
                <ImageIcon className="w-4 h-4 mr-2" />
                Upload Image
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
              <p className="text-xs text-gray-500">Supported formats: JPG, PNG, GIF</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-4 pt-4 border-t border-gray-200 dark:border-white/10">
          <Button 
            type="submit" 
            className="flex-1"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
            {!isSubmitting && <Send className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </form>
    </div>
  );
}
