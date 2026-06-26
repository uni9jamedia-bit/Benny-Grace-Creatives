import { useEffect, useState } from 'react';
import { db } from '../../lib/db';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    proofs: 0,
    pendingProofs: 0
  });
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    Promise.all([
      db.getServices(),
      db.getPortfolio(),
      db.getPaymentProofs()
    ]).then(([services, projects, proofs]) => {
      setStats({
        services: services.length,
        projects: projects.length,
        proofs: proofs.length,
        pendingProofs: proofs.filter(p => p.status === 'pending').length
      });
    });
  };

  const handleSync = async () => {
    setSyncing(true);
    setSyncStatus(null);
    try {
      const success = await db.syncLocalToSupabase();
      if (success) {
        setSyncStatus({ type: 'success', message: 'Data synced successfully to database!' });
        loadStats();
      } else {
        setSyncStatus({ type: 'error', message: 'Failed to sync data. Check connection.' });
      }
    } catch (err) {
      setSyncStatus({ type: 'error', message: 'An error occurred during sync.' });
    } finally {
      setSyncing(false);
      // Clear status after 5 seconds
      setTimeout(() => setSyncStatus(null), 5000);
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
        <button
          onClick={handleSync}
          disabled={syncing}
          className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-600/20 ${
            syncing 
              ? 'bg-green-600/50 cursor-not-allowed text-white/50' 
              : 'bg-green-600 hover:bg-green-500 text-white hover:scale-105 active:scale-95'
          }`}
        >
          <div className={`w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin ${syncing ? 'block' : 'hidden'}`} />
          <span>{syncing ? 'Syncing...' : 'Sync Data to Database'}</span>
        </button>
      </div>

      {syncStatus && (
        <div className={`mb-6 p-4 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-top-4 ${
          syncStatus.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
        }`}>
          {syncStatus.message}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl">
          <p className="text-gray-400 text-sm font-medium mb-1">Total Services</p>
          <p className="text-4xl font-bold text-white">{stats.services}</p>
        </div>
        
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl">
          <p className="text-gray-400 text-sm font-medium mb-1">Portfolio Projects</p>
          <p className="text-4xl font-bold text-white">{stats.projects}</p>
        </div>
        
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl">
          <p className="text-gray-400 text-sm font-medium mb-1">Total Training Applications</p>
          <p className="text-4xl font-bold text-white">{stats.proofs}</p>
        </div>
        
        <div className="bg-[#0a0a0a] border border-red-600/30 p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-red-600/5" />
          <div className="relative z-10">
            <p className="text-red-400 text-sm font-medium mb-1">Pending Approvals</p>
            <p className="text-4xl font-bold text-white">{stats.pendingProofs}</p>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl">
        <h2 className="text-2xl font-bold mb-4">Welcome back, Admin!</h2>
        <p className="text-gray-400 leading-relaxed">
          This is your complete CMS system. From the sidebar, you can manage your Services (add, edit, toggle promos), update your Portfolio, review student Training Proofs, and modify all sitewide Settings (contact info, bank details, homepage text). All changes made here will reflect instantly on the public website.
        </p>
      </div>
    </div>
  );
}
