'use client';
import { useState } from 'react';
import { Users, FileCheck, CheckCircle2, XCircle, TrendingUp, IndianRupee, Eye } from 'lucide-react';

export default function AdminDashboard() {
  const [stats] = useState({
    totalRevenue: '₹2,48,900',
    totalBookings: '124',
    pendingKYC: '2',
    activePandits: '48',
  });

  const [panditsQueue, setPanditsQueue] = useState([
    {
      id: 'p-01',
      name: 'Acharya Suresh Tripathi',
      city: 'Haridwar',
      experienceYears: 12,
      specialization: 'Navgrah Shanti, Ganga Aarti',
      status: 'PENDING_VERIFICATION',
      docUrl: 'https://placeholder-kyc.com/doc.pdf',
    },
    {
      id: 'p-02',
      name: 'Pandit Rameshwar Shukla',
      city: 'Varanasi',
      experienceYears: 15,
      specialization: 'Rudrabhishek, Mahamrityunjaya',
      status: 'PENDING_VERIFICATION',
      docUrl: 'https://placeholder-kyc.com/doc.pdf',
    },
  ]);

  const handleApprove = (id: string) => {
    setPanditsQueue(panditsQueue.filter((p) => p.id !== id));
    alert(`Pandit ${id} approved successfully! Notification sent.`);
  };

  const handleReject = (id: string) => {
    setPanditsQueue(panditsQueue.filter((p) => p.id !== id));
    alert(`Pandit application ${id} rejected.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-stone-900 mb-8">Super Admin Overview</h1>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="bg-green-50 p-3 rounded-xl text-green-700"><IndianRupee className="w-6 h-6" /></div>
          <div>
            <span className="text-xs font-bold text-stone-500 uppercase">Gross Revenue (GMV)</span>
            <div className="text-2xl font-black text-stone-900">{stats.totalRevenue}</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="bg-amber-50 p-3 rounded-xl text-amber-700"><TrendingUp className="w-6 h-6" /></div>
          <div>
            <span className="text-xs font-bold text-stone-500 uppercase">Total Bookings</span>
            <div className="text-2xl font-black text-stone-900">{stats.totalBookings}</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 p-3 rounded-xl text-blue-700"><Users className="w-6 h-6" /></div>
          <div>
            <span className="text-xs font-bold text-stone-500 uppercase">Active Pandits</span>
            <div className="text-2xl font-black text-stone-900">{stats.activePandits}</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="bg-purple-50 p-3 rounded-xl text-purple-700"><FileCheck className="w-6 h-6" /></div>
          <div>
            <span className="text-xs font-bold text-stone-500 uppercase">Pending KYC Reviews</span>
            <div className="text-2xl font-black text-stone-900">{panditsQueue.length}</div>
          </div>
        </div>
      </div>

      {/* KYC Approvals Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-stone-900">Pandit KYC Verification Queue</h2>
          <span className="text-xs text-stone-500">Auto-synced with Document Storage</span>
        </div>

        {panditsQueue.length === 0 ? (
          <div className="p-8 text-center text-stone-500 text-sm">
            All pandit verification requests have been processed.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-stone-600 font-bold text-xs uppercase border-b">
                <tr>
                  <th className="p-4">Name & Experience</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Specialization</th>
                  <th className="p-4">ID Document</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {panditsQueue.map((pandit) => (
                  <tr key={pandit.id} className="hover:bg-stone-50 transition">
                    <td className="p-4 font-semibold text-stone-900">
                      {pandit.name}
                      <span className="block text-xs font-normal text-stone-500">{pandit.experienceYears} Years Experience</span>
                    </td>
                    <td className="p-4 text-stone-600">{pandit.city}</td>
                    <td className="p-4 text-stone-600">{pandit.specialization}</td>
                    <td className="p-4">
                      <a
                        href={pandit.docUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-amber-700 hover:underline font-semibold"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Proof
                      </a>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleApprove(pandit.id)}
                        className="inline-flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button
                        onClick={() => handleReject(pandit.id)}
                        className="inline-flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}