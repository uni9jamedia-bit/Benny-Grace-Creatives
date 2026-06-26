import React, { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { WhatIDoItem } from '../../types';
import { Button, ConfirmModal } from '../../components/ui';
import { Trash2, Edit, Image as ImageIcon } from 'lucide-react';
import { compressImage } from '../../lib/imageUtils';
import { hasSupabase } from '../../lib/supabase';

export default function AdminWhatIDo() {
  const [items, setItems] = useState<WhatIDoItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<WhatIDoItem>({ id: '', title: '', description: '', imageUrl: '' });
  const [deleteMode, setDeleteMode] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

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
      reader.onloadend = async () => {
        const compressed = await compressImage(reader.result as string, 600);
        setCurrentItem(prev => ({ ...prev, imageUrl: compressed }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (currentItem.title && currentItem.imageUrl) {
      const itemToSave = { ...currentItem };
      const isUpdating = isEditing && currentItem.id;

      // Optimistic UI Update
      if (isUpdating) {
        setItems(prev => prev.map(item => item.id === itemToSave.id ? itemToSave as WhatIDoItem : item));
      } else {
        const tempId = `temp-${Date.now()}`;
        setItems(prev => [{...itemToSave, id: tempId} as WhatIDoItem, ...prev]);
      }

      setIsEditing(false);
      setCurrentItem({ id: '', title: '', description: '', imageUrl: '' });

      // Background DB operation
      try {
        if (isUpdating) {
          await db.updateWhatIDo(itemToSave);
        } else {
          await db.addWhatIDo(itemToSave);
        }
        loadItems();
      } catch (error) {
        console.error("Error saving:", error);
        loadItems(); // Revert on error
      }
    } else {
      alert("Please provide at least a title and image URL / file");
    }
  };

  const handleDeleteClick = (id: string) => {
    if (id.startsWith('temp-')) {
      alert("This item is still being saved. Please wait a moment before deleting.");
      return;
    }
    setItemToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    
    const idToDelete = itemToDelete;
    setIsDeleteModalOpen(false);
    setItemToDelete(null);

    // Optimistic UI Update
    setItems(prev => prev.filter(item => item.id !== idToDelete));

    // Background DB operation
    try {
      await db.deleteWhatIDo(idToDelete);
      loadItems();
    } catch (error) {
      console.error("Error deleting:", error);
      loadItems(); // Revert on error
    }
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

      <div className="sticky top-0 z-20 -mx-4 px-4 py-3 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between transition-all">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${deleteMode ? 'bg-red-500/20 text-red-500' : 'bg-white/5 text-gray-500'}`}>
            <Trash2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm font-bold block leading-none">Delete Mode</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-wider">{deleteMode ? 'Active - Be careful' : 'Inactive'}</span>
          </div>
        </div>
        <button 
          onClick={() => setDeleteMode(!deleteMode)}
          className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 focus:outline-none shadow-inner ${deleteMode ? 'bg-red-600' : 'bg-gray-700'}`}
        >
          <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-transform duration-300 ${deleteMode ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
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
                <img src={currentItem.imageUrl} alt="preview" className="w-10 h-10 object-cover rounded border border-white/10" />
              </div>
            )}
          </div>
        </div>

        <div className="flex space-x-4 pt-4">
          <Button onClick={handleSave}>
            {isEditing ? 'Update Skill / Service' : 'Save Skill / Service'}
          </Button>
          {isEditing && (
            <Button variant="outline" onClick={() => {
              setIsEditing(false);
              setCurrentItem({ id: '', title: '', description: '', imageUrl: '' });
            }}>
              Cancel
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden relative group flex flex-col">
            <div className="absolute top-4 right-4 z-10 flex space-x-2">
              <button onClick={() => handleEdit(item)} className="p-2 bg-black/80 hover:bg-black rounded-lg text-blue-400 backdrop-blur transition shadow-lg">
                <Edit className="w-4 h-4" />
              </button>
              {deleteMode && (
                <button onClick={() => handleDeleteClick(item.id)} className="p-2 bg-red-600 hover:bg-red-700 rounded-lg text-white shadow-lg transition-all animate-pulse">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <div className="h-48 overflow-hidden bg-black relative">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-lg text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Item"
        message="Are you sure you want to delete this 'What I Do' item? This action cannot be undone."
      />
    </div>
  );
}

