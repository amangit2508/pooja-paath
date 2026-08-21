'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Flame, User, LogOut } from 'lucide-react';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    // Reads session data for the current tab
    const stored = sessionStorage.getItem('user_data');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        sessionStorage.removeItem('user_data');
      }
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('auth_token');
    sessionStorage.removeItem('user_data');
    setUser(null);
    window.location.href = '/';
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    if (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') return '/dashboard/admin';
    if (user.role === 'PANDIT') return '/dashboard/pandit';
    return '/dashboard/devotee';
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-amber-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-2xl font-bold tracking-wide">
            <Flame className="w-8 h-8 text-amber-300 fill-amber-300" />
            <span>YatraPuja</span>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link href="/" className="hover:text-amber-200 transition text-sm font-medium">Home</Link>
            <Link href="/pujas" className="hover:text-amber-200 transition text-sm font-medium">Pujas</Link>
            <Link href="/temples" className="hover:text-amber-200 transition text-sm font-medium">Temples</Link>
            <Link href="/pandits/register" className="hover:text-amber-200 transition text-sm font-medium">Register as Pandit</Link>

            {user ? (
              <div className="flex items-center space-x-3">
                <Link
                  href={getDashboardLink()}
                  className="flex items-center space-x-1.5 bg-amber-800 hover:bg-amber-900 px-3.5 py-1.5 rounded-xl border border-amber-600/50 text-sm font-semibold transition"
                >
                  <User className="w-4 h-4 text-amber-300" />
                  <span>{user.name || user.mobile}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  className="text-amber-200 hover:text-white p-1.5 rounded-lg hover:bg-amber-800 transition"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl font-bold shadow-sm transition text-sm flex items-center gap-1.5"
              >
                Sign In
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Auth Dialog Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(userData) => setUser(userData)}
      />
    </>
  );
}