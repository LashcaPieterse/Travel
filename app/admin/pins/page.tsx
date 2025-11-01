import { listPins } from '@/lib/pins';
import { AdminPinsTable } from '@/components/admin/AdminPinsTable';

export const revalidate = 0;

export default async function AdminPinsPage() {
  const pins = await listPins();

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Admin · Pins</p>
        <h1 className="text-3xl font-semibold text-white">Manage map locations</h1>
        <p className="text-sm text-slate-300">
          Create and update interactive pins, reels, and lodge associations. Changes sync instantly to the explore page.
        </p>
      </header>
      <AdminPinsTable pins={pins} />
    </main>
  );
}
