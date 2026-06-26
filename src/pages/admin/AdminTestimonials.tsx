import React, { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { Testimonial } from '../../types';
import { Button } from '../../components/ui';
import { Trash2, Edit, Image as ImageIcon, CheckCircle, XCircle } from 'lucide-react';

import { hasSupabase } from '../../lib/supabase';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState<Testimonial>({
    id: '', name: '', role: '', company: '', text: '', imageUrl: '', status: 'approved'
  });
  const [activeTab, setActiveTab] = useState<'approved' | 'pending' | 'rejected'>('approved');

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    const data = await db.getTestimonials();
    setTestimonials(data);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentTestimonial(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    const itemToSave = { ...currentTestimonial };
    const isUpdating = isEditing && currentTestimonial.id;
    
    // Optimistic Update
    if (isUpdating) {
      setTestimonials(prev => prev.map(item => item.id === itemToSave.id ? itemToSave : item));
    } else {
      const tempId = `temp-${Date.now()}`;
      setTestimonials(prev => [{...itemToSave, id: tempId, status: 'approved'}, ...prev]);
    }
    
    setCurrentTestimonial({ id: '', name: '', role: '', company: '', text: '', imageUrl: '', status: 'approved' });
    setIsEditing(false);
    
    // Background DB
    try {
      if (isUpdating) {
        await db.updateTestimonial(itemToSave);
      } else {
        await db.addTestimonial({ ...itemToSave, status: 'approved' });
      }
      loadTestimonials();
    } catch (e) {
      console.error(e);
      loadTestimonials();
    }
  };

  const handleStatusChange = async (testimonial: Testimonial, newStatus: 'approved' | 'rejected') => {
    const updatedTestimonial = { ...testimonial, status: newStatus };
    
    // Optimistic Update
    setTestimonials(prev => prev.map(item => item.id === testimonial.id ? updatedTestimonial : item));
    
    // Background DB
    try {
      await db.updateTestimonial(updatedTestimonial);
      loadTestimonials();
    } catch (e) {
      console.error(e);
      loadTestimonials();
    }
  };

  const handleDelete = async (idToDelete: string) => {
    if (idToDelete.startsWith('temp-')) {
      alert("This testimonial is still being saved. Please wait.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;

    // Optimistic Update
    setTestimonials(prev => prev.filter(item => item.id !== idToDelete));
    
    // Background DB
    try {
      await db.deleteTestimonial(idToDelete);
      loadTestimonials();
    } catch (e) {
      console.error(e);
      loadTestimonials();
    }
  };

  const filteredTestimonials = testimonials.filter(t => (t.status || 'approved') === activeTab);

  return (
    <div>
      {!hasSupabase && (
        <div className="bg-red-900/50 border border-red-500/50 text-white p-4 rounded-lg mb-8 text-sm">
          <strong>⚠️ Database Not Configured:</strong> You are currently using local browser storage. Any changes you make here will <strong>NOT</strong> be visible when you deploy the app or view it on another device. 
          To permanently save data, please configure <strong>Supabase</strong> in the AI Studio Settings menu and refresh.
        </div>
      )}
      <h1 className="text-3xl font-bold mb-8">Manage Testimonials & Reviews</h1>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-white/10 mb-8">
        {(['pending', 'approved', 'rejected'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium text-sm transition-colors relative ${
              activeTab === tab ? 'text-white' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600" />
            )}
            {tab === 'pending' && testimonials.filter(t => t.status === 'pending').length > 0 && (
              <span className="ml-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                {testimonials.filter(t => t.status === 'pending').length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Add/Edit Form */}
      {activeTab === 'approved' && (
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl mb-8">
          <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit Testimonial' : 'Add New Testimonial'}</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Client Name</label>
                <input
                  type="text"
                  value={currentTestimonial.name}
                  onChange={e => setCurrentTestimonial({ ...currentTestimonial, name: e.target.value })}
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Office Position</label>
                <input
                  type="text"
                  value={currentTestimonial.role}
                  onChange={e => setCurrentTestimonial({ ...currentTestimonial, role: e.target.value })}
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  placeholder="CEO, Marketing Manager"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Company Name</label>
                <input
                  type="text"
                  value={currentTestimonial.company || ''}
                  onChange={e => setCurrentTestimonial({ ...currentTestimonial, company: e.target.value })}
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  placeholder="StartupX"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Testimonial Text</label>
              <textarea
                value={currentTestimonial.text}
                onChange={e => setCurrentTestimonial({ ...currentTestimonial, text: e.target.value })}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                rows={3}
                placeholder="Their testimonial goes here..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Client Image</label>
              <div className="space-y-4">
                {currentTestimonial.imageUrl && (
                  <img src={currentTestimonial.imageUrl} alt="Preview" className="w-16 h-16 rounded-full border border-white/10 object-cover" />
                )}
                <div className="flex space-x-4">
                  <input type="url" value={currentTestimonial.imageUrl || ''} onChange={e => setCurrentTestimonial({...currentTestimonial, imageUrl: e.target.value})} placeholder="Or paste a public image URL" className="flex-1 bg-black border border-white/10 rounded-lg px-4 py-2 text-white" />
                  <label className="cursor-pointer bg-[#1a1a1a] hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg flex items-center transition-colors">
                    <ImageIcon className="w-4 h-4 mr-2" /> Upload
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              {isEditing && (
                <Button variant="outline" onClick={() => {
                  setIsEditing(false);
                  setCurrentTestimonial({ id: '', name: '', role: '', company: '', text: '', imageUrl: '', status: 'approved' });
                }}>
                  Cancel
                </Button>
              )}
              <Button onClick={handleSave}>
                {isEditing ? 'Update Testimonial' : 'Add Testimonial'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Testimonials List */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredTestimonials.length === 0 ? (
          <p className="text-gray-400">No {activeTab} testimonials.</p>
        ) : (
          filteredTestimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl relative group flex flex-col">
              <div className="absolute top-4 right-4 flex space-x-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                {activeTab === 'pending' && (
                  <>
                    <button onClick={() => handleStatusChange(testimonial, 'approved')} className="p-2 text-green-500 hover:text-green-400 bg-black rounded-lg" title="Approve">
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleStatusChange(testimonial, 'rejected')} className="p-2 text-red-500 hover:text-red-400 bg-black rounded-lg" title="Reject">
                      <XCircle className="w-4 h-4" />
                    </button>
                  </>
                )}
                {activeTab === 'rejected' && (
                  <button onClick={() => handleStatusChange(testimonial, 'approved')} className="p-2 text-green-500 hover:text-green-400 bg-black rounded-lg" title="Approve">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                )}
                {activeTab === 'approved' && (
                  <button onClick={() => { setCurrentTestimonial(testimonial); setIsEditing(true); }} className="p-2 text-gray-400 hover:text-white bg-black rounded-lg">
                    <Edit className="w-4 h-4" />
                  </button>
                )}
                <button onClick={() => handleDelete(testimonial.id)} className="p-2 text-red-500 hover:text-red-400 bg-black rounded-lg" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex-1">
                <div className="text-red-600 mb-4 text-3xl font-serif">"</div>
                <p className="text-gray-300 mb-6 italic">{testimonial.text}</p>
              </div>
              
              <div className="flex items-center space-x-4 mt-auto">
                {testimonial.imageUrl ? (
                  <img src={testimonial.imageUrl} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border border-white/10" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-gray-400">{testimonial.name.charAt(0)}</span>
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-red-500">
                    {testimonial.role}
                    {testimonial.company && <span> @ {testimonial.company}</span>}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
