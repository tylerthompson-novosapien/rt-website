---
description: Apply a brand colour palette to the website template. Use when the user pastes hex codes, describes colours ("dark navy and gold"), or says "change the colours", "update the theme", "set up my brand colours". Instruction-driven — converts inputs to HSL triplets, writes both :root (light) and [data-theme="dark"] (dark) blocks in globals.css, checks WCAG contrast, reports any accessibility issues.
---

> **Invoke with:** `/colour-palette` | **Keywords:** change colours, update theme, brand colours, palette

## Purpose

Translate a brand palette into the template's HSL-triplet token system. Always updates both themes. Always checks contrast. Never leaves orphan tokens.

## When to use

- User pastes hex codes (`#0B2545`, `#FFC857`)
- User describes colours in words ("dark navy primary, amber accent")
- User uploads a style-guide screenshot (read the image, extract hex codes from swatches)
- User says "change the colours", "update the theme", "set up my palette"

**Skip if** the user wants to change a single token (e.g., "make the accent a bit brighter") — do the direct edit in `globals.css`.

## Inputs needed

Ask in one short message if missing:

1. **Primary** — the main brand colour (used for primary buttons, emphasis). Hex or name.
2. **Accent** — secondary / highlight colour. Hex or name. Optional — can match primary.
3. **Background feel** — "clean white" / "off-white" / "warm cream" / "almost-black". Dictates the background token.
4. **Dark mode base** — "pure black" / "dark charcoal" / "deep navy". Optional — default to `0 0% 10%` (dark charcoal).

If the user just says "use our brand colours" without specifics, ask for at least the primary hex.

## Conversion

**Convert each hex to HSL triplet** in the form `H S% L%`, no `hsl()` wrapper, space-separated.

Common conversions:
- `#0B2545` (dark navy) → `215 72% 15%`
- `#FFC857` (amber) → `41 100% 67%`
- `#FFFFFF` → `0 0% 100%`
- `#000000` → `0 0% 0%`
- `#F8F8F8` → `0 0% 97%`

Use an online converter or compute manually. Round to whole numbers.

## Which tokens to set

Replace the existing values in `src/app/globals.css`. Every token in `:root` has a counterpart in `[data-theme="dark"]` — update both.

**Light theme (`:root`):**

| Token | Derived from |
|---|---|
| `--background` | Background feel (near-white in light mode) |
| `--foreground` | Dark text on background (near-black) |
| `--card` | Same as `--background` or slightly elevated (99%) |
| `--card-foreground` | Same as `--foreground` |
| `--popover` | Same as `--card` |
| `--popover-foreground` | Same as `--foreground` |
| `--primary` | Brand primary (hex) |
| `--primary-foreground` | Text on primary (contrast against primary — usually `0 0% 98%`) |
| `--secondary` | Light tint (e.g., `0 0% 96%`) |
| `--secondary-foreground` | Mid-dark (`0 0% 20%`) |
| `--muted` | Same as `--secondary` |
| `--muted-foreground` | Muted text (`0 0% 45%`) |
| `--accent` | Brand accent (hex). If no separate accent, same as `--primary`. |
| `--accent-foreground` | Text on accent |
| `--destructive` | Usually left as `0 84% 60%` |
| `--destructive-foreground` | Usually `0 0% 98%` |
| `--border` | Very light tint of primary, or neutral (`0 0% 90%`) |
| `--input` | Same as `--border` |
| `--ring` | Same as `--primary` (focus ring uses primary) |

**Dark theme (`[data-theme="dark"]`):** mirror the values. Background becomes the dark mode base, foreground becomes near-white, primary often stays the same or lightens slightly.

Dark-mode transformation rules of thumb:
- `--background` → dark mode base (e.g., `0 0% 10%`)
- `--foreground` → `0 0% 98%`
- `--primary` → same hue, lighten slightly if it's too dark against the dark background
- `--card` → slightly lighter than `--background` (e.g., `0 0% 13%`)
- `--border` → `0 0% 20%`

## WCAG contrast check

Before finalising, verify:
- `--foreground` on `--background` — at least 7:1 (AAA) in both themes
- `--primary-foreground` on `--primary` — at least 4.5:1 (AA)
- `--accent-foreground` on `--accent` — at least 4.5:1
- `--muted-foreground` on `--background` — at least 4.5:1

If a contrast fails, adjust lightness. Report the adjustment you made and why.

## Output

1. **Edit `src/app/globals.css`** — replace the values in `:root` and `[data-theme="dark"]`. Do NOT touch the structure, comments, or non-theme sections (body, accessibility utilities, keyframes).

2. **Summary back to the user** — e.g.,

	> Applied palette:
	> - Primary: `#0B2545` → `215 72% 15%`
	> - Accent: `#FFC857` → `41 100% 67%`
	> - Background: clean white
	> - Dark mode base: charcoal `0 0% 10%`
	>
	> All contrast ratios pass WCAG AA. Primary/background passes AAA.

3. **If the site has pre-committed OG images or other baked-in colours**, flag that they'll need regenerating.

## Validation checklist

- [ ] Both `:root` and `[data-theme="dark"]` updated
- [ ] All HSL values are triplets (no `hsl()` wrapper)
- [ ] No extra tokens added — only the existing ones replaced
- [ ] Contrast checks pass (report if anything required adjustment)
- [ ] No hardcoded hex codes anywhere outside `globals.css` (they should all route through tokens)

## What NOT to do

- Do not add new colour tokens to `globals.css` or `tailwind.config.ts`. The existing set is sufficient.
- Do not apply hex codes directly in components. Always route through the token system.
- Do not skip dark mode. If the user only gave you light-mode colours, derive dark values and report what you chose.
- Do not commit.

## Example turn

> **User:** Our colours are #0B2545 primary, #FFC857 accent, clean white background.
>
> **Agent:** Converting — primary `215 72% 15%`, accent `41 100% 67%`, background `0 0% 100%`. Dark mode I'll use `0 0% 10%` unless you want something else. Writing now.
