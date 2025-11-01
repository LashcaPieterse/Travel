import { listPins } from '@/lib/pins';
import { MapPanel } from '@/components/layout/MapPanel';
import { LodgesPanel } from '@/components/layout/LodgesPanel';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const pins = await listPins();

  return (
    <main className="grid min-h-screen grid-rows-[auto_1fr] gap-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-primary">TravelNamibia</p>
          <h1 className="mt-1 text-3xl font-semibold text-white">Discover Namibia in 3D · Map → Reels → Lodges → Book</h1>
        </div>
        <a
          className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary/10"
          href="/admin"
        >
          Admin Dashboard
        </a>
      </header>
      <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <MapPanel pins={pins} />
        <LodgesPanel />
      </section>
    </main>
  );
}
