import { NextRequest, NextResponse } from 'next/server';
import { fetchAvailability } from '@/lib/knightsbridge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lodgeId = searchParams.get('lodgeId');
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests = Number(searchParams.get('guests') ?? '2');

  if (!lodgeId || !checkIn || !checkOut) {
    return NextResponse.json({ message: 'Missing required parameters.' }, { status: 400 });
  }

  try {
    const availability = await fetchAvailability(lodgeId, checkIn, checkOut, guests);
    return NextResponse.json(availability);
  } catch (error) {
    console.error('[availability]', error);
    return NextResponse.json(
      { message: 'Failed to fetch availability. Please try different dates.' },
      { status: 502 }
    );
  }
}
