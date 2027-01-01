# SHAD (স্বাদ) — Bangladesh Food Price Comparison Engine

SHAD is a full-stack food delivery price comparison platform for Bangladesh. It helps users compare menu item prices, location-based delivery fees, estimated delivery times, and active promo codes side-by-side across **Pathao Food**, **foodpanda**, and **Foodi**.

## Key Features

- **Multi-Platform Price Comparison:** Compare dish prices, delivery charges, and total checkout costs across Pathao Food, foodpanda, and Foodi in one view.
- **Dhaka Location-Aware Delivery Estimates:** Select from Dhaka locations to calculate distance-aware delivery fees and ETAs.
- **Coupon & Discount Breakdown:** View active platform vouchers and calculate net savings per order.
- **User & Admin Authentication:** JWT-based signup/login (`bcryptjs` password hashing) with role-based access for regular users and admins.
- **Favorites & Menu Exploration:** Save favorite dishes, browse restaurant menus, and inspect detailed price breakdowns.
- **Admin Control Center:** Manage restaurants, food items, platform pricing, coupons, and live sync operations.
- **Resilient Data Layer:** Uses PostgreSQL (`pg`) with a full SQL schema (`backend/src/db/schema.sql`) and automatically falls back to a local JSON store (`backend/data/db_store.json`) when PostgreSQL is unavailable.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React
- **Backend:** Node.js, Express 5, TypeScript (`tsx`), JWT (`jsonwebtoken`), `bcryptjs`, `cors`
- **Database:** PostgreSQL 16 (Docker Compose ready) + JSON persistence fallback
- **Testing & Formatting:** `tsx --test`, `oxfmt`

## Project Structure

```text
├── backend/
│   ├── data/               # Fallback persistent JSON store
│   └── src/
│       ├── config/         # Environment configuration
│       ├── controllers/    # Route handlers (auth, foods, restaurants, coupons, etc.)
│       ├── db/             # PostgreSQL schema, init, and health check
│       ├── middleware/     # Auth & error handling middleware
│       ├── routes/         # Express API routes (/api/*)
│       └── server.ts       # Express server entrypoint
├── src/
│   ├── components/         # UI modals, restaurant cards, and AdminPortal
│   ├── data/               # Fallback frontend data
│   ├── api.ts              # API client
│   ├── dhakaLocations.ts   # Dhaka area coordinates
│   └── App.tsx             # Main React application
├── tests/                  # API, auth, coupon, and price comparison tests
├── docker-compose.yml      # PostgreSQL 16 container setup
└── package.json            # Scripts and dependencies
```

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and update `DATABASE_URL`, `JWT_SECRET`, and admin credentials as needed.

3. **(Optional) Start PostgreSQL via Docker:**
   ```bash
   docker-compose up -d
   ```

4. **Run the full-stack app (Backend + Frontend):**
   ```bash
   pnpm run run_fullstack
   ```

5. **Run tests & build:**
   ```bash
   pnpm test
   pnpm run build
   ```
