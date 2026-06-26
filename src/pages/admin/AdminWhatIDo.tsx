import React, { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { WhatIDoItem } from '../../types';
import { Button, ConfirmModal } from '../../components/ui';
import { Trash2, Edit, Image as ImageIcon } from 'lucide-react';

import { hasSupabase } from '../../lib/supabase';

export default function AdminWhatIDo() {
  const [items, setItems] = useState<WhatIDoItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<WhatIDoItem>({ id: '', title: '', description: '', imageUrl: '' });
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const data = await db.getWhatIDo();
    setItems(data);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentItem(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (currentItem.title && currentItem.imageUrl) {
      if (isEditing && currentItem.id) {
        await db.updateWhatIDo(currentItem);
      } else {
        await db.addWhatIDo(currentItem);
      }
      setIsEditing(false);
      setCurrentItem({ id: '', title: '', description: '', imageUrl: '' });
      loadItems();
    } else {
      alert("Please provide at least a title and image URL / file");
    }
  };

  const confirmDelete = (id: string) => {
    setItemToDelete(id);
    setDeleteModalOpen(true);
  };

  const executeDelete = async () => {
    if (itemToDelete) {
      await db.deleteWhatIDo(itemToDelete);
      setProjectToDeleteStateNull();
      loadItems();
    }
  };

  const setProjectToDeleteStateNull = () => {
    setItemToDelete(null);
    setDeleteModalOpen(false);
  };

  const handleEdit = (item: WhatIDoItem) => {
    setCurrentItem(item);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8">
      {!hasSupabase && (
        <div className="bg-red-900/50 border border-red-500/50 text-white p-4 rounded-lg text-sm">
          <strong>⚠️ Database Not Configured:</strong> You are currently using local browser storage. Any changes you make here will <strong>NOT</strong> be visible when you deploy the app or view it on another device. 
          To permanently save data, please configure <strong>Supabase</strong> in the AI Studio Settings menu and refresh.
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Manage "What I Do"</h1>
          <p className="text-gray-400 mt-1">Add or update graphics, branding, photography, videography, web design descriptions & images</p>
        </div>
        {isEditing && (
          <Button variant="outline" onClick={() => { setIsEditing(false); setCurrentItem({ id: '', title: '', description: '', imageUrl: '' }); }} className="w-full md:w-auto">
            Cancel Edit
          </Button>
        )}
      </div>

      <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl space-y-6">
        <h2 className="text-xl font-bold">{isEditing ? 'Edit Skill / Service' : 'Add New Skill / Service'}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
            <input
              type="text"
              value={currentItem.title}
              onChange={e => setCurrentItem({ ...currentItem, title: e.target.value })}
              placeholder="e.g. Graphics Design"
              className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Image URL (or upload below)</label>
            <input
              type="text"
              value={currentItem.imageUrl}
              onChange={e => setCurrentItem({ ...currentItem, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
          <textarea
            rows={3}
            value={currentItem.description}
            onChange={e => setCurrentItem({ ...currentItem, description: e.target.value })}
            placeholder="Detailed description of what you do in this category..."
            className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Upload Image File (Optional alternative)</label>
          <div className="flex items-center space-x-4">
            <label className="cursor-pointer bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg flex items-center space-x-2 transition">
              <ImageIcon className="w-5 h-5" />
              <span>Choose Image</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
            {currentItem.imageUrl && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-green-400">Image selected</span>
                <img src={currentItem.imageUrl} alt="preview" className="w-10 h-10 object-cover rounded" />
              </div>
            )}
          </div>
        </div>

        <Button onClick={handleSave}>
          {isEditing ? 'Update Skill / Service' : 'Save Skill / Service'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden relative group flex flex-col">
            <div className="h-48 overflow-hidden bg-black relative">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-lg text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
              <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-white/5">
                <button onClick={() => handleEdit(item)} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-blue-400 transition">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => confirmDelete(item.id)} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-red-500 transition">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={setProjectToDeleteStateNull}
        onConfirm={executeDelete}
        title="Delete Item"
        message="Are you sure you want to delete this 'What I Do' item? This action cannot be undone."
      />
    </div>
  );
}
