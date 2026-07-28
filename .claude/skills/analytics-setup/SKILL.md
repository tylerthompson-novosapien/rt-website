---
description: Wire up Google Tag Manager, Google Analytics 4, and Microsoft Clarity in the website template. Use when the user says "set up analytics", "wire up GA", "add tracking", "install GTM", or similar. Conversational — walks the user through creating each account, collects the IDs, writes them to .env.local. Does NOT modify any analytics code — the infrastructure is already wired and loads conditionally based on cookie consent.
---

> **Invoke with:** `/analytics-setup` | **Keywords:** analytics, GTM, Google Analytics, Clarity, tracking

## Purpose

The template already has GTM, GA4, Microsoft Clarity, Vercel Analytics, and cookie consent wired up in `src/app/layout.tsx`. None of that needs to change. This skill just collects IDs from the user and writes them to `.env.local`.

## When to use

- User says "set up analytics", "wire up Google Analytics", "install GTM"
- User asks "how do I add tracking?"
- After `/brand-setup` when the user is ready to deploy

**Skip if** the user wants to add a custom event, track a specific conversion, or change the consent flow — those are code changes, not config.

## Flow

**Step 1 — Check current state.** Read `.env.local` if it exists. Report which IDs are already set and which are missing. If `.env.local` doesn't exist, create it with `NEXT_PUBLIC_SITE_URL` populated from `siteConfig.url`.

**Step 2 — Walk the three services, one at a time.** For each, ask whether the user wants to set it up, and if yes, walk them through creation.

### Google Tag Manager (recommended first — routes everything else)

If user wants it:

> 1. Go to [tagmanager.google.com](https://tagmanager.google.com).
> 2. Create an account + container. Container type: **Web**. Container name: `{siteConfig.name}`.
> 3. Once created, GTM shows a string in the format `GTM-XXXXXXX`. Paste it here.

When they paste: validate format (`GTM-` followed by 7+ alphanumerics). Write to `.env.local`:

```
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

### Google Analytics 4

> 1. Go to [analytics.google.com](https://analytics.google.com).
> 2. Create a property (or link to your existing GA4 property). Add a **Web** data stream pointing at your domain.
> 3. The data stream shows a **Measurement ID** in the format `G-XXXXXXXXXX`. Paste it here.

Validate format (`G-` followed by 10 alphanumerics). Write:

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Also tell them: once GA4 is confirmed, they should add a Google Analytics tag **inside GTM** pointing at this measurement ID — that way all events flow through GTM. Point them at Google's docs for that step rather than scripting it.

### Microsoft Clarity

> 1. Go to [clarity.microsoft.com](https://clarity.microsoft.com).
> 2. Create a project. Name: `{siteConfig.name}`.
> 3. Clarity shows a project ID (10 alphanumeric characters). Paste it here.

Write:

```
NEXT_PUBLIC_CLARITY_PROJECT_ID=xxxxxxxxxx
```

### Sanity CMS (if not already configured)

If `NEXT_PUBLIC_SANITY_PROJECT_ID` is not set, suggest running `/sanity-setup` separately — do not cover it here.

## Step 3 — Explain the consent flow

Once IDs are in `.env.local`, tell the user:

> All three services load **only after cookie consent**. Flow:
>
> 1. First-time visitor sees a consent banner (bottom of the page).
> 2. If they Accept → GTM, GA, Clarity all load. `cookie-consent-granted` event fires.
> 3. If they Reject → only Vercel Analytics loads (it's privacy-friendly and cookieless).
> 4. They can change preferences via the banner's "Manage Preferences" link.
>
> The wiring is in `src/app/layout.tsx` + `src/components/cookie-consent.tsx` — don't modify.

## Step 4 — Verification

Tell the user how to verify it's working:

> Restart the dev server (`Ctrl+C`, `npm run dev`). Open the site, accept cookies, then open dev tools → Network tab → filter for `google` and `clarity`. You should see requests firing. GTM's Preview mode is the easiest end-to-end verification.
>
> In production, GA data takes 24–48h to appear. Clarity is real-time.

## What to write

Only `.env.local`. Never touch:
- `src/app/layout.tsx`
- `src/components/analytics/*`
- `src/components/google-tag-manager.tsx`
- `src/components/cookie-consent.tsx`
- `src/lib/analytics/*`

These are locked infrastructure. If the user asks you to change them, refuse per the protected-infrastructure rule in CLAUDE.md.

## Validation checklist

- [ ] `.env.local` exists and has correct keys
- [ ] Each ID matches its expected format (GTM-XXXXXXX, G-XXXXXXXXXX, 10-char Clarity ID)
- [ ] User has been told how to verify in Network tab / GTM Preview
- [ ] `.env.local` is in `.gitignore` (verify — it should be by default in Next.js)

## What NOT to do

- Do not modify any analytics component code.
- Do not commit `.env.local`. Confirm it's gitignored before asking the user to restart the server.
- Do not invent IDs. If the user hasn't provided one, leave the variable empty and move on.
- Do not skip the consent explanation — users often miss that GTM doesn't fire on reject, and it surprises them.

## Example turn

> **User:** Set up analytics.
>
> **Agent:** I'll walk you through GTM, GA4, and Clarity. Checking `.env.local` first — [reports current state]. Start with GTM? (Yes/no/skip to GA.)
