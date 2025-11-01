'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTravelStore } from '@/lib/store';

export function ReelCarousel() {
  const pin = useTravelStore((state) => state.selectedPin);
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    setFocusedIndex(0);
  }, [pin?.id]);

  if (!pin) {
    return (
      <div className="flex h-60 items-center justify-center rounded-3xl bg-slate-900/80">
        <p className="text-sm text-slate-400">Select a destination pin to view reels.</p>
      </div>
    );
  }

  return (
    <section className="rounded-3xl bg-slate-900/80 p-4">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">{pin.name} Reels</h2>
          <p className="text-xs text-slate-400">Swipe to explore Instagram stories from this location.</p>
        </div>
        <span className="text-xs text-slate-400">{focusedIndex + 1} / {pin.reelUrls.length}</span>
      </header>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {pin.reelUrls.map((url, index) => (
          <motion.a
            key={url}
            href={url}
            target="_blank"
            rel="noreferrer"
            onFocus={() => setFocusedIndex(index)}
            onMouseEnter={() => setFocusedIndex(index)}
            className="group relative aspect-[9/16] overflow-hidden rounded-2xl bg-slate-800"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-semibold text-slate-200">Reel {index + 1}</span>
            </div>
            <div className="absolute bottom-2 left-2 flex items-center gap-2 text-xs text-slate-300 opacity-0 transition group-hover:opacity-100">
              <span>Open on Instagram</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
