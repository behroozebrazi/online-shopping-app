# Online Shopping App

A full-stack e-commerce application built with **Next.js 16**, **React 19**, **TypeScript**, and **Prisma 7**. It covers the shopping journey from product discovery to checkout, plus an admin dashboard for managing the store.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Screenshots

| Home                                    | Product                                       |
| --------------------------------------- | --------------------------------------------- |
| ![Home page](docs/screenshots/home.png) | ![Product page](docs/screenshots/product.png) |

| Cart                                        | Admin dashboard                                |
| ------------------------------------------- | ---------------------------------------------- |
| ![Shopping cart](docs/screenshots/cart.png) | ![Admin dashboard](docs/screenshots/admin.png) |

| Search                                    | Shipping                                       |
| ----------------------------------------- | ---------------------------------------------- |
| ![Home page](docs/screenshots/search.png) | ![Product page](docs/screenshots/shipping.png) |

| Product management                                        | Order review                                          |
| --------------------------------------------------------- | ----------------------------------------------------- |
| ![Shopping cart](docs/screenshots/product_management.png) | ![Admin dashboard](docs/screenshots/order_review.png) |

## Features

**Shopping**

- Product catalog with search, category and price filters, price sorting, and pagination
- Persistent cart for guests, tracked with an HTTP-only cookie
- Multi-step checkout: shipping, payment method, order review
- Online payment through the Zarinpal gateway (sandbox), and Cash on Delivery
- Order history and profile management
- Product reviews with AI-generated summaries of pros and cons (OpenAI via the Vercel AI SDK)

**Administration**

- Dashboard with order, product, user, and sales metrics, including a monthly sales chart
- Product, order, and user management, with product image upload

**Platform**

- Authentication with Auth.js: email and password (bcrypt hashing), plus a prototype mobile one-time-code flow
- Schema validation with Zod and forms with React Hook Form
- Light, dark, and system themes

## Tech Stack

| Layer          | Technology                                                 |
| -------------- | ---------------------------------------------------------- |
| Framework      | Next.js 16 (App Router, Server Components, Server Actions) |
| Language       | TypeScript                                                 |
| UI             | React 19, Tailwind CSS 4, shadcn/ui, Lucide, Recharts      |
| Database       | SQLite with Prisma 7 (`better-sqlite3` adapter)            |
| Authentication | Auth.js (NextAuth v5 beta), JWT sessions                   |
| Payments       | Zarinpal                                                   |
| AI             | Vercel AI SDK, OpenAI                                      |

## Architecture

```text
app/            Routes: storefront, auth, user, admin, and API handlers
components/     Shared, admin, and UI components
lib/actions/    Server Actions (products, cart, orders, users, reviews, payments)
lib/            Validators, constants, utilities, Prisma client
prisma/         Database schema and migrations
data/           Seed data
```

Pages read data through Server Components, and changes go through Server Actions. API route handlers are used for authentication, image upload, and payment verification.

The data model includes users, products, carts, orders, order items, and reviews.

## Getting Started

### Prerequisites

- Node.js 20.19 or later
- npm

### Installation

```bash
git clone https://github.com/behroozebrazi/online-shopping-app.git
cd online-shopping-app
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="<generate with: openssl rand -base64 32>"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"

# Optional
ZARINPAL_MERCHANT_ID="<your merchant id>"
OPENAI_API_KEY="<your api key>"
PAGE_SIZE=8
```

### Database Setup

```bash
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
npx tsx --env-file=.env data/seed.ts
```

> The seed script replaces existing products and users with demo data. Use it only for local development.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Demo account credentials are defined in `data/users.ts`.

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm start`     | Run the production build     |
| `npm run lint`  | Run ESLint                   |

## Roadmap

- Server-side one-time-code delivery and verification through an SMS provider
- Stronger authorization checks on Server Actions and API routes
- Automated tests and a CI pipeline
- PostgreSQL and cloud image storage for production deployment

## Author

**Behrooz Ebrazi**<br>
B.S. Electrical Engineering & Computer Science, UC Berkeley
