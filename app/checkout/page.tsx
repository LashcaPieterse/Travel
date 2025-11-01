import lodges from '@/data/lodges';
import { BookingForm } from '@/components/checkout/BookingForm';

interface CheckoutPageProps {
  searchParams: Record<string, string | string[] | undefined>;
}

export default function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const lodgeId = typeof searchParams.lodgeId === 'string' ? searchParams.lodgeId : undefined;
  const lodge = lodges.find((item) => item.id === lodgeId);

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Checkout</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Secure your stay</h1>
        <p className="mt-2 text-sm text-slate-300">
          {lodge
            ? `Complete your reservation at ${lodge.name}.`
            : 'Review your details and confirm your booking.'}
        </p>
      </header>
      <BookingForm lodge={lodge} />
    </main>
  );
}
