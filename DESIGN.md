---
version: alpha
name: AEON Mall BSD City
description: Rounded, calm mobile-first app shell for a mall portal (visitors, tenants, technicians, admins), in AEON magenta.
colors:
  primary: "#B51783"
  primary-deep: "#8E1066"
  on-primary: "#FFFFFF"
  ink: "#111827"
  muted: "#5B6371"
  background: "#F6F7F9"
  surface: "#FFFFFF"
  stone: "#F3F4F6"
  field: "#F9FAFB"
  line: "#E5E7EB"
  soft: "#FDF2F9"
  soft-line: "#F3D1E8"
  ok: "#047857"
  ok-bg: "#ECFDF5"
  warn: "#8A5300"
  warn-bg: "#FDF1DC"
  bad: "#C01F2F"
  bad-bg: "#FBE9EA"
  info: "#1F5FBF"
  info-bg: "#E8EFFA"
  dark:
    background: "#0B0F19"
    surface: "#1F2937"
    field: "#111827"
    ink: "#F9FAFB"
    muted: "#AEB6C2"
    primary: "#F472B6"
    soft: "#2A1223"
    ok: "#4ADE80"
    warn: "#F5B041"
    bad: "#FF7A85"
    info: "#9DC1FF"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.25rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.03em
  headline:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.375rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  title:
    fontFamily: Inter
    fontSize: 1.0625rem
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.3
  eyebrow:
    fontFamily: Inter
    fontSize: 0.6875rem
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.12em
  number:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.1
    fontFeature: '"tnum" 1'
rounded:
  sm: 12px
  md: 16px
  lg: 20px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  tap: 44px
motion:
  fast:
    duration: 120ms
    timingFunction: cubic-bezier(.2,0,0,1)
  base:
    duration: 200ms
    timingFunction: cubic-bezier(.2,0,0,1)
  slow:
    duration: 360ms
    timingFunction: cubic-bezier(.2,0,0,1)
  enter:
    duration: 520ms
    timingFunction: cubic-bezier(.2,0,0,1)
  spring:
    duration: 500ms
    timingFunction: cubic-bezier(.34,1.3,.5,1)
  odometer:
    duration: 800ms
    timingFunction: cubic-bezier(.16,1,.3,1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 16px
  card-caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.body-sm}"
  panel-muted:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: 44px
  nav-tab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
  nav-tab-active:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
  segmented-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: 48px
  divider:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
  chip-brand:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
  chip-brand-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
  highlight-edge:
    backgroundColor: "{colors.soft-line}"
    textColor: "{colors.ink}"
  status-plenty:
    backgroundColor: "{colors.ok-bg}"
    textColor: "{colors.ok}"
    rounded: "{rounded.full}"
  status-filling:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.warn}"
    rounded: "{rounded.full}"
  status-full:
    backgroundColor: "{colors.bad-bg}"
    textColor: "{colors.bad}"
    rounded: "{rounded.full}"
  status-info:
    backgroundColor: "{colors.info-bg}"
    textColor: "{colors.info}"
    rounded: "{rounded.full}"
  dark-page:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.ink}"
  dark-card:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.ink}"
  dark-card-caption:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted}"
  dark-link:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.primary}"
  dark-input:
    backgroundColor: "{colors.dark.field}"
    textColor: "{colors.dark.ink}"
  dark-chip-brand:
    backgroundColor: "{colors.dark.soft}"
    textColor: "{colors.dark.primary}"
  dark-status-plenty:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.ok}"
  dark-status-filling:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.warn}"
  dark-status-full:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.bad}"
  dark-status-info:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.info}"
---

## Overview

A calm, rounded app shell for AEON Mall BSD City: parking availability, store directory and mall map, day plans, and problem and lost-and-found reports. It is built mobile first (a five-tab bar at the bottom) and opens out into multi-column dashboards on desktop, where the tabs move into a floating pill in the header.

The mood is friendly, tidy and trustworthy: soft grey canvas, white rounded cards, one confident accent. Photography of the mall carries the emotion in heroes and bento tiles; everything else stays quiet so live numbers and actions stand out. Japanese touches (small katakana eyebrows such as おすすめ) nod to AEON's roots without getting in the way.

## Colors

One brand colour, many neutrals, and status colours used only for meaning.

- **Primary (#B51783):** AEON magenta. Primary buttons, the active tab, links, focus rings, selected states. Keep it within this tolerance; do not introduce other accent hues.
- **Primary deep (#8E1066):** hover and pressed states, and the end of the brand gradient (#C21B8E → #B51783 → #8E1066) used on the active nav pill and the logo tile.
- **Ink (#111827) and Muted (#5B6371):** text. Muted is for captions and secondary lines and still passes AA on every surface.
- **Background (#F6F7F9), Surface (#FFFFFF), Stone (#F3F4F6), Field (#F9FAFB):** canvas, cards, segmented tracks and inputs.
- **Line (#E5E7EB):** card borders and dividers. Input borders use a darker grey (#7E8794, the `--field-line` CSS variable) so fields meet the 3:1 non-text contrast minimum; it is a border colour only and is never used for text, so it is kept out of the token list.
- **Soft (#FDF2F9) and Soft line (#F3D1E8):** the pink tint for brand chips, the selected occasion card and highlighted panels.
- **Status:** plenty (#047857), filling up (#8A5300), full (#C01F2F) and info (#1F5FBF), always on their tinted backgrounds and always with a text label, never colour alone.

Dark mode swaps to a navy canvas (#0B0F19) with slate cards (#1F2937) and a lighter pink (#F472B6) for brand text; filled brand surfaces keep #B51783 so white text still passes.

## Typography

Two self-hosted families, no runtime font CDNs.

- **Plus Jakarta Sans** for display: hero titles, section headings and big numbers (tabular figures so live counts do not wobble).
- **Inter** for everything else: body copy, labels, buttons and tabs.
- Eyebrows are small, bold, uppercase and widely tracked, in the primary colour, often followed by a Japanese word.
- Store and brand names are never translated (they are marked translate=no); the UI is available in English, Indonesian and Japanese.

## Layout

- Phones: one column, 14–16px side padding, cards stacked with 12–14px gaps, bottom tab bar, every control at least 44px tall.
- Desktop (1024px and up): content up to 1180px wide with 32px side padding. Pages become two-column dashboards: Home is a bento of hero beside live parking and stats; Parking keeps your spot and actions in a sticky side column; Plan puts the custom builder beside the occasions; the map gets a control column and a large map. Columns are balanced so no card leaves a blank gap beside a taller neighbour.
- Spacing follows a 4px base: 4, 8, 12, 16, 24, 32, 40.

## Elevation & Depth

Mostly flat. Cards use a 1px light border plus a very soft shadow. Floating pieces (the nav pill, primary call to action, chat button) get a larger, slightly magenta-tinted shadow. Photo heroes use a dark magenta gradient at the bottom so white text stays readable.

## Shapes

Rounded but not bubbly: 12px for controls, inputs and small panels, 16px for cards and heroes, 20px for large feature cards, and full pills for tabs, chips and status labels.

## Motion & Micro-interaction

- Short and purposeful: 120ms for presses, 200ms for colour changes, 360–520ms for page entry and reveals.
- Segmented controls and the nav use a sliding thumb with a slight spring.
- Live parking numbers roll like an odometer, digit by digit, through the values in between: up when spaces free up, down when they fill. Rings and bars glide to their new value.
- With reduce motion on, decoration stops, but number changes still use a single short slide (about 0.3s) so updates never just jump.

## Voice & Content Strategy

Plain, friendly and short. Sentence case for headings and buttons. Say what the person can do ("Save my spot", "Share availability"), explain data sources honestly ("Updated by staff", "Live from AEON's parking system"), and avoid jargon. Polite register in Indonesian and Japanese.

## Components

- **Buttons:** `button-primary` (magenta, white text, 44px), `button-primary-hover`, `button-secondary` (white with border).
- **Navigation:** `nav-tab` and `nav-tab-active` (gradient pill that slides), `segmented-active` for Cars/Motorbikes, Directory/Map/Saved and Report/Lost.
- **Cards:** `card`, `card-caption`, `panel-muted`, `highlight-edge` for the selected or best option.
- **Inputs:** `input` (with a 1px #7E8794 border).
- **Chips and status:** `chip-brand`, `chip-brand-outline`, `status-plenty`, `status-filling`, `status-full`, `status-info`.
- **Dark mode:** the `dark-*` entries mirror the above.

## Do's and Don'ts

- Do keep magenta as the only accent, within tolerance of #B51783.
- Do pair every status colour with a word ("Plenty of space", "Filling up", "Full").
- Do keep tap targets at 44px and text at WCAG AA in both themes.
- Do fill desktop columns so neighbours end level; no stranded blank space.
- Don't load fonts, icons or CSS frameworks from runtime CDNs.
- Don't translate store names or change the AEON brand colours.
- Don't let live numbers jump; animate the change.
