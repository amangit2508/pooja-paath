export interface Temple {
  id: string;
  name: string;
  deity: string;
  city: string;
  state: string;
  description: string;
  timings: string;
  imageUrl: string;
}

export interface Puja {
  id: string;
  name: string;
  category: string;
  description: string;
  significance: string;
  samagriIncluded: string[];
  durationMinutes: number;
  basePrice: number;
  allowedTypes: ('ONLINE' | 'OFFLINE_TEMPLE' | 'OFFLINE_HOME')[];
  imageUrl: string;
  temple?: Temple;
  faqs?: { q: string; a: string }[];
}

export interface Booking {
  id: string;
  bookingNumber: string;
  pujaType: string;
  bookingDate: string;
  timeSlot: string;
  yajmanName: string;
  gotra: string;
  totalAmount: number;
  status: string;
  livestreamUrl?: string;
  puja: Puja;
}