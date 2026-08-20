'use client';
import { useState } from 'react';
import { apiClient } from '../../../lib/api';

export default function PanditRegistrationPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    experienceYears: '10',
    specializations: ['Kaal Sarp Dosh', 'Rudrabhishek'],
    languages: ['Hindi', 'Sanskrit'],
    templeAffiliation: '',
    idProofType: 'AADHAAR',
    idProofUrl: 'https://placeholder-kyc.com/doc.pdf',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/pandits/kyc', formData);
      alert('Registration submitted! Our verification team will review your KYC within 24 hours.');
      window.location.href = '/dashboard/pandit';
    } catch (err: any) {
      alert(err.response?.data?.message || 'Please log in to submit KYC.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md border border-stone-200">
        <h1 className="text-2xl font-bold text-stone-900 mb-2">Pandit Partner Onboarding</h1>
        <p className="text-sm text-stone-600 mb-6">Step {step} of 3 - Fill details to get verified & start receiving bookings</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 1 && (
            <>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Full Name (with Title)</label>
                <input
                  type="text"
                  placeholder="e.g. Acharya Rameshwar Joshi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border p-2.5 rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City / Primary Location</label>
                <input
                  type="text"
                  placeholder="e.g. Ujjain, Varanasi, Haridwar"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full border p-2.5 rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Full Residential Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full border p-2.5 rounded-lg text-sm"
                  required
                />
              </div>
              <button type="button" onClick={() => setStep(2)} className="w-full bg-amber-600 text-white font-bold py-2.5 rounded-lg">
                Next: Professional Details
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Years of Vedic Experience</label>
                <input
                  type="number"
                  value={formData.experienceYears}
                  onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                  className="w-full border p-2.5 rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Temple Affiliation (if any)</label>
                <input
                  type="text"
                  placeholder="e.g. Trimbakeshwar Temple Trust"
                  value={formData.templeAffiliation}
                  onChange={(e) => setFormData({ ...formData, templeAffiliation: e.target.value })}
                  className="w-full border p-2.5 rounded-lg text-sm"
                />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-stone-200 py-2.5 rounded-lg font-bold">Back</button>
                <button type="button" onClick={() => setStep(3)} className="w-2/3 bg-amber-600 text-white font-bold py-2.5 rounded-lg">Next: KYC Document</button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Select Identity Proof</label>
                <select
                  value={formData.idProofType}
                  onChange={(e) => setFormData({ ...formData, idProofType: e.target.value })}
                  className="w-full border p-2.5 rounded-lg text-sm"
                >
                  <option value="AADHAAR">Aadhaar Card</option>
                  <option value="PAN">PAN Card</option>
                  <option value="VEDIC_CERTIFICATE">Vedic Gurukul Degree</option>
                </select>
              </div>
              <div className="border-2 border-dashed border-stone-300 rounded-lg p-6 text-center">
                <p className="text-xs text-stone-500 mb-2">Upload Clear Photo or PDF (Max 5MB)</p>
                <input type="file" className="text-xs text-stone-600" />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setStep(2)} className="w-1/3 bg-stone-200 py-2.5 rounded-lg font-bold">Back</button>
                <button type="submit" className="w-2/3 bg-amber-600 text-white font-bold py-2.5 rounded-lg">Submit for Verification</button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}