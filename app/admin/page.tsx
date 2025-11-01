import Link from 'next/link';

const adminSections = [
  { href: '/admin/pins', title: 'Map Pins', description: 'Create, edit, and manage 3D map destinations.' },
  { href: '/admin/bookings', title: 'Bookings', description: 'Track holds, payments, and confirmations.' },
  { href: '/admin/inventory', title: 'Availability Logs', description: 'Inspect recent API pulls and refresh inventory.' }
];

export default function AdminDashboard() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 p-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Admin</p>
        <h1 className="text-3xl font-semibold text-white">Operational Control Center</h1>
        <p className="text-sm text-slate-300">
          Manage map content, monitor availability pulls, and support bookings powered by Gondwana & Knightsbridge APIs.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {adminSections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 text-left transition hover:border-primary/60"
          >
            <h2 className="text-lg font-semibold text-white">{section.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{section.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
