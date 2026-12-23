# Development Roadmap

## Phase 0 — Product decisions and documentation
- [x] Confirm cars and motorcycles only.
- [x] Confirm both rental modes where applicable.
- [x] Confirm hourly and daily pricing.
- [x] Confirm MongoDB, custom JWT, separate repositories, English documentation.
- [ ] Confirm legitimate Stripe test dashboard access.

## Phase 1 — Frontend foundation
- [ ] Create Next.js App Router + TypeScript app.
- [ ] Add Tailwind CSS and shadcn/ui.
- [ ] Define theme, typography, spacing, and reusable components.
- [ ] Build responsive navbar/footer and public page shell.
- [ ] Build home page, vehicle listing, and vehicle details UI with mock data.
- [ ] Build sign-in/sign-up pages and dashboard shells.

## Phase 2 — Backend foundation
- [ ] Create Express server and health endpoint.
- [ ] Configure environment validation, CORS, cookie parser, and centralized errors.
- [ ] Connect MongoDB with Mongoose.
- [ ] Add User and Vehicle models with indexes and validation.

## Phase 3 — Authentication
- [ ] Register/login/logout/current-user APIs.
- [ ] bcrypt password hashing and JWT cookie handling.
- [ ] Authentication and role middleware.
- [ ] Google OAuth token verification and account linking.
- [ ] Frontend auth state and protected route redirects.

## Phase 4 — Vehicle management
- [ ] Vehicle CRUD with ownership enforcement.
- [ ] Server-side search/filter/sort/pagination.
- [ ] Image handling using safe demo assets or a suitable image service.

## Phase 5 — Booking and payment
- [ ] Booking validation and server-side price calculation.
- [ ] Availability conflict protection and hold expiry.
- [ ] Stripe Checkout test integration and signed webhook verification, if account access is confirmed.
- [ ] Owner approval/rejection and customer booking history.

## Phase 6 — Dashboards, testing, deployment
- [ ] Customer, Owner, and Admin dashboards with database-backed stats.
- [ ] Admin user/role/block management and all-payment view.
- [ ] API and permission tests, responsive checks, and error states.
- [ ] Deploy client/server and configure production environment variables.
- [ ] Complete README, demo credentials, and teaching videos.

## Working rule
Complete one small feature at a time: understand → document → implement → test → explain → commit. Do not move on while the feature's request/response, data flow, and permission rules are unclear.
