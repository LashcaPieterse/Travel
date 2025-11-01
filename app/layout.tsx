import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'TravelNamibia | Explore, Stay & Book',
  description:
    'Discover Namibia with immersive maps, reels, and lodges. Plan itineraries and confirm bookings powered by Gondwana and Knightsbridge.'
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
