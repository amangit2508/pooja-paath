import Link from 'next/link';
import { ShieldCheck, Calendar, Clock, MapPin } from 'lucide-react';

async function getPujas() {
  // In production fetch from API, direct server mock for SSR preview
  return [
    {
      id: 'kaal-sarp-ujjain',
      name: 'Kaal Sarp Dosh Nivaran Puja',
      category: 'Dosha Nivaran',
      temple: 'Mahakaleshwar Jyotirlinga, Ujjain',
      basePrice: 2799,
      durationMinutes: 180,
      imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'maha-rudrabhishek-kashi',
      name: 'Maha Rudrabhishek Puja',
      category: 'Health & Prosperity',
      temple: 'Kashi Vishwanath Temple, Varanasi',
      basePrice: 3499,
      durationMinutes: 120,
      imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    },
  ];
}

export default async function HomePage() {
  const pujas = await getPujas();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Perform Authentic Pujas at India's Holiest Temples
          </h1>
          <p className="text-lg sm:text-xl text-amber-100 max-w-2xl mx-auto">
            Book 100% verified Vedic Pandits for Online Sankalp Pujas & Temple Rituals in 2 minutes.
          </p>
          <div className="flex justify-center items-center gap-6 pt-4 text-sm font-medium text-amber-200">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-5 h-5 text-amber-300"/> 500+ Verified Pandits</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-5 h-5 text-amber-300"/> 10K+ Happy Devotees</span>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Popular Vedic Pujas</h2>
            <p className="text-stone-600">Conducted strictly according to Shastras</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pujas.map((puja) => (
            <div key={puja.id} className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden hover:shadow-lg transition flex flex-col justify-between">
              <img src={puja.imageUrl} alt={puja.name} className="w-full h-48 object-cover" />
              <div className="p-6 flex-grow space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 uppercase tracking-wider bg-amber-50 px-2 py-1 rounded w-fit">
                  {puja.category}
                </div>
                <h3 className="text-xl font-bold text-stone-900">{puja.name}</h3>
                <div className="text-sm text-stone-600 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-700" />
                    <span>{puja.temple}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-700" />
                    <span>{puja.durationMinutes} Minutes Ceremony</span>
                  </div>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-500 block">Starting at</span>
                  <span className="text-2xl font-black text-amber-900">₹{puja.basePrice}</span>
                </div>
                <Link
                  href={`/pujas/${puja.id}`}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-5 py-2.5 rounded-lg transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}