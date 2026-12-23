# Technology Stack

## Client
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query for server state where useful
- React Hook Form + Zod for form handling and client validation

## Server
- Node.js
- Express.js
- JavaScript (ES modules)
- Mongoose
- Zod for request validation
- bcrypt for password hashing
- jsonwebtoken for signed JWTs
- Google Identity Services credential verification
- Stripe Node SDK

## Database and external services
- MongoDB Atlas
- Stripe test mode and signed webhooks

## Deployment (planned)
- Client: Vercel
- Server: Render or Railway
- Database: MongoDB Atlas

## Authentication design
The Express server issues the application's JWT after successful email/password or Google credential verification. The JWT is delivered in an HttpOnly, Secure-in-production, SameSite cookie. The browser does not read the token through JavaScript. The client sends requests with credentials enabled; CORS is restricted to the deployed client origin. CSRF protections and cookie settings must be reviewed against the final deployment topology.

## Repository strategy
Two separate public repositories:
- `ridenest-client`
- `ridenest-server`

The project documentation will be versioned in the server repository under `docs/project/` as well as maintained in the local project workspace during development.
