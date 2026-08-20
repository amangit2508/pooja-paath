import { prisma } from '../src/config/db';
import { Role, KYCStatus, PujaType } from '@prisma/client';

async function main() {
  console.log('Seeding initial data...');

  // 1. Create Super Admin
  const admin = await prisma.user.upsert({
    where: { mobile: '+919999999999' },
    update: {},
    create: {
      mobile: '+919999999999',
      email: 'admin@yatrapuja.com',
      name: 'Platform Super Admin',
      role: Role.SUPER_ADMIN,
      isVerified: true,
    },
  });

  // 2. Create Temples
  const ujjainTemple = await prisma.temple.create({
    data: {
      name: 'Mahakaleshwar Jyotirlinga Temple',
      deity: 'Lord Shiva',
      city: 'Ujjain',
      state: 'Madhya Pradesh',
      address: 'Jaisinghpura, Ujjain, MP 456006',
      description: 'One of the twelve sacred Jyotirlingas, known for the ancient Bhasma Aarti and Kaal Sarp rituals.',
      timings: '04:00 AM - 11:00 PM',
      darshanLiveUrl: 'https://live.mahakaleshwar.nic.in',
      imageUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=800&q=80',
    },
  });

  const kashiTemple = await prisma.temple.create({
    data: {
      name: 'Kashi Vishwanath Temple',
      deity: 'Lord Shiva',
      city: 'Varanasi',
      state: 'Uttar Pradesh',
      address: 'Lahori Tola, Varanasi, UP 221001',
      description: 'The spiritual heart of India on the banks of the sacred Ganges River.',
      timings: '03:00 AM - 11:00 PM',
      darshanLiveUrl: 'https://shrikashivishwanath.org',
      imageUrl: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    },
  });

  // 3. Create Pujas
  await prisma.puja.create({
    data: {
      name: 'Kaal Sarp Dosh Nivaran Puja',
      category: 'Dosha Nivaran',
      templeId: ujjainTemple.id,
      description: 'Complete Vedic ritual performed at the holy banks of Shipra river in Ujjain to mitigate malefic planetary configurations.',
      significance: 'Relieves hardships, delays in career and marital discord caused by Rahu-Ketu axis.',
      samagriIncluded: ['Silver Nag-Nagin Pair', 'Navgrah Samidha', 'Havan Samagri', 'Ghee', 'Ganga Jal'],
      durationMinutes: 180,
      basePrice: 2799.0,
      allowedTypes: [PujaType.OFFLINE_TEMPLE, PujaType.ONLINE],
      imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80',
      faqs: [
        { q: 'Can I join via video call?', a: 'Yes, full 1080p live streaming link is provided via WhatsApp and Dashboard.' },
        { q: 'Will Prasad be sent home?', a: 'Yes, authentic temple prasad will be couriered to your registered address.' },
      ],
    },
  });

  await prisma.puja.create({
    data: {
      name: 'Maha Rudrabhishek Puja',
      category: 'Health & Prosperity',
      templeId: kashiTemple.id,
      description: 'Sacred chanting of Sri Rudram along with abhishek of Shivling using 11 holy dravyas.',
      significance: 'Bestows health, prosperity, removes negative energies and eliminates planetary distress.',
      samagriIncluded: ['Panchamrit', 'Belpatra', 'Dhatura', 'Bhasma', 'Chandan'],
      durationMinutes: 120,
      basePrice: 3499.0,
      allowedTypes: [PujaType.ONLINE, PujaType.OFFLINE_TEMPLE, PujaType.OFFLINE_HOME],
      imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    },
  });

  // 4. Create Verified Pandit
  await prisma.user.create({
    data: {
      mobile: '+919876543210',
      email: 'acharya.shastri@yatrapuja.com',
      name: 'Acharya Vidyadhar Shastri',
      role: Role.PANDIT,
      isVerified: true,
      panditProfile: {
        create: {
          specializations: ['Kaal Sarp Dosh', 'Rudrabhishek', 'Vedic Astrology', 'Griha Pravesh'],
          languages: ['Hindi', 'Sanskrit', 'Gujarati', 'English'],
          experienceYears: 18,
          address: 'Ram Ghat, Near Mahakal Mandir',
          city: 'Ujjain',
          templeAffiliation: 'Mahakaleshwar Temple Trust',
          kycStatus: KYCStatus.VERIFIED,
          idProofType: 'AADHAAR',
          ratingAvg: 4.95,
          ratingCount: 142,
          isAvailable: true,
        },
      },
    },
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });