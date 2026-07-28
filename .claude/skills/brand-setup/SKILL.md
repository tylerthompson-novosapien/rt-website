---
description: First-run brand setup for the website template. Use when the user is setting up a new site for the first time, says "set up my site", "rebrand this", "this is for [Brand]", or when they have a fresh clone and haven't yet replaced "Your Brand" placeholders. Conversational — asks the user for each piece of brand identity, then writes site.config.ts and navigation.config.ts in one pass. Offers to hand off to /colour-palette when identity is done.
---

> **Invoke with:** `/brand-setup` | **Keywords:** set up site, rebrand, new brand, configure brand

## Purpose

Take a fresh clone from "Your Brand" placeholder state to a fully configured identity. One conversation, writes the config files, hands off to colour setup.

## When to use

- User has a fresh clone and wants to configure it for their brand
- `site.config.ts` still has `"Your Brand"` / `hello@yourdomain.com` / placeholder URLs
- User says any of: "set up my site", "configure this for Acme", "rebrand this", "this is for [company]"

**Skip if** the brand is already configured and the user only wants to change one specific thing — use the direct edit or `/colour-palette` for colours.

## Flow

Walk the user through the questions below in order. Ask **one question at a time** and wait for the answer before moving on. Do not skip ahead. Accept partial info — if they skip a field, note it as a placeholder and move on.

### Questions to ask, in order

1. **Brand name** — "What's the brand name?" (e.g., Acme)
2. **Styled name** — "Is the name styled in two parts (like **novo**sapien or **Stripe** + **.com**)? If not, just say no." Capture `prefix` and `suffix`, or set both to the full name.
3. **Tagline** — "One line that describes what you do?"
4. **Description** — "Two-to-three-sentence description (used as the default meta description and OpenGraph description)?"
5. **Domain** — "What's the production URL?" (e.g., `https://acme.com`)
6. **Booking URL** — "If you use Cal.com / Calendly / similar, what's your booking link? Otherwise skip."
7. **Emails** — "Three email addresses: general contact, privacy contact, team contact. Are they the same (most brands use one)?"
8. **Social handles** — "Twitter/X handle?" (include `@`)
9. **SEO keywords** — "3–5 keywords to target for SEO? Comma-separated."
10. **Nav links** — "What's in the main nav beyond Home and Blog? (About, Contact, Pricing, Services, etc.)"
11. **Footer sections** — "Default footer has Company (About, Contact) and Resources (Blog). Keep that, or customise?"
12. **Footer tagline** — "Short line for the footer? Can match the hero tagline or be different."

### Then write files

**`src/config/site.config.ts`** — populate every field from the answers. Keep env-var fallbacks for analytics/Sanity/URL. Copyright line uses the brand name.

**`src/config/navigation.config.ts`** — update `mainNavItems`, `footerSections`, `footerTagline` from the answers. Keep `legalLinks` unchanged (privacy/terms/cookies are always present).

**`public/favicons/site.webmanifest`** — update `name`, `short_name`, `description` to match.

### Then hand off

After writing the config files, say:

> Identity done. Three more things to wire up when you're ready:
>
> 1. **Colours** — run `/colour-palette` and paste your hex codes or describe the palette.
> 2. **Logo + favicons** — replace `/public/logo.svg` with the brand logo, and the files in `/public/favicons/` with real favicons (use [realfavicongenerator.net](https://realfavicongenerator.net) to generate the whole set).
> 3. **Analytics** — run `/analytics-setup` to wire GTM, GA, and Clarity.
>
> Which do you want next?

## Validation checklist before writing

- [ ] Brand name is set (never leave as "Your Brand")
- [ ] URL is a valid HTTPS URL
- [ ] Emails are valid format
- [ ] Twitter handle starts with `@`
- [ ] At least one main nav item beyond Home/Blog
- [ ] Every field uses the answered value, not a placeholder

## What NOT to do

- Do not touch files outside `src/config/*.ts` and `public/favicons/site.webmanifest`. Colours, logos, analytics, and pages are separate skills.
- Do not write all questions in one dump. Ask one, wait, then ask the next. If the user pastes everything at once, accept it and confirm back before writing.
- Do not invent values. If the user skips a question, use a clearly-marked placeholder like `"TODO: add tagline"`.
- Do not commit. Leave the user to review before they commit.

## Example turn

> **User:** I want to set this up for Acme Corp.
>
> **Agent:** Great. First question — what's the brand name? (I'll assume "Acme Corp" unless you want it written differently.)

Do not over-explain. Keep each turn tight — one question, one short framing sentence.
