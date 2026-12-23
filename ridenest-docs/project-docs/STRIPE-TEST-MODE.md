# Stripe Test Mode Plan

## Scope
Stripe integration is for test-mode demonstration only. No real charges are allowed.

## Flow
1. Authenticated customer requests checkout for an eligible booking.
2. Express loads the vehicle and booking from MongoDB and recalculates the amount.
3. Express creates a Stripe Checkout Session using secret credentials stored only on the server.
4. Customer completes the Stripe-hosted test checkout.
5. Stripe sends a signed webhook event to the backend.
6. Backend verifies the webhook signature using the raw request body and webhook signing secret.
7. Backend checks session/payment identifiers and idempotently updates payment and booking records.
8. Frontend success/cancel pages display the server's current status; the success URL itself never marks payment as paid.

## Environment variables
- `STRIPE_SECRET_KEY` — server only, test key.
- `STRIPE_WEBHOOK_SECRET` — server only.
- `STRIPE_PUBLISHABLE_KEY` — may be exposed to the client if the chosen Stripe flow requires it.
- `CLIENT_URL` — allowed frontend origin.

Never commit real keys. Use `.env.example` with placeholders.

## Availability caveat
Stripe account availability and onboarding eligibility depend on the business country and Stripe's current supported-country rules. Before implementation, confirm that the developer can access a legitimate Stripe Dashboard and test keys. Do not misrepresent country, identity, or business details. If a legitimate test account cannot be accessed, document the blocker and use the assessment-approved alternative (such as SSLCommerz Sandbox) or a clearly labelled mock gateway after confirming with the assessor.
