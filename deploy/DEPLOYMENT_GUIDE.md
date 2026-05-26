# Deployment Guide — Juniors4Pat

## Recommended deploy: Vercel

### Step 1 — Create GitHub repo

Create a new repository named:

```text
juniors4pat-website
```

Upload all files from this folder.

### Step 2 — Deploy with Vercel

1. Open Vercel.
2. Click **Add New Project**.
3. Import `juniors4pat-website`.
4. Framework should auto-detect: **Next.js**.
5. Click **Deploy**.

Vercel will give a temporary link like:

```text
https://juniors4pat-website.vercel.app
```

Use that link immediately while the domain is not connected.

### Step 3 — Connect domain

In Vercel:

```text
Project → Settings → Domains → Add juniors4pat.com
```

Then follow DNS instructions from Vercel.

Usually you update DNS records at the registrar where the domain was purchased.

### Step 4 — Replace old site later

If another platform builds a better version later:

1. Keep the domain `juniors4pat.com`.
2. Deploy the new site elsewhere.
3. Change DNS records to point to the new host.
4. Keep this folder as the backup/source reference.

The domain is separate from the site. You can replace the site without losing the domain.

## Static fallback deployment

If Next.js is too much, use the static folder:

```text
/static/index.html
/static/juniors4pat-hero-workshop.png
```

Upload both files to any simple hosting provider.

## What needs account connection

Only these need login/account access:

- Vercel or Cloudflare Pages for deployment
- Domain registrar DNS panel
- Stripe if you want to change checkout links
- Supabase later if you add accounts/order tracking
- Resend later if you add automated email forms

Current version already works as a public website with Stripe links.
