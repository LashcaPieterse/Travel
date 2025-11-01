'use client';

import { addDays, format } from 'date-fns';
import { useEffect, useState } from 'react';
import { useTravelStore } from '@/lib/store';
import { AvailabilityResponse } from '@/lib/types';

interface AvailabilityCalendarProps {
  availability?: AvailabilityResponse;
  onDatesChange?: (checkIn: string, checkOut: string) => void;
}

export function AvailabilityCalendar({ availability, onDatesChange }: AvailabilityCalendarProps) {
  const pin = useTravelStore((state) => state.selectedPin);
  const [checkIn, setCheckIn] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [checkOut, setCheckOut] = useState(() => format(addDays(new Date(), 2), 'yyyy-MM-dd'));

  useEffect(() => {
    onDatesChange?.(checkIn, checkOut);
  }, [checkIn, checkOut, onDatesChange]);

  if (!pin) {
    return null;
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
      <header className="mb-4">
        <h2 className="text-lg font-semibold text-white">Plan your stay</h2>
        <p className="text-xs text-slate-400">Select travel dates to check real-time availability and pricing.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs uppercase tracking-wide text-slate-400">
          Check-in
          <input
            type="date"
            value={checkIn}
            onChange={(event) => {
              const value = event.target.value;
              setCheckIn(value);
              onDatesChange?.(value, checkOut);
            }}
            className="rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-white focus:border-primary focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs uppercase tracking-wide text-slate-400">
          Check-out
          <input
            type="date"
            value={checkOut}
            onChange={(event) => {
              const value = event.target.value;
              setCheckOut(value);
              onDatesChange?.(checkIn, value);
            }}
            className="rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-white focus:border-primary focus:outline-none"
          />
        </label>
      </div>
      <div className="mt-6 space-y-3">
        {availability?.rooms?.length ? (
          availability.rooms.map((room) => (
            <div key={room.roomTypeId} className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">{room.roomType}</h3>
                  <p className="text-xs text-slate-400">{room.boardBasis} · {room.cancellable ? 'Free cancellation' : 'Non-refundable'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Total</p>
                  <p className="text-lg font-bold text-white">{room.currency} {room.price.toLocaleString('en-US')}</p>
                  {room.remaining <= 3 && (
                    <p className="text-xs font-semibold text-red-400">Only {room.remaining} left</p>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-400">Use the availability button to pull live rates from Knightsbridge.</p>
        )}
      </div>
    </section>
  );
}
