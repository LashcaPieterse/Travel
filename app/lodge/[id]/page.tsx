import lodges from '@/data/lodges';
import { listPins } from '@/lib/pins';
import { notFound } from 'next/navigation';
import Image from 'next/image';

interface LodgePageProps {
  params: { id: string };
}

export default async function LodgePage({ params }: LodgePageProps) {
  const lodge = lodges.find((item) => item.id === params.id);

  if (!lodge) {
    notFound();
  }

  const pins = await listPins();
  const pin = pins.find((item) => item.associatedLodgeIds.includes(lodge.id));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <nav className="text-sm text-slate-400">
        <a href="/" className="text-primary hover:underline">
          ← Back to Explore
        </a>
      </nav>
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">{pin?.region ?? 'Namibia'}</p>
        <h1 className="text-3xl font-semibold text-white">{lodge.name}</h1>
        <p className="text-sm text-slate-300">{lodge.description}</p>
      </header>
      <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <div className="grid gap-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-slate-900">
            <Image src={lodge.images[0]} alt={lodge.name} fill className="object-cover" />
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Why we love it</h2>
            <ul className="mt-4 grid gap-2 text-sm text-slate-300">
              {lodge.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {amenity}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <aside className="space-y-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Book your stay</h2>
            <p className="mt-2 text-sm text-slate-300">
              From <span className="font-semibold text-white">N$ {lodge.minPrice.toLocaleString('en-US')}</span> per night.
            </p>
            <p className="mt-4 text-xs text-slate-400">Partner: {lodge.partner}</p>
            <a
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-primary/80"
              href={`/checkout?lodgeId=${lodge.id}`}
            >
              Check dates & book
            </a>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-300">
            <h3 className="text-sm font-semibold text-white">Location</h3>
            <p>{lodge.address}</p>
            {pin && (
              <p className="mt-2 text-xs text-slate-400">Linked pin: {pin.name}</p>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}
