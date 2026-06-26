import { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { PaymentProof } from '../../types';
import { Button } from '../../components/ui';
import { CheckCircle, XCircle, Trash2, ExternalLink } from 'lucide-react';

export default function AdminProofs() {
  const [proofs, setProofs] = useState<PaymentProof[]>([]);

  useEffect(() => {
    loadProofs();
  }, []);

  const loadProofs = async () => {
    const data = await db.getPaymentProofs();
    setProofs(data);
  };

  const handleUpdateStatus = async (id: string, status: 'approved' | 'rejected') => {
    // Optimistic UI Update
    setProofs(prev => prev.map(proof => proof.id === id ? { ...proof, status } : proof));

    // Background DB operation
    try {
      await db.updatePaymentProofStatus(id, status);
      loadProofs();
    } catch (error) {
      console.error("Error updating status:", error);
      loadProofs(); // Revert on error
    }
  };

  const handleDelete = async (idToDelete: string) => {
    if (!window.confirm("Are you sure you want to delete this payment record permanently?")) return;

    // Optimistic UI Update
    setProofs(prev => prev.filter(proof => proof.id !== idToDelete));

    // Background DB operation
    try {
      await db.deletePaymentProof(idToDelete);
      loadProofs();
    } catch (error) {
      console.error("Error deleting proof:", error);
      loadProofs(); // Revert on error
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Training Payment Proofs</h1>

      <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Student Info</th>
                <th className="px-6 py-4 font-medium">Program</th>
                <th className="px-6 py-4 font-medium">Proof Link</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {proofs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No payment proofs submitted yet.
                  </td>
                </tr>
              ) : proofs.map(proof => (
                <tr key={proof.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                    {new Date(proof.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{proof.fullName}</div>
                    <div className="text-gray-500">{proof.email}</div>
                    <div className="text-gray-500">{proof.phone}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    {proof.program}
                  </td>
                  <td className="px-6 py-4">
                    {proof.proofUrl ? (
                      <div className="relative group w-20 h-20 rounded border border-white/10 overflow-hidden">
                        <img src={proof.proofUrl} alt="Proof" className="w-full h-full object-cover" />
                        <a href={proof.proofUrl} target="_blank" rel="noreferrer" className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" title="View Full Image">
                          <ExternalLink className="w-5 h-5 text-white" />
                        </a>
                      </div>
                    ) : (
                      <span className="text-gray-500 text-xs">No image</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      proof.status === 'approved' ? 'bg-green-100 text-green-800' :
                      proof.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {proof.status.charAt(0).toUpperCase() + proof.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {proof.status === 'pending' && (
                      <>
                        <button onClick={() => handleUpdateStatus(proof.id, 'approved')} title="Approve" className="text-green-500 hover:text-green-400 p-1">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button onClick={() => handleUpdateStatus(proof.id, 'rejected')} title="Reject" className="text-yellow-500 hover:text-yellow-400 p-1">
                          <XCircle className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    <button onClick={() => handleDelete(proof.id)} title="Delete Record" className="text-red-500 hover:text-red-400 p-1">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
