# Studio design system (Dec 2026 redesign)

Direction picked from [emmabostian/developer-portfolios](https://github.com/emmabostian/developer-portfolios):
**mikegrid.com** ("building products in public"). We took only its *system*: flat near-black
surfaces, 1px hairline borders, 16px cards, a mono uppercase eyebrow, a large tight-tracked
sans headline with supporting copy on the right, and light 10px-radius primary buttons.
No logos, illustrations, 3D scenes, copy or code were taken. All copy, screenshots and icons
are DCP Labs' own.

## Tokens (`src/index.css`)

| Role | Value | Notes |
| --- | --- | --- |
| bg | `#08090b` | page background |
| surface | `#0e0f12` | cards |
| surface-hover | `#131419` | card hover |
| border | `#1e2026` | hairlines, card border |
| border-strong | `#2c2f37` | hover, secondary button |
| text | `#edeef0` | 16.5:1 on surface |
| text-muted | `#8a8f98` | 5.9:1 on surface (AA) |
| focus / accent | `#f7d377` | unchanged DCP focus ring |

Type: Manrope Variable (kept, open licence) for UI and headings; system monospace for eyebrows
and card labels. Scale: display 44–72px / 600 / -0.045em, section 32–52px, card title 18–21px,
body 15–16px, lede 17–20px, label 11–12px uppercase +0.1em.

Spacing: 4px base, 14px card gap, 24px card padding, 1120px container. Radius: 8 (chips, nav),
10 (buttons), 16 (cards). No shadows.

## Components

- **Header**: 64px, translucent bg + blur, logo left, nav links (14px, muted, 8px-radius hover
  pill, `aria-current` highlighted), primary CTA right; mobile menu unchanged.
- **Eyebrow** (`.eyebrow`, `.eyebrow-rule`): mono uppercase section label with a trailing hairline.
- **Card** (`.studio-card`): surface, 1px border, 16px radius; links get border/bg hover and a
  6px screenshot lift (disabled under reduced motion).
- **Product card**: tinted media area using each app's own accent, real screenshot, platform
  label, icon + name, one-line description.
- **Buttons**: primary (light fill), secondary (outline); 46px tall, 10px radius.
- **Filter chips**: 8px radius, `aria-pressed`, inverted when active.
