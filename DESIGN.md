---
version: alpha
name: Arinko Ants Baseball System
description: Design system for the Arinko Ants youth baseball team management and analytics app, rooted in the club logo palette and scorebook clarity.
---

## Overview

Clean youth baseball scorebook clarity paired with crisp ballpark signage. Parents, coaches, and players open the app to act immediately on schedules, lineups, and statistics, so every view opens directly into live tools and data with zero marketing hero bloat.

The visual identity comes straight from the Arinko Ants club emblem (`logo.jpg`): Deep Ants Navy anchors navigation and primary actions, Turquoise trims structural dividers and positive highlights, and Baseball Seam Red is reserved strictly for baseball-meaningful metrics (ERA, errors, losses, home runs) and destructive actions.

## Colors

```yaml
colors:
  brand:
    navy: "#1E2B7A"
    navy-dark: "#16205E"
    blue: "#21349E"
    navy-tint: "#EEF1FA"
    teal: "#0A7A66"
    teal-trim: "#00A58B"
    teal-tint: "#E6F6F2"
  semantic:
    seam-red: "#C41E24"
    red-tint: "#FEF2F2"
    amber: "#B45309"
    amber-tint: "#FFFBEB"
  neutral:
    canvas: "#F4F6FA"
    surface: "#FFFFFF"
    surface-subtle: "#EDF1F7"
    border: "#DCE3EE"
    text-primary: "#111827"
    text-secondary: "#4B5565"
    text-muted: "#5C6678"
```

- **Brand Navy** {colors.brand.navy} anchors sticky top bars, primary submit buttons, active tabs, and menu card left accents. Hover and pressed states step down to **Navy Dark** {colors.brand.navy-dark}, while focus rings use **Brand Blue** {colors.brand.blue}.
- **Brand Teal** {colors.brand.teal} passes WCAG AA (5.27:1 on {colors.neutral.surface}) and carries readable positive states such as runs scored, wins, and completed actions. **Teal Trim** {colors.brand.teal-trim} mirrors the logo ring and is reserved for borders, header underlines, hover accents, and chart series, never small text on white.
- **Seam Red** {colors.semantic.seam-red} echoes baseball stitching (5.90:1 on {colors.neutral.surface}) and signals ERA, losses, errors, home runs, and destructive actions only.
- **Canvas** {colors.neutral.canvas} gives cool outdoor readability behind crisp white **Surface** {colors.neutral.surface} panels separated by **Border** {colors.neutral.border}. All body prose uses **Text Primary** {colors.neutral.text-primary}, labels use **Text Secondary** {colors.neutral.text-secondary}, and quiet hints use **Text Muted** {colors.neutral.text-muted}.

## Typography

```yaml
typography:
  page-title:
    fontFamily: "Plus Jakarta Sans, Noto Sans JP, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.02em
  section-heading:
    fontFamily: "Plus Jakarta Sans, Noto Sans JP, sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Plus Jakarta Sans, Noto Sans JP, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  table-cell:
    fontFamily: "Plus Jakarta Sans, Noto Sans JP, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
  kpi-figure:
    fontFamily: "Plus Jakarta Sans, Noto Sans JP, sans-serif"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: -0.02em
    fontFeature: '"tnum" 1'
```

- A single bilingual pairing loads via Google Fonts: **Plus Jakarta Sans** for crisp Latin letters and baseball numerals, paired with **Noto Sans JP** for Japanese UI labels and player names.
- All scores, batting averages, ERAs, counts, dates, and timers enable `font-variant-numeric: tabular-nums` so columns align vertically on both desktop and phone screens.
- Mobile form controls use `16px` (`text-base sm:text-sm` or `sm:text-xs`) to prevent unintended iOS Safari auto-zoom.

## Spacing

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
```

Compact gaps ({spacing.sm} to {spacing.md}) keep phone viewports dense yet scannable; outer panels breathe at {spacing.lg} on mobile and {spacing.xl} on desktop.

## Rounded

```yaml
rounded:
  sm: 6px
  md: 10px
  lg: 12px
  xl: 16px
  full: 9999px
```

Interactive controls use {rounded.md}, menu items and content cards use {rounded.lg} to {rounded.xl}, and team emblems or status dots use {rounded.full}.

## Motion

```yaml
motion:
  feedback:
    duration: 160ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  panel:
    duration: 220ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
```

Transitions stay crisp and utilitarian, naming explicit properties (`background-color`, `border-color`, `color`, `box-shadow`, `transform`, `opacity`). Never use `transition: all` / `transition-all`. Honor `@media (prefers-reduced-motion: reduce)` by collapsing durations to `0ms`.

## Components

```yaml
components:
  header:
    backgroundColor: "{colors.brand.navy}"
    textColor: "{colors.neutral.surface}"
    borderColor: "{colors.brand.teal-trim}"
    padding: "10px 16px"
  menu-card:
    backgroundColor: "{colors.neutral.surface}"
    textColor: "{colors.neutral.text-primary}"
    borderColor: "{colors.neutral.border}"
    accentColor: "{colors.brand.navy}"
    borderRadius: "{rounded.lg}"
    padding: "12px 14px"
  button-primary:
    backgroundColor: "{colors.brand.navy}"
    textColor: "{colors.neutral.surface}"
    hoverBackgroundColor: "{colors.brand.navy-dark}"
    borderRadius: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.neutral.surface-subtle}"
    textColor: "{colors.neutral.text-primary}"
    borderColor: "{colors.neutral.border}"
    borderRadius: "{rounded.md}"
  data-table:
    backgroundColor: "{colors.neutral.surface}"
    headerBackgroundColor: "{colors.neutral.surface-subtle}"
    textColor: "{colors.neutral.text-primary}"
    borderColor: "{colors.neutral.border}"
    typography: "{typography.table-cell}"
  kpi-card:
    backgroundColor: "{colors.neutral.surface}"
    textColor: "{colors.neutral.text-primary}"
    borderColor: "{colors.neutral.border}"
    borderRadius: "{rounded.lg}"
    typography: "{typography.kpi-figure}"
```

- **Header** anchors every top-level view in {colors.brand.navy} with a `2px` {colors.brand.teal-trim} bottom rule and translucent utility buttons so screen transitions never flash jarring color shifts.
- **Menu Card** gives every home-menu destination (including dynamically injected Dashboard and Admin links) the exact same white surface, {colors.brand.navy} left accent bar, tinted icon tile, bold title, concise helper line, and chevron.
- **Data Table** pins its first identifier column on horizontal phone scroll (`.dash-sticky-col`) with an opaque background and `tabular-nums` alignment.

## Do's and Don'ts

- **Don't** assign unrelated rainbow header colors per screen (green, amber, rose, teal, slate); unify every screen under **Brand Navy** {colors.brand.navy} and **Teal Trim** {colors.brand.teal-trim}.
- **Don't** nest bordered cards inside bordered cards inside filters or toolbars; use spacing and hairline dividers instead.
- **Don't** repeat scoped context in labels (for example, never write "Batting Ranking" inside the Ranking tab).
- **Don't** use `transition: all` / `transition-all` or Tailwind v4-only utilities (`shadow-xs`, `shadow-2xs`) while the app runs Tailwind v3 CDN.
- **Don't** attach decorative non-interactive chips or tiny illegible captions above headings.
- **Do** enable `tabular-nums` on every baseball stat, score, ranking cell, date column, and timer.
- **Do** keep navigation single-line on desktop and horizontally scrollable or cleanly wrapped on `390x844` mobile viewports with zero horizontal page overflow.
- **Do** reserve **Seam Red** {colors.semantic.seam-red} for errors, losses, ERA, home runs, and destructive actions, and verify interactive text contrast meets WCAG AA (`>= 4.5:1`).
