This is a Next.js LIFF starter app.

## Prerequisites

- A LIFF app created in LINE Developers Console
- Your LIFF ID

## Setup

1. Install dependencies:

	npm install

2. Create a local env file:

	cp .env.example .env.local

3. Add your LIFF ID in .env.local:

	NEXT_PUBLIC_LIFF_ID=your_liff_id_here

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open http://localhost:3000 with your browser to see the result.

When the app loads, it initializes LIFF and shows:

- Login status
- Login/Logout button
- LINE profile details after login

## Notes

- LIFF functions run in the browser, so initialization is implemented in app/page.tsx as a client component.
- The env variable must use the NEXT_PUBLIC_ prefix so it is available on the client side.
