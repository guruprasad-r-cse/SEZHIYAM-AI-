This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Pages and navigation

The site uses the Next.js App Router. Its page routes are:

- `/` — Home
- `/government-schemes` — Government schemes
- `/healthcare` — Healthcare
- `/education-scholarships` — Education and scholarships
- `/charitable-support` — Charitable support
- `/isl-communication` — ISL communication assistant
- `/about` — About SEZHIYAM AI
- `/accessibility` — Accessibility

The shared site shell provides navigation, the English/Tamil language selector
and footer links across these routes. Service directories and AI assistance
remain prototype features; consult the relevant page for availability and
verification notes.

## Government source registry

The canonical source list is in `src/lib/government-sources.ts`. It exports the
source categories, typed source metadata, and helpers for filtering sources by
category or verification status.

Only sources with `verificationStatus: "verified"` should be treated as
authoritative evidence. A government-looking domain is not enough: verify the
page content and its responsible authority. Pending sources have no verification
date or evidence URL and must not be used as verified information.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
