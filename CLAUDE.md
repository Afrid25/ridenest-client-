@AGENTS.md

# RideNest client

Car and bike rental marketplace ("Your Journey, Your Ride"). Roles: customer, owner, admin. Next.js 16 frontend. The Express server is a separate repo: `../ridenest-server`. Its docs in `../ridenest-server/docs` are the source of truth (start with `README.md`). Do not touch the server repo.

`ridenest-docs/` in this repo is an OLD plan (Stripe, TypeScript, hourly). Ignore it: do not read, edit, delete or commit it.

The user is a learner who must explain every file in an interview. Simple, readable code beats clever code.

## Decisions (do not reopen)

- JavaScript only: `.js` for logic and routes, `.jsx` for components. No TypeScript.
- Rental per day only. Payment is SSLCommerz sandbox on the server. No Stripe.
- Auth is our own JWT in an HttpOnly cookie, set by Express.
- One `/vehicles` page with a category filter.
- Not building: forgot password, about, contact, dark mode toggle.
- shadcn style is `base-nova` (Base UI, not Radix). No `asChild`: style links with `buttonVariants()` on `<Link>`.
- Install a package only after telling the user why.

## Code style

- `src/app/` holds only routes. Pages are short and only compose components.
- Components live in `src/components/{navbar,footer,home,vehicles,auth,shared,ui}`. One component per file, PascalCase, default export.
- Inside a component: hooks and state, derived values, handlers, small JSX pieces, then `return`. Logic on top, design below.
- Clear names (`isMenuOpen`, `handleSearch`, `closeMenu`). No one-letter names, no nested ternaries.
- Static lists go in `src/lib/data/`.
- Server component by default. Add `"use client"` only for state, events or browser APIs.
- Split a file past about 150 lines. No hook or wrapper used only once.
- No unused files or imports, no `console.log`.
- Mock data lives in `src/lib/data/mockVehicles.js` (temporary). Only `src/lib/vehicles.js` imports it.
- Never fake a login, booking or payment. Submit buttons validate, then show "This will work when the server is connected".

## Comments

Banglish (Bangla in English letters), short, natural. Say why, not what. One above each component and important function, usually 3 to 8 per file. No emoji, no decoration lines, no "Step 1". Technical words stay English. Text shown on the website is English.

## Design

- Colors live in `globals.css` as shadcn variables. Never write hex codes in components.
- Ink (text, navbar, footer) is `--foreground`. Blue `--primary` only for the main button, active link and focus ring. White cards, light grey page, thin borders.
- One font: Manrope via `next/font/google`.
- Photo is the strongest thing on a vehicle card, then price, then location.
- Mobile first: check 360px, 768px, 1280px, no horizontal scroll.
- Real landmarks, labels on inputs, visible focus.
- Avoid gradients, glass, big animations, fake stats, fake reviews, lorem ipsum.
- Every data page has loading (skeleton), empty, error and success states.

## Workflow

Build one milestone at a time (0 foundation, 1 navbar and footer, 2 home, 3 vehicle list, 4 vehicle details, 5 auth screens). Run `npm run lint` and `npm run build` before finishing. Commit only when the user says "ok".
