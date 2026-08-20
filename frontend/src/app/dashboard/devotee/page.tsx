'use client';
import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api';
import { Calendar, Video, CheckCircle, Clock } from 'lucide-react';

export default function DevoteeDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get('/bookings/my')
      .then((res) => setBookings(res.data.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-stone-900 mb-2">My Puja Bookings</h1>
      <p className="text-stone-600 mb-8">Track upcoming ceremonies, view video links, and download invoices.</p>

      {loading ? (
        <p>Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-stone-200 text-center">
          <p className="text-stone-600">No bookings found. Discover and book your first puja!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">{b.bookingNumber}</span>
                  <span className="text-xs px-2 py-0.5 rounded font-bold bg-green-100 text-green-800">{b.status}</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900">{b.puja.name}</h3>
                <p className="text-xs text-stone-600 flex items-center gap-2 mt-1">
                  <Calendar className="w-4 h-4 text-amber-700" /> {new Date(b.bookingDate).toLocaleDateString()} | {b.timeSlot}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {b.livestreamUrl && (
                  <a
                    href={b.livestreamUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                  >
                    <Video className="w-4 h-4" /> Join Live Stream
                  </a>
                )}
                <div className="text-right">
                  <span className="text-xs text-stone-500 block">Amount Paid</span>
                  <span className="font-bold text-stone-900">₹{b.totalAmount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}