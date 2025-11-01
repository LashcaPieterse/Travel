import axios from 'axios';
import { AvailabilityResponse, BookingPayload } from './types';

const API_BASE = process.env.KNIGHTSBRIDGE_API ?? 'https://api.knightsbridge.travel';
const API_KEY = process.env.KNIGHTSBRIDGE_KEY ?? '';
const API_SECRET = process.env.KNIGHTSBRIDGE_SECRET ?? '';

export async function fetchAvailability(
  lodgeId: string,
  checkIn: string,
  checkOut: string,
  guests: number
): Promise<AvailabilityResponse> {
  if (!API_KEY || !API_SECRET) {
    return {
      lodgeId,
      checkIn,
      checkOut,
      guests,
      rooms: [
        {
          roomTypeId: 'mock-suite',
          roomType: 'Desert View Suite',
          boardBasis: 'Dinner, bed & breakfast',
          cancellable: true,
          price: 7800,
          currency: 'NAD',
          remaining: 4
        }
      ]
    };
  }

  const url = `${API_BASE}/availability`;
  const response = await axios.post(
    url,
    { lodgeId, checkIn, checkOut, guests },
    {
      headers: {
        'X-API-KEY': API_KEY,
        'X-API-SECRET': API_SECRET
      }
    }
  );

  return response.data;
}

export async function createProvisionalBooking(payload: BookingPayload) {
  if (!API_KEY || !API_SECRET) {
    return {
      holdRef: `DEV-${Date.now()}`,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      status: 'pending'
    };
  }

  const url = `${API_BASE}/book`; // placeholder
  const response = await axios.post(url, payload, {
    headers: {
      'X-API-KEY': API_KEY,
      'X-API-SECRET': API_SECRET
    }
  });

  return response.data;
}

export async function confirmBooking(holdRef: string, paymentReference: string) {
  if (!API_KEY || !API_SECRET) {
    return {
      providerRef: `DEV-CONF-${Date.now()}`,
      holdRef,
      paymentReference,
      status: 'paid'
    };
  }

  const url = `${API_BASE}/book/confirm`;
  const response = await axios.post(
    url,
    { holdRef, paymentReference },
    {
      headers: {
        'X-API-KEY': API_KEY,
        'X-API-SECRET': API_SECRET
      }
    }
  );

  return response.data;
}
