export type Currency = 'NAD' | 'USD';

export interface Pin {
  id: string;
  name: string;
  lat: number;
  lng: number;
  region: string;
  description: string;
  heroImage: string;
  tags: string[];
  reelUrls: string[];
  associatedLodgeIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Lodge {
  id: string;
  name: string;
  partner: 'Gondwana' | 'Knightsbridge';
  externalId: string;
  coordinates: { lat: number; lng: number };
  address: string;
  rating: number;
  amenities: string[];
  images: string[];
  minPrice: number;
  currency: Currency;
  policies: string;
  contact: {
    email?: string;
    phone?: string;
  };
  description: string;
  distanceFromPin?: number;
}

export interface RoomAvailability {
  roomTypeId: string;
  roomType: string;
  boardBasis: string;
  cancellable: boolean;
  price: number;
  currency: Currency;
  remaining: number;
}

export interface AvailabilityResponse {
  lodgeId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: RoomAvailability[];
}

export interface BookingPayload {
  lodgeId: string;
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  currency: Currency;
  customer: {
    name: string;
    email: string;
    phone: string;
    specialRequests?: string;
    arrivalTime?: string;
  };
}

export interface BookingRecord extends BookingPayload {
  id: string;
  userId?: string;
  holdRef?: string;
  providerRef?: string;
  paymentStatus: 'pending' | 'paid' | 'cancelled';
  itineraryDay?: number;
  createdAt: string;
}
