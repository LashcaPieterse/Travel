'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BookingPayload, Lodge } from '@/lib/types';

interface BookingFormProps {
  lodge?: Lodge;
}

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
  arrivalTime?: string;
}

export function BookingForm({ lodge }: BookingFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    defaultValues: {
      guests: 2
    }
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = handleSubmit(async (values) => {
    if (!lodge) {
      setMessage('Select a lodge from the explore view to continue.');
      setStatus('error');
      return;
    }

    setStatus('loading');

    const payload: BookingPayload = {
      lodgeId: lodge.id,
      roomTypeId: 'placeholder',
      checkIn: values.checkIn,
      checkOut: values.checkOut,
      guests: values.guests,
      totalAmount: lodge.minPrice * (values.guests ?? 2),
      currency: lodge.currency,
      customer: {
        name: `${values.firstName} ${values.lastName}`.trim(),
        email: values.email,
        phone: values.phone,
        specialRequests: values.specialRequests,
        arrivalTime: values.arrivalTime
      }
    };

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Booking request failed');
      }

      const data = await response.json();
      setStatus('success');
      setMessage(`Booking hold created. Reference: ${data.holdRef ?? 'TBC'}. A payment link has been emailed.`);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('We could not complete your request. Please try again or contact support.');
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 text-sm text-slate-100"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">First name</span>
          <input
            type="text"
            {...register('firstName', { required: true })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
          {errors.firstName && <span className="text-xs text-red-400">Required</span>}
        </label>
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">Last name</span>
          <input
            type="text"
            {...register('lastName', { required: true })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
          {errors.lastName && <span className="text-xs text-red-400">Required</span>}
        </label>
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">Email</span>
          <input
            type="email"
            {...register('email', { required: true })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
          {errors.email && <span className="text-xs text-red-400">Required</span>}
        </label>
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">Phone</span>
          <input
            type="tel"
            {...register('phone', { required: true })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
          {errors.phone && <span className="text-xs text-red-400">Required</span>}
        </label>
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">Check-in</span>
          <input
            type="date"
            {...register('checkIn', { required: true })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
          {errors.checkIn && <span className="text-xs text-red-400">Required</span>}
        </label>
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">Check-out</span>
          <input
            type="date"
            {...register('checkOut', { required: true })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
          {errors.checkOut && <span className="text-xs text-red-400">Required</span>}
        </label>
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">Guests</span>
          <input
            type="number"
            min={1}
            max={8}
            {...register('guests', { required: true, min: 1 })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
          {errors.guests && <span className="text-xs text-red-400">Enter at least 1 guest</span>}
        </label>
        <label className="space-y-1 md:col-span-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">Special requests</span>
          <textarea
            rows={3}
            {...register('specialRequests')}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
        </label>
        <label className="space-y-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">Arrival time</span>
          <input
            type="text"
            placeholder="e.g. 15:00"
            {...register('arrivalTime')}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-white focus:border-primary focus:outline-none"
          />
        </label>
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2 text-sm font-semibold text-slate-900 transition hover:bg-primary/80 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Processing…' : 'Place booking hold'}
      </button>
      {message && (
        <p className={`text-sm ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>{message}</p>
      )}
      <p className="text-xs text-slate-400">
        By continuing you accept the Gondwana Collection terms & cancellation policy. Payment is processed securely by our
        provider; we never store your card details.
      </p>
    </form>
  );
}
