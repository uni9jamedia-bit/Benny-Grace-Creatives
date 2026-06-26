import { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { Service } from '../../types';
import { Button } from '../../components/ui';
import { Trash2, Edit } from 'lucide-react';

import { hasSupabase } from '../../lib/supabase';

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState<Partial<Service>>({
    title: '', description: '', benefits: [], originalPrice: '', promoPrice: '', promoEnabled: false
  });
  const [benefitInput, setBenefitInput] = useState('');

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    const data = await db.getServices();
    setServices(data);
  };

  const handleSave = async () => {
    if (currentService.title && currentService.description) {
      const itemToSave = { ...currentService } as Service;
      const isUpdating = isEditing && currentService.id;

      // Optimistic UI Update
      if (isUpdating) {
        setServices(prev => prev.map(item => item.id === itemToSave.id ? itemToSave : item));
      } else {
        const tempId = `temp-${Date.now()}`;
        setServices(prev => [{...itemToSave, id: tempId}, ...prev]);
      }

      setIsEditing(false);
      setCurrentService({ title: '', description: '', benefits: [], originalPrice: '', promoPrice: '', promoEnabled: false });

      // Background DB operation
      try {
        if (isUpdating) {
          await db.updateService(itemToSave);
        } else {
          await db.addService(itemToSave);
        }
        loadServices();
      } catch (error) {
        console.error("Error saving service:", error);
        loadServices(); // Revert on error
      }
    } else {
      alert("Please provide at least a title and description");
    }
  };

  const handleDelete = async (idToDelete: string) => {
    if (idToDelete.startsWith('temp-')) {
      alert("This service is still being saved. Please wait a moment.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this service?")) return;

    // Optimistic UI Update
    setServices(prev => prev.filter(item => item.id !== idToDelete));

    try {
      await db.deleteService(idToDelete);
      loadServices();
    } catch (error) {
      console.error("Error deleting service:", error);
      loadServices(); // Revert on error
    }
  };

  const addBenefit = () => {
    if (benefitInput.trim()) {
      setCurrentService({
        ...currentService,
        benefits: [...(currentService.benefits || []), benefitInput.trim()]
      });
      setBenefitInput('');
    }
  };

  const removeBenefit = (index: number) => {
    const newBenefits = [...(currentService.benefits || [])];
    newBenefits.splice(index, 1);
    setCurrentService({ ...currentService, benefits: newBenefits });
  };

  return (
    <div>
      {!hasSupabase && (
        <div className="bg-red-900/50 border border-red-500/50 text-white p-4 rounded-lg mb-8 text-sm">
          <strong>⚠️ Database Not Configured:</strong> You are currently using local browser storage. Any changes you make here will <strong>NOT</strong> be visible when you deploy the app or view it on another device. 
          To permanently save data, please configure <strong>Supabase</strong> in the AI Studio Settings menu and refresh.
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold">Manage Services</h1>
        <Button onClick={() => {
          setCurrentService({ title: '', description: '', benefits: [], originalPrice: '', promoPrice: '', promoEnabled: false });
          setIsEditing(true);
        }} className="w-full md:w-auto">
          Add New Service
        </Button>
      </div>

      {isEditing ? (
        <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl mb-8">
          <h2 className="text-xl font-bold mb-6">{currentService.id ? 'Edit Service' : 'Add Service'}</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Service Title</label>
              <input 
                type="text" 
                value={currentService.title || ''}
                onChange={e => setCurrentService({...currentService, title: e.target.value})}
                className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Description</label>
              <textarea 
                value={currentService.description || ''}
                onChange={e => setCurrentService({...currentService, description: e.target.value})}
                className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Original Price</label>
                <input 
                  type="text" 
                  value={currentService.originalPrice || ''}
                  onChange={e => setCurrentService({...currentService, originalPrice: e.target.value})}
                  className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white"
                  placeholder="e.g. ₦50,000"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Promo Price</label>
                <input 
                  type="text" 
                  value={currentService.promoPrice || ''}
                  onChange={e => setCurrentService({...currentService, promoPrice: e.target.value})}
                  className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white"
                  placeholder="e.g. ₦35,000"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="promoEnabled"
                checked={currentService.promoEnabled || false}
                onChange={e => setCurrentService({...currentService, promoEnabled: e.target.checked})}
                className="rounded border-gray-300 text-red-600 focus:ring-red-600"
              />
              <label htmlFor="promoEnabled" className="text-sm text-gray-400">Enable Promo Pricing</label>
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-1">Benefits</label>
              <div className="flex space-x-2 mb-2">
                <input 
                  type="text" 
                  value={benefitInput}
                  onChange={e => setBenefitInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && addBenefit()}
                  className="flex-1 bg-black border border-white/10 rounded px-3 py-2 text-white"
                  placeholder="Add a benefit"
                />
                <Button type="button" onClick={addBenefit} variant="secondary">Add</Button>
              </div>
              <ul className="space-y-2">
                {currentService.benefits?.map((b, i) => (
                  <li key={i} className="flex justify-between items-center bg-black border border-white/5 px-3 py-2 rounded text-sm">
                    {b}
                    <button onClick={() => removeBenefit(i)} className="text-red-500 hover:text-red-400"><Trash2 className="w-4 h-4"/></button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex space-x-4">
              <Button onClick={handleSave}>Save Service</Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid md:grid-cols-2 gap-6">
        {services.map(service => (
          <div key={service.id} className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl relative">
            <div className="absolute top-4 right-4 flex space-x-2">
              <button onClick={() => { setCurrentService(service); setIsEditing(true); }} className="p-2 text-gray-400 hover:text-white bg-black rounded-lg">
                <Edit className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(service.id)} className="p-2 text-red-500 hover:text-red-400 bg-black rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-xl font-bold pr-20 mb-2">{service.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{service.description}</p>
            <div className="mb-4">
              {service.promoEnabled ? (
                <div><span className="font-bold text-lg">{service.promoPrice}</span> <span className="text-gray-500 line-through text-sm">{service.originalPrice}</span></div>
              ) : (
                <div className="font-bold text-lg">{service.originalPrice}</div>
              )}
            </div>
            <p className="text-sm font-semibold mb-2">Benefits: {service.benefits?.length || 0}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
