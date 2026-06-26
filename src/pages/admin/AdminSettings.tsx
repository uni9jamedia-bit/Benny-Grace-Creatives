import React, { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { SiteSettings } from '../../types';
import { Button } from '../../components/ui';
import { hasSupabase, supabaseConfigInfo } from '../../lib/supabase';

export default function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    db.getSettings().then(setSettings);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!settings) return;
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!settings) return;
    setIsSaving(true);
    await db.updateSettings(settings);
    setIsSaving(false);
    alert('Settings updated successfully!');
  };

  const handleForceSync = async () => {
    const confirm = window.confirm("This will push your local browser data to the cloud (Supabase). This ensures any data you uploaded in this browser will be visible to everyone on the deployed site. Proceed?");
    if (confirm) {
      const success = await db.syncLocalToSupabase();
      if (success) {
        alert("Successfully synced local data to cloud!");
      } else {
        alert("Sync failed. Check console or make sure Supabase is configured.");
      }
    }
  };

  if (!settings) return <p>Loading...</p>;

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
        <h1 className="text-3xl font-bold">Site Settings</h1>
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <Button onClick={handleForceSync} variant="outline" className="w-full sm:w-auto border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">
            Force Sync Local to Cloud
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="w-full sm:w-auto">
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        {/* Hero Section Content */}
        <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl">
          <h2 className="text-xl font-bold mb-6">Homepage Content</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Hero Headline</label>
              <textarea
                name="heroHeadline"
                value={settings.heroHeadline}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                rows={2}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Hero Subheadline</label>
              <textarea
                name="heroSubheadline"
                value={settings.heroSubheadline}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">About Us Text</label>
              <textarea
                name="aboutText"
                value={settings.aboutText}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">About Us Image</label>
              <div className="space-y-4">
                {settings.aboutImage && (
                  <img src={settings.aboutImage} alt="Preview" className="h-32 w-auto rounded-lg border border-white/10 object-cover" />
                )}
                <div className="flex space-x-4">
                  <input
                    type="text"
                    name="aboutImage"
                    value={settings.aboutImage || ''}
                    onChange={handleChange}
                    placeholder="Or paste a public image URL"
                    className="flex-1 bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                  <label className="cursor-pointer bg-[#1a1a1a] hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg flex items-center transition-colors">
                    Upload
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setSettings({ ...settings, aboutImage: reader.result as string });
                          };
                          reader.readAsDataURL(file);
                        }
                      }} 
                    />
                  </label>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Why Choose Us Image</label>
              <div className="space-y-4">
                {settings.whyChooseUsImage && (
                  <img src={settings.whyChooseUsImage} alt="Preview" className="h-32 w-auto rounded-lg border border-white/10 object-cover" />
                )}
                <div className="flex space-x-4">
                  <input
                    type="text"
                    name="whyChooseUsImage"
                    value={settings.whyChooseUsImage || ''}
                    onChange={handleChange}
                    placeholder="Or paste a public image URL"
                    className="flex-1 bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                  <label className="cursor-pointer bg-[#1a1a1a] hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg flex items-center transition-colors">
                    Upload
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setSettings({ ...settings, whyChooseUsImage: reader.result as string });
                          };
                          reader.readAsDataURL(file);
                        }
                      }} 
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bank Details */}
        <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl">
          <h2 className="text-xl font-bold mb-6">Bank & Payment Details (For Training)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Graphics Design Training Price</label>
              <input
                type="text"
                name="graphicsTrainingPrice"
                value={settings.graphicsTrainingPrice || ''}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">AI Web Design Training Price</label>
              <input
                type="text"
                name="webDesignTrainingPrice"
                value={settings.webDesignTrainingPrice || ''}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Bank Name</label>
              <input
                type="text"
                name="bankName"
                value={settings.bankName}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Account Name</label>
              <input
                type="text"
                name="accountName"
                value={settings.accountName}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Account Number</label>
              <input
                type="text"
                name="accountNumber"
                value={settings.accountNumber}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl">
          <h2 className="text-xl font-bold mb-6">Contact & Social Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">WhatsApp Number (e.g. 08039542598)</label>
              <input
                type="text"
                name="whatsapp"
                value={settings.whatsapp}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Office Address</label>
              <input
                type="text"
                name="address"
                value={settings.address}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Facebook URL</label>
              <input
                type="text"
                name="facebook"
                value={settings.facebook}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Instagram URL</label>
              <input
                type="text"
                name="instagram"
                value={settings.instagram}
                onChange={handleChange}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
