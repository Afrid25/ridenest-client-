# RideNest client

RideNest is a car and bike rental marketplace. Tagline: "Your Journey, Your Ride".

This repo is the Next.js frontend. The Express API is a separate repo.

## Links

| What | Link |
|---|---|
| Live client | https://ridenest-client-omega.vercel.app |
| Live server | https://ridenest-server-omega.vercel.app |
| Client repo | https://github.com/Afrid25/ridenest-client- |
| Server repo | https://github.com/Afrid25/ridenest-server |

## Problem and roles

Many people own a car or bike that sits unused, and many people need one for a few days. RideNest connects them. Rental is per day only.

| Role | What they do |
|---|---|
| Customer | Searches vehicles, books days, pays online, cancels or edits a pending booking |
| Owner | Lists vehicles, hides or deletes them, approves or rejects paid bookings, marks a rental completed |
| Admin | Sees all users, bookings and payments, changes roles, blocks users, marks refunds as done |

Nobody can register as admin. The first admin is created by the server's seed script.

## Features

- Home page with search, categories and the latest vehicles
- Vehicle list with search, category, price filters, sorting and pages
- Vehicle details with a booking form and the already booked days
- Booking with a 30-minute hold while the customer pays (Stripe test mode)
- Customer dashboard: stats, bookings, edit dates, cancel, delete
- Owner dashboard: stats, vehicles (add, edit, hide, delete), booking requests
- Admin dashboard: stats, users (search, filter, role, block), bookings, payments
- Sign up and sign in with email and password, and Google sign-in when a client ID is set
- Loading, empty and error states on every data page, mobile first layout

## Tech stack

- Next.js 16 (App Router, `proxy.js`), React 19, JavaScript only
- Tailwind CSS 4 and shadcn/ui (`base-nova` style, built on Base UI)
- React Hook Form and Zod for forms
- Express and MongoDB on the server, Stripe (test mode) for payment

## Test logins

| Role | Email | Password |
|---|---|---|
| Admin | admin@ridenest.com | `AdminRideNest@frid00.` |
| Owner | owner@ridenest.com | `Owner12345` |
| Customer | customer@ridenest.com | TODO |

Test card for Stripe test mode: `4242 4242 4242 4242`, any future expiry date, any CVC, any postal code.

## Where the token is stored and why

The login token is a JWT. Express puts it in an **HttpOnly cookie**, not in `localStorage`.

- JavaScript on the page cannot read an HttpOnly cookie, so one XSS bug cannot steal the token.
- The browser sends the cookie by itself on every request, so the client has no token code at all.
- The cookie is `SameSite=Lax` and `Secure` in production, which limits CSRF.
- The browser calls `/api/...` on the Next.js domain and Next.js forwards it to Express (`rewrites` in `next.config.mjs`). This keeps the cookie first-party, because two different `*.vercel.app` sites would be cross-site.

The server reads the user's role and status from the database on each request, so blocking a user works immediately.

## One design decision: no double booking (D7)

Two customers can click "Book" for the same day at the same moment. A check like "is the day free?" followed by an insert can let both through.

The server stores one `bookedDays` row per vehicle and date, with a **unique index** on `vehicleId + date`. The database rejects the second insert, even at the same millisecond, and the API answers **409**. The client shows that message and reloads the booked days. The cost is one extra collection.

The client also checks the booked days before submitting, but that is only to give a fast message. The server is the real protection.

## Setup

You need Node.js 20 or newer and the server running (see the server repo).

```bash
git clone https://github.com/Afrid25/ridenest-client-.git
cd ridenest-client-
npm install
cp .env.example .env.local
# edit .env.local, then:
npm run dev
```

Open http://localhost:3000.

Other commands: `npm run lint`, `npm run build`, `npm run start`.

### Environment variables

Names only. Copy `.env.example` and fill in the values yourself.

| Name | Meaning |
|---|---|
| `API_URL` | Address of the Express server. Default for local work is `http://localhost:5000`. Set it before the build on Vercel |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client ID. It is public, not a secret. When empty, the Google button is hidden |

Anything starting with `NEXT_PUBLIC_` is visible to everyone, so never put a secret there.

## Deploy

The client and the server are two Vercel projects. Deploy the server first, then set `API_URL` to the live server on the client project and deploy. Set the server's `CLIENT_URL` to the live client URL and redeploy it, because variables apply only to new deployments.

## Known limitations

- **Refunds are manual.** If a payment is late, or a paid booking is cancelled or rejected, the payment becomes `refund_due`. An admin sends the money back outside the app and then clicks "Mark refunded".
- **Daily rental only.** There is no hourly rental.
- **Payment is Stripe test mode only.** No real money moves.
- **No webhook**, so closing the browser right after paying leaves the booking unconfirmed. The booking page calls `POST /payments/confirm` with the `session_id` from the URL, and that only happens if the customer comes back to the page.
- A copied token still works until it expires (one day), even after logout. Blocking a user works immediately.
- Not built: forgot password, about and contact pages, dark mode.
