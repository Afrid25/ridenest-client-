# RideNest Requirements

## Functional requirements
### Public
- Responsive home page with car and motorcycle discovery.
- Vehicle listing with server-side search, category/type filters, price sorting, and pagination.
- Vehicle details page showing photos, description, location, pricing unit, availability, and eligible rental mode.

### Customer
- Register/login with email and password; Google sign-in.
- Browse and book cars or motorcycles.
- Cars may be self-drive or with-driver; motorcycles are self-ride only.
- Select an hourly or daily rental period supported by the listing.
- View own bookings and payment status; cancel only when the booking policy allows it.

### Owner
- Create, read, update, and delete own vehicle listings.
- Choose Car or Motorcycle, supported rental mode, and hourly or daily pricing.
- View booking requests for owned vehicles; approve/reject eligible requests.
- Cannot modify another owner's listing or booking.

### Admin
- View users, vehicles, bookings, and payments.
- Change user role and block/unblock users.
- View database-backed dashboard statistics.

## Authentication and authorization
- Express server issues signed JWTs after successful login.
- Private API middleware verifies JWT on every protected request.
- Role middleware enforces Customer/Owner/Admin permissions on the server.
- Frontend protects private pages and returns users to the intended page after login.
- Prefer HttpOnly, Secure (production), SameSite cookies; keep secrets in environment variables.
- Passwords are hashed with bcrypt. Never store plain-text passwords.

## Data and CRUD
- Full CRUD on Vehicle and Booking resources, subject to role and ownership rules.
- User profile and admin user-management operations are permission controlled.
- Main vehicle listing supports server-side search, filtering, sorting, and pagination.
- Validate input on both client and server.

## Booking and payment
- Booking supports hourly and daily duration units.
- Backend calculates price from trusted vehicle pricing data and validated duration.
- Prevent overlapping confirmed/active bookings for the same vehicle. Use a database-safe strategy (transaction/atomic reservation or equivalent) to avoid race conditions.
- Stripe Checkout is used in test mode only if a valid Stripe account/dashboard is available. Backend creates the checkout session and verifies webhook events/signatures before marking payment paid. Never trust a client success redirect alone.
- Booking and payment status transitions are enforced by backend business rules.

## Quality and delivery
- Mobile/tablet/desktop responsive UI; loading, empty, and error states.
- Client and server deployed separately; direct reload of private frontend routes works.
- Separate public GitHub repositories with meaningful commits.
- README includes problem, roles, features, stack, live links, demo credentials, setup, and a design decision.

## Non-goals
- No accessories, electronics, tools, or unrelated products.
- No real payments, real vehicle fulfilment, identity verification, or licence collection.
