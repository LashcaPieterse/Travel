'use client';

import { useState, useTransition } from 'react';
import { AvailabilityCalendar } from '@/components/AvailabilityCalendar';
import { LodgeList } from '@/components/LodgeList';
import { useTravelStore } from '@/lib/store';

export function LodgesPanel() {
  const [isPending, startTransition] = useTransition();
  const availability = useTravelStore((state) => state.availability);
  const setAvailability = useTravelStore((state) => state.setAvailability);
  const setLoading = useTravelStore((state) => state.setLoading);
  const isLoading = useTravelStore((state) => state.isLoading);
  const [dates, setDates] = useState(() => {
    const today = new Date();
    const checkIn = today.toISOString().split('T')[0];
    const checkOutDate = new Date(today);
    checkOutDate.setDate(today.getDate() + 2);
    const checkOut = checkOutDate.toISOString().split('T')[0];
    return { checkIn, checkOut };
  });

  const handleCheckAvailability = (lodgeId: string) => {
    setLoading(true);
    startTransition(async () => {
      try {
        const response = await fetch(
          `/api/availability?lodgeId=${lodgeId}&checkIn=${dates.checkIn}&checkOut=${dates.checkOut}&guests=2`
        );
        if (!response.ok) throw new Error('Failed to fetch availability');
        const data = await response.json();
        setAvailability(data);
      } catch (error) {
        console.error(error);
        setAvailability(undefined);
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-900/70 p-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Accommodation</h2>
          <p className="text-xs text-slate-400">
            Filter lodges, explore availability, and build day-by-day itineraries.
          </p>
        </div>
        {isPending && <span className="text-xs text-primary">Loading…</span>}
      </div>
      <LodgeList onCheckAvailability={handleCheckAvailability} isLoading={isLoading} />
      <AvailabilityCalendar
        availability={availability}
        onDatesChange={(checkIn, checkOut) => setDates({ checkIn, checkOut })}
      />
    </div>
  );
}
