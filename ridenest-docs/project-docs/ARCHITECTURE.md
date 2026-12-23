# System Architecture

## High-level architecture

```text
Browser
  |
  v
Next.js Client (Vercel)
  | HTTPS requests + HttpOnly cookie
  v
Express REST API (Render/Railway)
  |-- Authentication and role middleware
  |-- Request validation
  |-- Controllers and services
  |-- Stripe Checkout + webhook handling
  v
MongoDB Atlas
```

## Server request flow
1. Request reaches an Express route.
2. Authentication middleware verifies the JWT cookie for private routes.
3. Role middleware checks the required role where applicable.
4. Validation middleware parses and validates request data.
5. Controller coordinates the use case; service contains business rules.
6. Mongoose reads/writes MongoDB.
7. A consistent JSON response is returned.

## Suggested server modules
- `auth`: registration, login, Google login, logout, current user.
- `users`: profile and admin user management.
- `vehicles`: public listing queries and owner CRUD.
- `bookings`: booking creation, availability, owner decisions, cancellation, completion.
- `payments`: Stripe Checkout Session creation, webhook processing, payment history.
- `dashboard`: role-scoped statistics.

## Booking concurrency note
A simple check-then-insert can allow two simultaneous requests to pass the availability check. The final implementation must use a concurrency-safe reservation strategy (for example, a MongoDB transaction with reservation/slot records or another atomic locking design) and must test concurrent attempts. Do not claim double-booking prevention based only on a frontend check.
