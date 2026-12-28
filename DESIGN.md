# Design system

**Direction:** dark, kinetic type. The name is the hero; type moves under the pointer and with scroll. One accent hue: blue.

## Tokens (`src/styles.css` → `@theme`)

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#0a0a0a` | Page ground |
| `ink-2` / `ink-3` | `#131312` / `#1c1c1a` | Frames, raised surfaces |
| `paper` | `#f2f0ea` | Text |
| `mute` | `#9a978f` | Secondary text (6.8:1 on ink) |
| `line` | `paper / 12%` | Hairlines |
| `accent` | `#3366ff` | Fills: primary buttons, markers, progress rules, selection. White text on it (4.7:1). |
| `accent-soft` | `#7aa3ff` | Blue text and focus rings on the dark ground (8:1). |

## Type

- **Display:** Bricolage Grotesque Variable. Default `wdth 80 / wght 640`, tracking −0.025em, leading 0.84–0.9. Hero letters rest at `wdth 75 / wght 700` and swell to `wdth 100 / wght 800` on hover. Contact headline letters respond to pointer distance.
- **Body:** Geist Variable, 16–20px, measure ≤ 65ch.
- **Metadata:** Geist Mono, 12px uppercase, wide tracking. Used for dates, roles, local time, stack lists. Never above a heading.

## Shape

Images and frames: square corners, 1px `line` border. Buttons: full pills. No other radii.

## Motion

- Easing: `--ease-out-expo` (0.23, 1, 0.32, 1) for entrances, `--ease-in-out-strong` (0.77, 0, 0.175, 1) for on-screen movement, linear only for the marquee.
- Entrance: letters rise from a mask, portrait reveals by clip-path, sections rise out of an 8px blur once.
- Scroll: intro words brighten in reading order. The marquee leans with scroll velocity. The work section pins and pans sideways on desktop. The experience rule draws down.
- Pointer: magnetic primary CTA, cursor-trailing previews in the work index, pill fills slide up on hover.
- Reduced motion: opacity fades only.

## Rules

- One accent hue (blue), locked page-wide: `accent` for fills, `accent-soft` for text on dark.
- No eyebrows above headings, and no section numbers.
- One marquee per page.
- One label per intent: `Email me` (contact), `See work` (portfolio).
