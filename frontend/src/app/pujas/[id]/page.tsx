'use client';
import { useState } from 'react';
import { Shield, Clock, CheckCircle2, Video, Sparkles } from 'lucide-react';
import { apiClient } from '../../../lib/api';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PujaDetailPage({ params }: { params: { id: string } }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    pujaType: 'ONLINE',
    bookingDate: '2026-08-25',
    timeSlot: '09:00 AM - 11:00 AM',
    yajmanName: '',
    gotra: '',
    devoteePhone: '+91',
    specialNotes: '',
  });

  const puja = {
    id: params.id,
    name: 'Kaal Sarp Dosh Nivaran Puja',
    temple: 'Mahakaleshwar Jyotirlinga, Ujjain',
    basePrice: 2799,
    significance: 'Relieves hardships, delays in career and marital discord caused by Rahu-Ketu axis.',
    samagri: ['Silver Nag-Nagin Pair', 'Navgrah Samidha', 'Havan Samagri', 'Ganga Jal'],
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Trigger Backend API Order
      const res = await apiClient.post('/bookings/create', {
        pujaId: puja.id,
        ...formData,
      });

      const { razorpayOrderId, totalAmount } = res.data.data;

      // 2. Open Razorpay Checkout Modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY || 'rzp_test_placeholder',
        amount: Math.round(totalAmount * 100),
        currency: 'INR',
        name: 'YatraPuja Spiritual Services',
        description: `${puja.name} Booking`,
        order_id: razorpayOrderId,
        handler: async function (response: any) {
          // 3. Verify Signature
          await apiClient.post('/payments/verify', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          alert('Puja booked and confirmed successfully!');
          window.location.href = '/dashboard/devotee';
        },
        prefill: {
          name: formData.yajmanName,
          contact: formData.devoteePhone,
        },
        theme: { color: '#b45309' },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Please sign in to book a puja.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <span className="text-amber-700 font-bold uppercase tracking-wider text-sm">{puja.temple}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-1">{puja.name}</h1>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h3 className="font-bold text-amber-900 flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-amber-600" /> Vedic Significance
            </h3>
            <p className="text-stone-700">{puja.significance}</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-stone-900 mb-4">Samagri Included</h3>
            <div className="grid grid-cols-2 gap-3">
              {puja.samagri.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-stone-700 bg-white p-3 rounded-lg border border-stone-200">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Step Booking Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-stone-200 p-6 h-fit sticky top-24">
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <div>
              <span className="text-xs text-stone-500 uppercase font-semibold">Total Offering</span>
              <div className="text-3xl font-black text-amber-900">₹{puja.basePrice} <span className="text-xs text-stone-500 font-normal">+ 18% GST</span></div>
            </div>
            <span className="bg-green-100 text-green-800 text-xs px-2.5 py-1 rounded-full font-bold">100% Shastra Verified</span>
          </div>

          <form onSubmit={handleBookingSubmit} className="space-y-4">
            {step === 1 && (
              <>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Puja Mode</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, pujaType: 'ONLINE' })}
                      className={`p-3 text-sm font-bold rounded-lg border flex flex-col items-center gap-1 ${
                        formData.pujaType === 'ONLINE' ? 'bg-amber-600 text-white border-amber-600' : 'bg-stone-50 text-stone-700'
                      }`}
                    >
                      <Video className="w-4 h-4" /> Online (Live)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, pujaType: 'OFFLINE_TEMPLE' })}
                      className={`p-3 text-sm font-bold rounded-lg border flex flex-col items-center gap-1 ${
                        formData.pujaType === 'OFFLINE_TEMPLE' ? 'bg-amber-600 text-white border-amber-600' : 'bg-stone-50 text-stone-700'
                      }`}
                    >
                      <Shield className="w-4 h-4" /> Temple Visit
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Select Date</label>
                  <input
                    type="date"
                    value={formData.bookingDate}
                    onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                    className="w-full border rounded-lg p-2.5 text-sm"
                    required
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg transition"
                >
                  Continue to Yajman Details
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Yajman (Primary Devotee) Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.yajmanName}
                    onChange={(e) => setFormData({ ...formData, yajmanName: e.target.value })}
                    className="w-full border rounded-lg p-2.5 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Gotra</label>
                  <input
                    type="text"
                    placeholder="e.g. Kashyap (or Not Known)"
                    value={formData.gotra}
                    onChange={(e) => setFormData({ ...formData, gotra: e.target.value })}
                    className="w-full border rounded-lg p-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">WhatsApp Mobile Number</label>
                  <input
                    type="text"
                    value={formData.devoteePhone}
                    onChange={(e) => setFormData({ ...formData, devoteePhone: e.target.value })}
                    className="w-full border rounded-lg p-2.5 text-sm"
                    required
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 bg-stone-200 text-stone-700 font-bold py-3 rounded-lg text-sm"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-2/3 bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg text-sm transition"
                  >
                    {loading ? 'Initiating...' : 'Proceed to Payment'}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}