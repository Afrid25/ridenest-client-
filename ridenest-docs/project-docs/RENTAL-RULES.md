# Rental Rules and Business Logic

## Vehicle and rental-mode rules
| Vehicle type | Allowed rental mode |
|---|---|
| Car | Self-drive or with-driver |
| Motorcycle | Self-ride (self-drive equivalent) only |

The API must reject an invalid combination even if a client sends it manually.

## Pricing rules
- Each listing has one pricing unit: `hourly` or `daily`.
- Booking duration must use the listing's pricing unit in the first release. Mixed-unit pricing for a single listing is out of scope.
- `startAt` and `endAt` are ISO timestamps; `endAt` must be later than `startAt`.
- Hourly duration must be a whole number of hours for the first release.
- Daily duration must be a whole number of 24-hour periods for the first release. The UI should clearly explain this rule.
- Backend computes `durationUnits * vehicle.pricePerUnit`; client-submitted totals are ignored.
- Store currency explicitly (initial demo currency: USD for Stripe test checkout). Do not assume a live Bangladesh payment account is available.

## Availability / double-booking rule
A requested interval overlaps an existing blocking booking when:
`requestedStart < existingEnd && requestedEnd > existingStart`.

Bookings in `pending_payment`, `paid_pending_owner`, or `approved` block availability only while their reservation/hold is valid. Expired unpaid holds and cancelled/rejected/completed bookings do not block new bookings. The implementation must define a short payment hold expiry and enforce it server-side.

## Suggested status model
- Booking: `pending_payment`, `paid_pending_owner`, `approved`, `rejected`, `cancelled`, `completed`, `payment_failed`.
- Payment: `initiated`, `pending`, `paid`, `failed`, `refunded`.

Only verified server-side payment events may change payment to `paid`. Owner approval is a separate action after payment. Admin may inspect records; ordinary admins should not silently rewrite payment-provider facts.

## Authorization
- Customers read only their own booking records.
- Owners read/manage bookings only for vehicles they own.
- Owners may approve/reject only eligible paid requests for their vehicles.
- Admin can view all records and manage users/roles/block status.
- Every ownership check is performed by the backend using authenticated identity.
