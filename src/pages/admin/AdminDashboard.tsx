import { useEffect, useState } from 'react';
import { db } from '../../lib/db';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    proofs: 0,
    pendingProofs: 0
  });

  useEffect(() => {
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
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      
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
