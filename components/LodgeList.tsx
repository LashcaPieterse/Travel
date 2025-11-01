'use client';

import { useMemo } from 'react';
import { useTravelStore } from '@/lib/store';
import lodges from '@/data/lodges';

interface LodgeListProps {
  onCheckAvailability?: (lodgeId: string) => void;
  isLoading?: boolean;
}

export function LodgeList({ onCheckAvailability, isLoading }: LodgeListProps) {
  const pin = useTravelStore((state) => state.selectedPin);

  const filteredLodges = useMemo(() => {
    if (!pin) return [];
    return lodges.filter((lodge) => pin.associatedLodgeIds.includes(lodge.id));
  }, [pin]);

  if (!pin) {
    return (
      <div className="rounded-3xl bg-slate-900/80 p-6">
        <p className="text-sm text-slate-400">Choose a destination on the map to see available lodges.</p>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      {filteredLodges.map((lodge) => (
        <article
          key={lodge.id}
          className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg transition hover:border-primary/70"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">{lodge.name}</h3>
              <p className="text-xs uppercase tracking-wide text-primary">{pin.region} · {lodge.rating.toFixed(1)}★</p>
              <p className="mt-2 text-sm text-slate-300">{lodge.description}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">from</p>
              <p className="text-xl font-bold text-white">N$ {lodge.minPrice.toLocaleString('en-US')}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
            {lodge.amenities.map((amenity) => (
              <span key={amenity} className="rounded-full bg-slate-800 px-3 py-1">
                {amenity}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-slate-400">Distance · {lodge.distanceFromPin ?? '—'} km</span>
            <button
              type="button"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-primary/80 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
              onClick={() => onCheckAvailability?.(lodge.id)}
              disabled={isLoading}
            >
              {isLoading ? 'Loading…' : 'Check availability'}
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
