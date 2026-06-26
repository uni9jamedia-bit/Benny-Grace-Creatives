import React, { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { Project, WhatIDoItem } from '../../types';
import { Button } from '../../components/ui';
import { Trash2, Edit, Image as ImageIcon } from 'lucide-react';

import { hasSupabase, supabaseConfigInfo } from '../../lib/supabase';

export default function AdminPortfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<WhatIDoItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project>({ id: '', title: '', category: '', description: '', imageUrl: '' });

  useEffect(() => {
    loadProjects();
    loadCategories();
  }, []);

  const loadProjects = async () => {
    const data = await db.getPortfolio();
    setProjects(data);
  };

  const loadCategories = async () => {
    const data = await db.getWhatIDo();
    setCategories(data);
  };

  const compressImage = (dataUrl: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600;
        const scaleSize = MAX_WIDTH / img.width;
        
        let width = img.width;
        let height = img.height;
        
        if (scaleSize < 1) {
          width = MAX_WIDTH;
          height = img.height * scaleSize;
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.src = dataUrl;
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const compressed = await compressImage(reader.result as string);
        setCurrentProject(prev => ({ ...prev, imageUrl: compressed }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (currentProject.title && currentProject.imageUrl) {
      const itemToSave = { ...currentProject };
      const isUpdating = isEditing && currentProject.id;

      // Optimistic UI Update
      if (isUpdating) {
        setProjects(prev => prev.map(item => item.id === itemToSave.id ? itemToSave as Project : item));
      } else {
        const tempId = `temp-${Date.now()}`;
        setProjects(prev => [{...itemToSave, id: tempId} as Project, ...prev]);
      }

      setIsEditing(false);
      setCurrentProject({ id: '', title: '', category: '', description: '', imageUrl: '' });

      // Background DB operation
      try {
        if (isUpdating) {
          await db.updateProject(itemToSave);
        } else {
          await db.addProject(itemToSave);
        }
        loadProjects();
      } catch (error) {
        console.error("Error saving project:", error);
        loadProjects(); // Revert on error
      }
    } else {
      alert("Please provide at least a title and image");
    }
  };

  const handleMultipleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    // Process files sequentially
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      
      const filePromise = new Promise<void>((resolve) => {
        reader.onloadend = async () => {
          const compressed = await compressImage(reader.result as string);
          const newProject = {
            id: '',
            title: file.name.replace(/\.[^/.]+$/, "") || 'New Project',
            category: categories.length > 0 ? categories[0].title : 'Uncategorized',
            description: '',
            imageUrl: compressed
          };
          
          // Optimistic update for each file
          const tempId = `temp-upload-${Date.now()}-${i}`;
          setProjects(prev => [{...newProject, id: tempId} as Project, ...prev]);
          
          try {
            await db.addProject(newProject);
          } catch(err) {
            console.error(err);
          }
          resolve();
        };
      });
      
      reader.readAsDataURL(file);
      await filePromise;
    }
    
    loadProjects();
    if (e.target) {
      e.target.value = ''; // Reset input
    }
  };

  const handleDelete = async (idToDelete: string) => {
    if (idToDelete.startsWith('temp-')) {
      alert("This project is still being saved. Please wait a moment.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this project?")) return;

    // Optimistic UI Update
    setProjects(prev => prev.filter(item => item.id !== idToDelete));

    try {
      await db.deleteProject(idToDelete);
      loadProjects();
    } catch (error) {
      console.error("Error deleting project:", error);
      loadProjects(); // Revert on error
    }
  };

  return (
    <div>
      {!hasSupabase && (
        <div className="bg-red-900/50 border border-red-500/50 text-white p-4 rounded-lg mb-8 text-sm">
          <strong>⚠️ Database Not Configured:</strong> You are currently using local browser storage. Any changes you make here will <strong>NOT</strong> be visible when you deploy the app or view it on another device. 
          <div className="mt-2 p-2 bg-black/30 rounded font-mono text-[10px] space-y-1">
            <div>URL: {supabaseConfigInfo.hasUrl ? `✅ ${supabaseConfigInfo.displayUrl}` : '❌ VITE_SUPABASE_URL missing'}</div>
            <div>Key: {supabaseConfigInfo.hasKey ? '✅ Key found' : '❌ VITE_SUPABASE_ANON_KEY missing'}</div>
            <div>Format: {supabaseConfigInfo.isValidUrl ? '✅ URL valid' : '❌ URL invalid (check for typos)'}</div>
          </div>
          <p className="mt-2 text-xs">
            <strong>In AI Studio:</strong> Go to Settings &gt; Secrets, add the variables, then restart the dev server. <br/>
            <strong>On Netlify:</strong> Go to Site settings &gt; Environment variables, add them there, and trigger a new deploy. <br/>
            <strong>Local Code:</strong> Create a <code>.env</code> file in the root of your project and paste the variables there.
          </p>
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold">Manage Portfolio</h1>
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <label className="cursor-pointer bg-[#1a1a1a] hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg flex items-center justify-center transition-colors w-full sm:w-auto">
            <ImageIcon className="w-4 h-4 mr-2" /> Bulk Upload Images
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleMultipleUpload} />
          </label>
          {!isEditing && <Button onClick={() => setIsEditing(true)} className="w-full sm:w-auto">Add New Project</Button>}
        </div>
      </div>

      {isEditing && (
        <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl mb-8">
          <h2 className="text-xl font-bold mb-6">{currentProject.id ? 'Edit Project' : 'Add Project'}</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Project Title</label>
              <input type="text" value={currentProject.title} onChange={e => setCurrentProject({...currentProject, title: e.target.value})} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Category (e.g. AI Web Design, Branding)</label>
              <select 
                value={currentProject.category} 
                onChange={e => setCurrentProject({...currentProject, category: e.target.value})} 
                className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white"
              >
                <option value="">Select a Category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.title}>{cat.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Description</label>
              <textarea value={currentProject.description} onChange={e => setCurrentProject({...currentProject, description: e.target.value})} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" rows={2} />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Project Image</label>
              <div className="space-y-4">
                {currentProject.imageUrl && (
                  <img src={currentProject.imageUrl} alt="Preview" className="w-48 h-auto rounded-lg border border-white/10 object-cover" />
                )}
                <div className="flex space-x-4">
                  <input type="url" value={currentProject.imageUrl} onChange={e => setCurrentProject({...currentProject, imageUrl: e.target.value})} placeholder="Or paste a public image URL" className="flex-1 bg-black border border-white/10 rounded px-3 py-2 text-white" />
                  <label className="cursor-pointer bg-[#1a1a1a] hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg flex items-center transition-colors">
                    <ImageIcon className="w-4 h-4 mr-2" /> Upload
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>
              </div>
            </div>
            <div className="pt-4 flex space-x-4">
              <Button onClick={handleSave}>Save Project</Button>
              <Button variant="outline" onClick={() => {
                setIsEditing(false);
                setCurrentProject({ id: '', title: '', category: '', description: '', imageUrl: '' });
              }}>Cancel</Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden relative group">
            <div className="absolute top-4 right-4 z-10 flex space-x-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
              <button onClick={() => { setCurrentProject(project); setIsEditing(true); }} className="p-2 text-gray-400 hover:text-white bg-black/80 rounded-lg backdrop-blur">
                <Edit className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(project.id)} className="p-2 text-red-500 hover:text-red-400 bg-black/80 rounded-lg backdrop-blur">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="h-48 overflow-hidden">
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <span className="text-xs font-medium text-red-500">{project.category}</span>
              <h3 className="font-bold text-lg">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
