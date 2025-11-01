export default function AdminInventoryPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Admin · Inventory</p>
        <h1 className="text-3xl font-semibold text-white">Availability diagnostics</h1>
        <p className="text-sm text-slate-300">
          Visualise recent API pulls, manually refresh rates, and identify degraded service from Knightsbridge or Gondwana.
        </p>
      </header>
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 text-sm text-slate-300">
        <ul className="space-y-2">
          <li>• Capture cron job results with timestamps and TTL coverage.</li>
          <li>• Show error console with masked payloads for debugging.</li>
          <li>• Provide manual refresh with rate limiting and audit logging.</li>
        </ul>
      </section>
    </main>
  );
}
