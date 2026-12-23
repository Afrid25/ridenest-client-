# Database Design (Initial)

## Collections

### users
- `_id`
- `name`
- `email` (unique, normalized)
- `passwordHash` (absent for Google-only accounts until a password is set)
- `googleId` (optional, unique where present)
- `role`: `customer | owner | admin`
- `status`: `active | blocked`
- `avatarUrl` (optional)
- timestamps

### vehicles
- `_id`
- `ownerId` → users
- `category`: `car | motorcycle`
- `title`, `description`, `make`, `model`, `year`
- `images[]`
- `location` (structured city/area fields)
- `pricePerDay` (integer minor units)
- `currency`
- `attributes` (validated category-specific fields)
- `status`: `draft | published | unavailable | archived`
- timestamps

### bookings
- `_id`
- `vehicleId` → vehicles
- `ownerId` → users
- `customerId` → users
- `startDate`, `endDate` (documented inclusive/exclusive rule to be finalized)
- `rentalDays`
- `subtotal`, `fees`, `total`, `currency`
- `status` (see PROJECT-OVERVIEW)
- `paymentId` (optional reference)
- timestamps

### payments
- `_id`
- `bookingId` → bookings
- `customerId` → users
- `stripeCheckoutSessionId` (unique)
- `stripePaymentIntentId` (optional, unique where present)
- `amount`, `currency`
- `status`: `pending | paid | failed | refunded`
- `verifiedAt` (optional)
- timestamps

## Indexes to plan
- `users.email` unique.
- `vehicles.ownerId`, `vehicles.category`, `vehicles.status`, and listing/search fields as appropriate.
- `bookings.vehicleId + startDate + endDate + status` for availability queries.
- `bookings.customerId + createdAt` and `bookings.ownerId + createdAt` for history/dashboard queries.
- Stripe session/payment identifiers unique where present.

## Important
References and indexes are not a substitute for authorization or concurrency control. All ownership and booking rules are enforced in server-side services.
