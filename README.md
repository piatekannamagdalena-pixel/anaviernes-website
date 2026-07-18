# Interior Metamorphosis — Website Concept v3 Simple

A clean static website built with Next.js, React, TypeScript and Tailwind CSS. It does not use Sanity, Supabase, a database or a CMS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Add your images

Put these files in `/public`:

- `hero-interior.jpg`
- `project-living-room.jpg`
- `project-bedroom.jpg`
- `project-apartment.jpg`

The design includes neutral fallback backgrounds until you add the images.

## Change the contact email

Open:

```text
components/EnquiryForm.tsx
```

Replace:

```ts
const CONTACT_EMAIL = "anaviernesstudio@gmail.com";
```

with your real email address.

The form opens the visitor's default email application with their enquiry already filled in. This requires no backend, database or paid service.

## Edit content

- `app/page.tsx` — page sections and text
- `app/globals.css` — design and responsive layout
- `lib/content.ts` — packages, pricing and portfolio content
- `components/EnquiryForm.tsx` — enquiry form

## Deploy to Vercel

1. Push this folder to GitHub.
2. Create a Vercel account.
3. Import the GitHub repository.
4. Click Deploy.

No environment variables are required.

## Before publishing

Replace the placeholder email address, social links, prices, project descriptions and portfolio images.
