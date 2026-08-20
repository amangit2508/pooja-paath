import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'YatraPuja | Book Authentic Vedic Pujas Online & at Temples',
  description: 'Book 1100+ verified Vedic Pujas across 1000+ top Indian Temples like Ujjain, Kashi Vishwanath & Haridwar.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      </head>
      <body className="bg-stone-50 text-stone-900 min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <footer className="bg-stone-900 text-stone-300 py-8 text-center text-sm">
          <p>© 2026 YatraPuja Platform. All Rights Reserved. Compliant with IT Act & GST Norms.</p>
        </footer>
      </body>
    </html>
  );
}