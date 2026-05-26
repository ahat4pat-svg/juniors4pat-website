# Handoff Prompt for Claude, Cursor, Lovable, Bolt, Replit or another AI

You are working on the Juniors4Pat website.

Use this folder as the source of truth.

Main goals:

- Keep the site cinematic, premium and accessible.
- Keep the black + warm yellow/gold identity.
- Use the provided hero image at `/public/images/juniors4pat-hero-workshop.png`.
- Do not redesign the brand from scratch.
- Preserve the Juniors4Pat name with the number 4.
- Keep the floating hat / workshop universe as the visual signature.
- Keep prices and Stripe links in `/lib/services.ts` unless explicitly changed.
- Make the site easy to edit.
- Avoid generic AI agency, SaaS dashboard, cyberpunk, hacker or Matrix aesthetics.

Current stack:

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- Stripe links
- Static fallback included

Main edit files:

- `/components/Juniors4PatSite.tsx` — homepage UI
- `/lib/services.ts` — products, prices, Stripe links
- `/app/layout.tsx` — SEO metadata
- `/public/images/juniors4pat-hero-workshop.png` — main hero image

Next improvements to build:

1. Add individual pages for each service.
2. Add FR/EN toggle.
3. Add contact form.
4. Add Supabase order tracking only after the basic site is live.
5. Add Resend email notifications only after the basic site is live.
6. Add a more advanced chatbot only after product data is stable.

Do not overcomplicate V1.

V1 should launch fast.
