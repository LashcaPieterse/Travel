# TravelNamibia

TravelNamibia is a Next.js web application that lets travellers explore Namibia in 3D, discover Instagram reels, compare lodges, and complete bookings powered by the Gondwana/Knightsbridge API suite. Admins manage map pins, reels, and lodge data from an operational dashboard.

## Features

- 🌍 **Explore map** – 3D Mapbox view of Namibia with interactive pins, reel carousel, and lodge panel.
- 🏨 **Lodge discovery** – Filtered lodges per destination with amenity chips, pricing, and availability calendar.
- 🧾 **Checkout flow** – Booking form with provisional hold integration (API stubbed for now).
- 🛠️ **Admin workspace** – CRUD-ready tools for map pins, bookings, and availability diagnostics.
- ⚙️ **Integration ready** – Structured lib layer for Knightsbridge availability, bookings, and confirmation flows.

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm / npm / yarn
- Mapbox account for 3D map access
- Gondwana/Knightsbridge API credentials

### Installation

```bash
pnpm install
pnpm dev
```

Visit `http://localhost:3000` to launch the explore experience.

### Environment variables

Copy `.env.example` to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

Key variables:

- `NEXT_PUBLIC_MAPBOX_TOKEN` – Mapbox GL JS access token.
- `KNIGHTSBRIDGE_API` – Base URL for Knightsbridge API.
- `KNIGHTSBRIDGE_KEY` / `KNIGHTSBRIDGE_SECRET` – API authentication secrets.
- `PAYMENT_PROVIDER_KEY` – Stripe/DPO publishable key (optional at this stage).

### Knightsbridge integration overview

1. Frontend calls `GET /api/availability?lodgeId=…` → server requests Knightsbridge availability.
2. Availability is cached (future work: PostgreSQL/Firebase `AvailabilityCache`).
3. On checkout submit → `POST /api/book` triggers provisional hold and returns `holdRef`.
4. Payment provider confirms → webhook triggers confirm endpoint and updates Booking record.
5. Cron job releases unpaid holds after 24 hours.

### Project structure

```
app/               # Next.js App Router pages and API routes
components/        # UI components for map, reels, lodges, checkout, admin
lib/               # Domain logic, stores, Knightsbridge client
data/              # Seed content for pins and lodges
public/            # Static assets (images, icons)
```

## Roadmap

- [ ] Connect to PostgreSQL or Firebase for persistent storage
- [ ] Implement NextAuth for user/admin roles (email + OAuth)
- [ ] Replace stubbed fetch calls with Knightsbridge SDK integration & caching layer
- [ ] Add payments (Stripe/DPO) and webhook handling
- [ ] Build itinerary day planner with drag-and-drop timeline
- [ ] Internationalisation (EN/DE/FR)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## License

Proprietary – contact TravelNamibie for usage terms.
