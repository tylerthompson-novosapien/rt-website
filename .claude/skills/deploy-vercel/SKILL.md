---
description: Deploy the website template to Vercel. Use when the user says "deploy this", "ship to Vercel", "put this live", "publish the site", or similar. Conversational — walks through Vercel CLI install, project linking, environment variable setup, custom domain, and production deployment. Assumes the site builds cleanly locally.
---

> **Invoke with:** `/deploy-vercel` | **Keywords:** deploy, ship, publish, Vercel, go live

## Purpose

Get the site from local dev to a live Vercel deployment. One conversation covers CLI install, project creation, env vars, custom domain, and first production push.

## Preconditions

Before starting, verify (ask the user or run `npm run build` yourself):

- [ ] `npm run build` passes locally
- [ ] `.env.local` has the right values for production (analytics IDs, Sanity project ID, site URL)
- [ ] Git repo is set up and pushed to GitHub/GitLab/Bitbucket (Vercel can deploy from a repo or via CLI — the repo flow is easier to maintain)

If any of these aren't true, fix first. Do not proceed with a broken build.

## Two deployment modes

Ask the user which they want:

**(A) Git integration (recommended)** — Vercel auto-deploys every push to main. Best for ongoing projects. Requires the repo to be on GitHub/GitLab/Bitbucket.

**(B) CLI deploy** — one-shot deploys via `vercel` command. Best for quick previews or if the repo isn't hosted yet.

Default to (A) unless the user has a reason to prefer (B).

## Flow for (A) Git integration

1. **Push repo to Git host.** If it's not on a remote yet, help the user set that up first (`git remote add origin`, `git push -u origin main`).

2. **Create Vercel project.** Direct the user to [vercel.com/new](https://vercel.com/new):
	> 1. Sign in (GitHub/GitLab/Bitbucket account).
	> 2. Click **Import Project**.
	> 3. Select the repo.
	> 4. Framework preset: **Next.js** (auto-detected).
	> 5. Root directory: leave as `./`.
	> 6. Build command: `npm run build` (default).
	> 7. Output directory: `.next` (default).
	> 8. Stop before clicking Deploy — you need to set env vars first.

3. **Add environment variables.** In the Vercel project's **Settings → Environment Variables**, add every key from `.env.local`:

	```
	NEXT_PUBLIC_SITE_URL
	NEXT_PUBLIC_GTM_ID
	NEXT_PUBLIC_GA_ID
	NEXT_PUBLIC_CLARITY_PROJECT_ID
	NEXT_PUBLIC_SANITY_PROJECT_ID
	NEXT_PUBLIC_SANITY_DATASET
	NEXT_PUBLIC_SANITY_API_VERSION
	```

	Scope each to **Production, Preview, Development** unless the user wants to differ between environments. For `NEXT_PUBLIC_SITE_URL`, production should be the final domain — not the Vercel preview URL.

4. **Deploy.** Click Deploy. First build takes 2–4 minutes.

5. **Custom domain.** In **Settings → Domains**, add the custom domain. Vercel shows DNS records to add:
	- Apex (`acme.com`) → A record pointing to `76.76.21.21`
	- Subdomain (`www.acme.com`) → CNAME to `cname.vercel-dns.com`

	DNS propagation: 5 min to 24h. Vercel provisions SSL automatically once DNS resolves.

6. **Update `NEXT_PUBLIC_SITE_URL`** in Vercel env vars to the custom domain once DNS is live. Redeploy (empty commit + push, or "Redeploy" button).

## Flow for (B) CLI deploy

1. **Install CLI** (global install, one time): `npm install -g vercel`.

2. **Login**: `vercel login` (tell the user to type this themselves — interactive).

3. **Link project**: `vercel link` in the project root. Accept defaults or create a new project with the brand name.

4. **Add env vars**: `vercel env add NEXT_PUBLIC_SITE_URL production` (repeat for each key). Or pull from `.env.local`: `vercel env pull` after adding them in the dashboard.

5. **Preview deploy**: `vercel` — gives a preview URL.

6. **Production deploy**: `vercel --prod` — deploys to the production URL.

## Post-deploy checks

Walk the user through a smoke test:

- [ ] Homepage loads at the production URL
- [ ] `/sitemap.xml` resolves and lists the right pages
- [ ] `/robots.txt` resolves and references the sitemap
- [ ] `/blog/rss.xml` resolves (may be empty until Sanity is populated)
- [ ] Cookie consent banner appears on first load
- [ ] After accepting, GA/GTM/Clarity fire (check Network tab)
- [ ] Dark mode toggle works
- [ ] Lighthouse score is reasonable (run from Chrome DevTools → Lighthouse tab)

## What NOT to do

- Do not commit `.env.local`.
- Do not hardcode URLs in Vercel config — use env vars.
- Do not skip setting up the custom domain before sharing the URL. Vercel preview URLs change; don't share them externally.
- Do not use `vercel deploy --force` unless the user explicitly asks (can burn build minutes).

## Validation checklist

- [ ] Build passes locally
- [ ] Env vars set in Vercel dashboard
- [ ] First production deploy succeeds
- [ ] Custom domain (if any) is pointing and SSL is live
- [ ] `NEXT_PUBLIC_SITE_URL` matches the final domain

## Example turn

> **User:** Deploy this to Vercel.
>
> **Agent:** Two questions first: (1) Is the repo on GitHub yet? (2) Do you have a custom domain, or are you fine with the default `*.vercel.app` URL for now?
