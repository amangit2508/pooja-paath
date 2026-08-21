'use client';
import { useState, useEffect } from 'react';
import { X, User, KeyRound, Flame, MessageSquare, Smartphone, Loader2, ArrowRight } from 'lucide-react';
import { apiClient } from '../lib/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: any) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpChannel, setOtpChannel] = useState<'SMS' | 'WHATSAPP'>('SMS');
  const [otpCode, setOtpCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(30);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 'OTP' && resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [step, resendTimer]);

  if (!isOpen) return null;

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }

    const cleanNumber = mobileNumber.replace(/\D/g, '');
    if (cleanNumber.length !== 10 || !/^[6-9]/.test(cleanNumber)) {
      setError('Please enter a valid 10-digit Indian mobile number');
      return;
    }

    setLoading(true);
    const formattedMobile = `+91${cleanNumber}`;

    try {
      await apiClient.post('/auth/otp/request', {
        mobile: formattedMobile,
        channel: otpChannel,
      });
      setStep('OTP');
      setResendTimer(30);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otpCode.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }

    setLoading(true);
    const formattedMobile = `+91${mobileNumber.replace(/\D/g, '')}`;

    try {
      const res = await apiClient.post('/auth/otp/verify', {
        mobile: formattedMobile,
        otpCode,
        name: fullName.trim(),
      });

      const { token, user } = res.data;
      sessionStorage.setItem('auth_token', token);
      sessionStorage.setItem('user_data', JSON.stringify(user));

      onLoginSuccess(user);
      onClose();
      resetForm();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid or expired OTP code.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep('PHONE');
    setFullName('');
    setMobileNumber('');
    setOtpCode('');
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden">
        
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 p-6 text-white text-center relative">
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="absolute top-4 right-4 text-amber-200 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="w-12 h-12 bg-amber-600/50 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-amber-400/30">
            <Flame className="w-7 h-7 text-amber-300 fill-amber-300" />
          </div>
          <h2 className="text-xl font-bold">Sign In to YatraPuja</h2>
          <p className="text-xs text-amber-200 mt-1">Access your spiritual bookings & offerings</p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          {step === 'PHONE' ? (
            <form onSubmit={handleSendOTP} className="space-y-4">
              {/* Full Name Input */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3.5 text-stone-400" />
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 text-sm focus:outline-amber-600 focus:bg-white transition"
                    autoFocus
                    required
                  />
                </div>
              </div>

              {/* Mobile Number Input */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                  Mobile Number
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-stone-500 font-semibold text-sm border-r border-stone-300 pr-2.5">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="Enter 10-digit number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full pl-16 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 text-sm focus:outline-amber-600 focus:bg-white transition"
                    required
                  />
                </div>
              </div>

              {/* Channel Selector */}
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-2">
                  Receive OTP via:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOtpChannel('SMS')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition ${
                      otpChannel === 'SMS'
                        ? 'border-amber-600 bg-amber-50 text-amber-900'
                        : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-amber-700" /> SMS Text
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpChannel('WHATSAPP')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition ${
                      otpChannel === 'WHATSAPP'
                        ? 'border-green-600 bg-green-50 text-green-900'
                        : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 text-green-600" /> WhatsApp
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending OTP...
                  </>
                ) : (
                  <>
                    Send OTP <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Enter 6-Digit OTP
                  </label>
                  <button
                    type="button"
                    onClick={() => setStep('PHONE')}
                    className="text-xs text-amber-700 hover:underline font-semibold"
                  >
                    Change Number
                  </button>
                </div>

                <div className="relative">
                  <KeyRound className="w-5 h-5 absolute left-3.5 top-3.5 text-stone-400" />
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="••••••"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 text-center tracking-[0.4em] font-mono text-lg font-bold focus:outline-amber-600 focus:bg-white transition"
                    autoFocus
                    required
                  />
                </div>
                <p className="text-xs text-stone-500 mt-1.5 text-center">
                  Sent to +91 {mobileNumber}
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || otpCode.length !== 6}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
                  </>
                ) : (
                  `Verify & Sign in as ${fullName}`
                )}
              </button>

              <div className="text-center pt-2">
                {resendTimer > 0 ? (
                  <span className="text-xs text-stone-500">
                    Resend code in <strong className="text-amber-800">{resendTimer}s</strong>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    className="text-xs font-bold text-amber-700 hover:underline"
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}