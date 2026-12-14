# Festic — Your City. Your Events. Your Festic.

A strictly frontend-only event discovery and demo ticket-booking web application built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui-style primitives, Framer Motion, Lucide React, React Router, React Hook Form, and Zod.

## Key Characteristics

- **Frontend-Only Architecture**: Powered entirely by local TypeScript mock data (`src/data/`) and `localStorage` persistence for demo sessions, bookmarked events, and demo ticket previews.
- **No Backend / No Real Payments**: Demo authentication, demo booking flows, and QR pass previews are clearly labeled as interactive frontend previews only.
- **Confirmed vs. Sample Distinction**: Confirmed showcase events (such as *The Filmy Club — New Year’s Eve 2027* in Alwar) are visually distinguished from sample demo events.

## Routes

- `/` — Homepage
- `/events` — Event discovery with search, city, category, date, and listing-type filters
- `/events/:slug` — Event details, ticket tiers, venue, and organiser tabs
- `/categories` — Event category explorer
- `/city/:slug` — City-specific events (launching with Alwar, Rajasthan)
- `/sell-tickets` — Organiser landing page & demo submission form
- `/login` & `/register` — Demo authentication forms
- `/profile` — Demo user profile
- `/booking/:eventId` — Interactive demo booking flow
- `/my-tickets` — Demo pass wallet with deterministic SVG QR previews

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
