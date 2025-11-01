export default function AdminBookingsPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Admin · Bookings</p>
        <h1 className="text-3xl font-semibold text-white">Booking pipeline</h1>
        <p className="text-sm text-slate-300">
          Monitor provisional holds, completed payments, and cancellations. Integrate webhook events to keep the feed live.
        </p>
      </header>
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 text-sm text-slate-300">
        <p>
          TODO: connect to database records. Display filters by status, resend payment links, and export itineraries.
        </p>
      </section>
    </main>
  );
}
