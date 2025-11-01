'use client';

import { useEffect } from 'react';
import { MapScene } from '@/components/MapScene';
import { ReelCarousel } from '@/components/ReelCarousel';
import { Pin } from '@/lib/types';
import { useTravelStore } from '@/lib/store';

interface MapPanelProps {
  pins: Pin[];
}

export function MapPanel({ pins }: MapPanelProps) {
  const setPins = useTravelStore((state) => state.setPins);
  const selectPin = useTravelStore((state) => state.selectPin);
  const selectedPin = useTravelStore((state) => state.selectedPin);

  useEffect(() => {
    setPins(pins);
    if (!selectedPin && pins.length > 0) {
      selectPin(pins[0].id);
    }
  }, [pins, selectPin, selectedPin, setPins]);

  return (
    <div className="grid gap-4">
      <div className="h-[400px] overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-lg">
        <MapScene />
      </div>
      <ReelCarousel />
    </div>
  );
}
