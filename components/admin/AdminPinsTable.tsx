'use client';

import { useState } from 'react';
import { Pin } from '@/lib/types';
import { useForm } from 'react-hook-form';

interface AdminPinsTableProps {
  pins: Pin[];
}

type FormValues = Pick<
  Pin,
  'id' | 'name' | 'lat' | 'lng' | 'region' | 'description' | 'tags' | 'reelUrls' | 'associatedLodgeIds' | 'heroImage'
>;

export function AdminPinsTable({ pins }: AdminPinsTableProps) {
  const [selectedPin, setSelectedPin] = useState<Pin | null>(pins[0] ?? null);
  const { register, handleSubmit, reset } = useForm<FormValues>();

  const onSubmit = handleSubmit((values) => {
    console.log('TODO: Persist pin', values);
    reset();
  });

  return (
    <div className="grid gap-6 md:grid-cols-[2fr_3fr]">
      <aside className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="text-lg font-semibold text-white">Pins</h2>
        <ul className="mt-4 space-y-2 text-sm text-slate-200">
          {pins.map((pin) => (
            <li key={pin.id}>
              <button
                type="button"
                onClick={() => setSelectedPin(pin)}
                className={`w-full rounded-2xl px-3 py-2 text-left transition hover:bg-slate-800/80 ${
                  selectedPin?.id === pin.id ? 'bg-slate-800/80' : ''
                }`}
              >
                <p className="font-semibold">{pin.name}</p>
                <p className="text-xs text-slate-400">{pin.region}</p>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">{selectedPin ? 'Edit Pin' : 'Create Pin'}</h2>
            <p className="text-xs text-slate-400">
              Capture coordinates, default view, Instagram reels, and lodge associations.
            </p>
          </div>
          <button className="rounded-full border border-primary px-4 py-2 text-xs font-semibold text-primary">
            Bulk import
          </button>
        </header>
        <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
          <input type="hidden" value={selectedPin?.id} {...register('id')} />
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-1 text-sm">
              <span className="text-xs uppercase tracking-wide text-slate-400">Name</span>
              <input
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
                defaultValue={selectedPin?.name}
                {...register('name')}
              />
            </label>
            <label className="space-y-1 text-sm">
              <span className="text-xs uppercase tracking-wide text-slate-400">Region</span>
              <input
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
                defaultValue={selectedPin?.region}
                {...register('region')}
              />
            </label>
            <label className="space-y-1 text-sm">
              <span className="text-xs uppercase tracking-wide text-slate-400">Latitude</span>
              <input
                type="number"
                step="0.0001"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
                defaultValue={selectedPin?.lat}
                {...register('lat', { valueAsNumber: true })}
              />
            </label>
            <label className="space-y-1 text-sm">
              <span className="text-xs uppercase tracking-wide text-slate-400">Longitude</span>
              <input
                type="number"
                step="0.0001"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
                defaultValue={selectedPin?.lng}
                {...register('lng', { valueAsNumber: true })}
              />
            </label>
          </div>
          <label className="space-y-1 text-sm">
            <span className="text-xs uppercase tracking-wide text-slate-400">Description</span>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
              defaultValue={selectedPin?.description}
              {...register('description')}
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-xs uppercase tracking-wide text-slate-400">Hero image URL</span>
            <input
              className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
              defaultValue={selectedPin?.heroImage}
              {...register('heroImage')}
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-xs uppercase tracking-wide text-slate-400">Tags (comma separated)</span>
            <input
              className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
              defaultValue={selectedPin?.tags.join(', ')}
              {...register('tags', {
                setValueAs: (value) => value.split(',').map((tag: string) => tag.trim()).filter(Boolean)
              })}
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-xs uppercase tracking-wide text-slate-400">Reel URLs (newline separated)</span>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
              defaultValue={selectedPin?.reelUrls.join('\n')}
              {...register('reelUrls', {
                setValueAs: (value) => value.split('\n').map((item: string) => item.trim()).filter(Boolean)
              })}
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-xs uppercase tracking-wide text-slate-400">Associated lodges (IDs)</span>
            <input
              className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
              defaultValue={selectedPin?.associatedLodgeIds.join(', ')}
              {...register('associatedLodgeIds', {
                setValueAs: (value) => value.split(',').map((item: string) => item.trim()).filter(Boolean)
              })}
            />
          </label>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-primary/80"
            >
              Save changes
            </button>
            <button type="button" className="text-xs text-slate-400">
              Delete pin
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
