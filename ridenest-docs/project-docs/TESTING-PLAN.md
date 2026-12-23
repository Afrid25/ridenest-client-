# Testing Plan

## Authentication and authorization
- Invalid credentials are rejected.
- Passwords are never stored in plaintext.
- Missing, invalid, and expired JWTs are rejected on private APIs.
- Customer cannot call owner/admin APIs; owner cannot call admin APIs.
- Blocked accounts cannot perform protected actions.
- A user cannot access or mutate another user's private resources.

## Vehicle CRUD and listing
- Only cars and motorcycles are accepted.
- Owner can create/update/delete only their own vehicles.
- Invalid category-specific fields are rejected.
- Search/filter/sort/pagination run on the server and reject unsupported sort fields or unreasonable limits.

## Booking and payment
- Invalid or past date ranges are rejected according to the chosen policy.
- Overlapping active bookings for one vehicle cannot both be confirmed.
- Customer cannot book an unpublished or unavailable vehicle.
- Client redirect alone cannot mark a payment as paid.
- Invalid Stripe webhook signatures are rejected.
- Duplicate webhook delivery is idempotent and does not duplicate payment effects.
- Owner can decide only on bookings for their own vehicles.
- Decline/cancellation follows the documented refund policy.

## UI and deployment
- Test mobile, tablet, and desktop layouts.
- Verify loading, empty, and error states.
- Reload deployed private routes directly.
- Verify CORS and cookie behavior on deployed domains.
