import { NextRequest, NextResponse } from 'next/server';
import { createProvisionalBooking } from '@/lib/knightsbridge';
import { BookingPayload } from '@/lib/types';

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as BookingPayload;

  try {
    const result = await createProvisionalBooking(payload);
    return NextResponse.json(result);
  } catch (error) {
    console.error('[book]', error);
    return NextResponse.json(
      { message: 'Unable to secure a booking hold at the moment.' },
      { status: 502 }
    );
  }
}
