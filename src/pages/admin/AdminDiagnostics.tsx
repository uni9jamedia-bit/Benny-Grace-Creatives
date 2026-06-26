import React, { useEffect, useState } from 'react';
import { supabase, hasSupabase, supabaseConfigInfo } from '../../lib/supabase';
import { db } from '../../lib/db';

export default function AdminDiagnostics() {
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const syncLocalToSupabase = async () => {
    if (!hasSupabase || !supabase) {
      addLog('❌ ERROR: Supabase is not configured. Cannot sync.');
      return;
    }

    setSyncing(true);
    addLog('--- STARTING COMPREHENSIVE SYNC ---');
    addLog('Using shared db.syncLocalToSupabase() engine...');
    
    try {
      const success = await db.syncLocalToSupabase();
      
      if (success) {
        addLog('✅ SUCCESS: All local data (Settings, Portfolio, Services, Testimonials, What I Do) has been upserted to Supabase.');
        addLog('ℹ️ Note: Updates are matched by Title/Name to prevent duplicates while allowing edits.');
      } else {
        addLog('❌ FAILED: The sync engine encountered an error. Check console for details.');
      }

      addLog('--- SYNC COMPLETE ---');
      addLog('Changes should now be visible across the application.');
      
    } catch (err: any) {
      addLog(`❌ CRITICAL EXCEPTION DURING SYNC: ${err.message || String(err)}`);
    }

    setSyncing(false);
  };

  const runDiagnostics = async () => {
    setLoading(true);
    setLogs(['[' + new Date().toLocaleTimeString() + '] Starting Fast Diagnostics...']);

    // Allow UI to paint the initial state before running heavy queries
    await new Promise(resolve => setTimeout(resolve, 50));

    addLog(`Config - URL: ${supabaseConfigInfo.isValidUrl ? '✅ Valid' : '❌ Invalid'}, Key: ${supabaseConfigInfo.hasKey ? '✅ Present' : '❌ Missing'}`);
    
    if (!supabase) {
      addLog('❌ ERROR: Supabase client is not initialized.');
      setLoading(false);
      return;
    }

    try {
      addLog('Checking Database Connection & RLS Policies...');
      
      // Run select and insert in parallel to save time
      const testItem = {
        title: 'Diagnostic Test Item',
        category: 'Test',
        description: 'Testing write permissions.',
        image_url: 'https://via.placeholder.com/150'
      };

      const [selectResult, insertResult] = await Promise.all([
        supabase.from('portfolio').select('id', { count: 'exact' }).limit(1),
        supabase.from('portfolio').insert([testItem]).select('id')
      ]);

      // Handle Select
      if (selectResult.error) {
        addLog(`❌ ERROR reading portfolio: ${selectResult.error.message}`);
        if (selectResult.error.code === 'PGRST125') {
          addLog(`💡 TIP: The table 'portfolio' doesn't exist or URL is malformed.`);
        }
      } else {
        addLog(`✅ READ SUCCESS: Connected to portfolio table. Total items: ${selectResult.count || 0}`);
      }

      // Handle Insert
      if (insertResult.error) {
        addLog(`❌ ERROR writing to portfolio: ${insertResult.error.message}`);
        addLog(`💡 Hint: RLS may be blocking writes or table doesn't exist.`);
      } else {
        addLog(`✅ WRITE SUCCESS: Test item inserted successfully.`);
        // Clean up test item
        if (insertResult.data && insertResult.data.length > 0) {
          const insertedId = insertResult.data[0].id;
          const { error: deleteError } = await supabase.from('portfolio').delete().eq('id', insertedId);
          if (deleteError) {
             addLog(`❌ ERROR during cleanup: ${deleteError.message}`);
          } else {
             addLog(`✅ CLEANUP SUCCESS: Test item removed.`);
          }
        }
      }
    } catch (err: any) {
      addLog(`❌ CRITICAL EXCEPTION: ${err.message || String(err)}`);
    }

    addLog('Diagnostics completed.');
    setLoading(false);
  };

  useEffect(() => {
    runDiagnostics();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Database Diagnostics</h1>
        <div className="flex space-x-4">
          <button 
            onClick={syncLocalToSupabase} 
            disabled={syncing || !hasSupabase}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50 transition"
          >
            {syncing ? 'Syncing...' : 'Sync Local Data to Database'}
          </button>
          <button 
            onClick={runDiagnostics} 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50 transition"
          >
            {loading ? 'Running...' : 'Run Diagnostics'}
          </button>
        </div>
      </div>

      <div className="bg-black border border-gray-800 rounded-lg p-4 font-mono text-sm overflow-auto h-[600px]">
        {logs.map((log, i) => (
          <div key={i} className={`mb-1 ${log.includes('❌') ? 'text-red-400' : log.includes('✅') ? 'text-green-400' : 'text-gray-300'}`}>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}
