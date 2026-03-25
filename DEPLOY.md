# Deploy Cozy Digital Public Site

This project can be deployed to Vercel quickly for a public URL.

## What to share in outreach
Use this public route after deploy:
- `/cozy`

Example:
- `https://your-project.vercel.app/cozy`

---

## 1) Push code to GitHub
From project root:

```bash
git status
git push origin dev
```

If your default branch for deploy is `main`, merge/cherry-pick into `main` first.

---

## 2) Create Vercel project
1. Go to https://vercel.com/new
2. Import your `life-os` repo
3. Framework: Next.js (auto-detected)
4. Deploy

---

## 3) Environment variables
For the public `/cozy` page, no database is required at runtime.

If you also want dynamic app routes in production, add:
- `DATABASE_URL` (recommended: hosted Postgres such as Neon/Supabase)

---

## 4) Attach domain (recommended)
1. In Vercel project → Settings → Domains
2. Add your domain (e.g. `cozydigital.org`)
3. Add DNS records at your registrar exactly as shown by Vercel
4. Wait for verification

Then your outreach URL can be:
- `https://cozydigital.org/cozy`

---

## 5) Quick launch checklist
- [ ] `/cozy` loads on public URL
- [ ] CTA email link opens `hello@cozydigital.org`
- [ ] Mobile view looks clean
- [ ] Domain connected
- [ ] Outreach template updated with live URL

---

## Optional next step
If you want homepage to be public by default, we can make `/` route to `/cozy` in production.
