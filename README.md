# Juniors4Pat Complete Website Delivery

This folder contains everything needed to launch or hand off the Juniors4Pat website.

## What is inside

- `app/` — Next.js App Router pages
- `components/` — website UI component
- `lib/services.ts` — editable service catalogue with prices, delivery times and Stripe links
- `public/images/juniors4pat-hero-workshop.png` — final hero image already integrated
- `static/index.html` — simple fallback single-file static site for any platform
- `deploy/` — deployment and handoff instructions
- `content/` — brand copy, social links and AI handoff notes

## Fastest way to run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Fastest way to deploy

Use Vercel.

1. Create a GitHub repo.
2. Upload this full folder.
3. Go to Vercel.
4. Import the repo.
5. Deploy.
6. Add domain: `juniors4pat.com`.

## If someone wants a static version only

Use:

```text
/static/index.html
/static/juniors4pat-hero-workshop.png
```

Upload both to any basic web host.

## Main image

The homepage image is already included here:

```text
/public/images/juniors4pat-hero-workshop.png
```

To replace it later, keep the same filename and overwrite the file.

## Important edit file

Most products and Stripe links are here:

```text
/lib/services.ts
```

Edit this first when changing prices, products or links.

## Public website link to use on socials

```text
https://juniors4pat.com
```

Temporary link before domain connection will be provided by Vercel after deploy, usually like:

```text
https://juniors4pat-website.vercel.app
```
