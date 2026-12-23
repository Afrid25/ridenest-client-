# Phase 1 — Frontend Setup

## Prerequisites
- Node.js 20 LTS or a compatible supported LTS version.
- npm.
- Git.

## Create the Next.js application
Run from the `ridenest/client` directory's parent:

```bash
cd client
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

If the folder is not empty and the command refuses to continue, create the app in a temporary folder and move its generated contents into `client`; do not delete the project documentation.

## Start development server
```bash
npm run dev
```
Open `http://localhost:3000`.

## Add shadcn/ui
```bash
npx shadcn@latest init
```
Choose the defaults that match the existing Tailwind setup. Add only components when needed, for example:

```bash
npx shadcn@latest add button card input dropdown-menu sheet navigation-menu
```

## Initial page structure
```text
client/src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── vehicles/page.tsx
│   │   └── vehicles/[id]/page.tsx
│   ├── (auth)/
│   │   ├── sign-in/page.tsx
│   │   └── sign-up/page.tsx
│   ├── (dashboard)/
│   │   └── dashboard/page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── layout/
│   ├── vehicles/
│   └── ui/
├── features/
├── lib/
└── types/
```

## First UI milestone
Build only the responsive navbar, footer, home page hero, vehicle category switch (Cars / Motorcycles), and featured vehicle cards. Use clearly labelled mock data until the API is ready. Do not pretend mock data is database data.

## Definition of done
- `npm run dev` starts without errors.
- Home page renders.
- Navbar works on desktop and mobile.
- Links navigate to placeholder pages.
- No horizontal overflow at mobile width.
- Loading/empty/error states are planned for API-backed screens.
