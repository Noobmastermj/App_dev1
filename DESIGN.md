---
version: alpha
name: AEON Mall BSD City
description: The mall as a station. Ink sign boards on platform white, one magenta route line, floors as stops, Overpass signage numerals.
colors:
  primary: "#B51783"
  primary-deep: "#8E1066"
  on-primary: "#FFFFFF"
  ink: "#111827"
  muted: "#575E6B"
  background: "#F4F5F7"
  surface: "#FFFFFF"
  field: "#FFFFFF"
  line: "#E2E4E9"
  line-strong: "#CDD1D8"
  field-line: "#7E8794"
  board: "#14171F"
  board-raised: "#1F2330"
  on-board: "#FFFFFF"
  on-board-muted: "#B9BFCB"
  pink-on-board: "#F9A8D4"
  signal-ok: "#3DD68C"
  signal-warn: "#FFC24B"
  signal-bad: "#FF7B7B"
  ok: "#047857"
  ok-bg: "#ECFDF5"
  warn: "#8A5300"
  warn-bg: "#FDF1DC"
  almost: "#B3400B"
  almost-bg: "#FCEBE2"
  bad: "#C01F2F"
  bad-bg: "#FBE9EA"
  info: "#1F5FBF"
  info-bg: "#E8EFFA"
  map-ground: "#FFFFFF"
  map-empty: "#E5E5E5"
  map-anchor: "#F2B8D2"
  map-fashion: "#8FC99A"
  map-goods: "#7FBFE3"
  map-food: "#F2A65A"
  map-service: "#B39DDB"
  map-play: "#E56AA3"
  map-parking: "#1F5FBF"
  map-text: "#141414"
  dark:
    background: "#0B0E15"
    surface: "#151A24"
    field: "#10141C"
    line: "#262C38"
    line-strong: "#333A48"
    board: "#05070B"
    board-raised: "#121620"
    ink: "#F9FAFB"
    muted: "#A1A9B6"
    primary-text: "#F472B6"
    primary-hover: "#C81E92"
    ok: "#4ADE80"
    warn: "#F5B041"
    almost: "#FB923C"
    bad: "#FF7A85"
    info: "#9DC1FF"
typography:
  display:
    fontFamily: Overpass
    fontSize: 2.75rem
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: -0.02em
  headline:
    fontFamily: Overpass
    fontSize: 1.875rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.01em
  title:
    fontFamily: Overpass
    fontSize: 1.0625rem
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: -0.01em
  number:
    fontFamily: Overpass
    fontSize: 4rem
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.03em
    fontFeature: '"tnum" 1'
  number-sm:
    fontFamily: Overpass
    fontSize: 1.125rem
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: '"tnum" 1'
  label:
    fontFamily: Overpass
    fontSize: 0.9375rem
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: '"cv11" 1, "ss01" 1'
  body-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
  sign-jp:
    fontFamily: Hiragino Sans
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.24em
rounded:
  sm: 4px
  md: 6px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  tap: 44px
motion:
  press:
    duration: 120ms
    timingFunction: cubic-bezier(.2,0,0,1)
  base:
    duration: 200ms
    timingFunction: cubic-bezier(.2,0,0,1)
  underline:
    duration: 350ms
    timingFunction: cubic-bezier(.16,1,.3,1)
  board-wipe:
    duration: 900ms
    timingFunction: cubic-bezier(.16,1,.3,1)
  line-draw:
    duration: 1200ms
    timingFunction: cubic-bezier(.16,1,.3,1)
  photo-settle:
    duration: 1600ms
    timingFunction: cubic-bezier(.16,1,.3,1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  header-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    typography: "{typography.label}"
  nav-tab:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 10px 16px
  nav-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  sign-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.md}"
    padding: 20px
  sign-board-caption:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board-muted}"
    typography: "{typography.caption}"
  departure-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    typography: "{typography.number}"
    rounded: "{rounded.md}"
    padding: 18px
  board-link:
    backgroundColor: "{colors.board}"
    textColor: "{colors.pink-on-board}"
  level-plate:
    backgroundColor: "{colors.board}"
    textColor: "{colors.signal-ok}"
    typography: "{typography.number-sm}"
    rounded: "{rounded.sm}"
    size: 64px
  level-plate-warn:
    backgroundColor: "{colors.board}"
    textColor: "{colors.signal-warn}"
  level-plate-bad:
    backgroundColor: "{colors.board}"
    textColor: "{colors.signal-bad}"
  section-sign:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  section-sign-jp:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted}"
    typography: "{typography.sign-jp}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 24px
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: 44px
  link:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    height: 48px
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 8px 14px
  chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  stop-roundel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.full}"
    size: 48px
  stop-roundel-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
  floor-badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: 1px 7px
  ruled-row:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    padding: 14px 0
  ruled-row-selected:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 18px
  panel-caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.body-sm}"
  plan-field:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 22px 24px
  plan-field-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-deep}"
    rounded: "{rounded.sm}"
    height: 46px
  status-plenty:
    backgroundColor: "{colors.ok-bg}"
    textColor: "{colors.ok}"
    rounded: "{rounded.sm}"
  status-filling:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.warn}"
    rounded: "{rounded.sm}"
  status-almost:
    backgroundColor: "{colors.almost-bg}"
    textColor: "{colors.almost}"
    rounded: "{rounded.sm}"
  status-full:
    backgroundColor: "{colors.bad-bg}"
    textColor: "{colors.bad}"
    rounded: "{rounded.sm}"
  status-info:
    backgroundColor: "{colors.info-bg}"
    textColor: "{colors.info}"
    rounded: "{rounded.sm}"
  rule-hairline:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
    height: 1px
  rule-strong:
    backgroundColor: "{colors.line-strong}"
    textColor: "{colors.ink}"
    height: 1px
  input-border:
    backgroundColor: "{colors.field-line}"
    textColor: "{colors.ink}"
    height: 1px
  board-inset-plate:
    backgroundColor: "{colors.board-raised}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.sm}"
  map-ground:
    backgroundColor: "{colors.map-ground}"
    textColor: "{colors.map-text}"
  map-unit-empty:
    backgroundColor: "{colors.map-empty}"
    textColor: "{colors.map-text}"
  map-unit-anchor:
    backgroundColor: "{colors.map-anchor}"
    textColor: "{colors.map-text}"
  map-unit-fashion:
    backgroundColor: "{colors.map-fashion}"
    textColor: "{colors.map-text}"
  map-unit-goods:
    backgroundColor: "{colors.map-goods}"
    textColor: "{colors.map-text}"
  map-unit-food:
    backgroundColor: "{colors.map-food}"
    textColor: "{colors.map-text}"
  map-unit-service:
    backgroundColor: "{colors.map-service}"
    textColor: "{colors.map-text}"
  map-unit-play:
    backgroundColor: "{colors.map-play}"
    textColor: "{colors.map-text}"
  map-unit-parking:
    backgroundColor: "{colors.map-parking}"
    textColor: "{colors.on-primary}"
  dark-rule-hairline:
    backgroundColor: "{colors.dark.line}"
    textColor: "{colors.dark.ink}"
    height: 1px
  dark-rule-strong:
    backgroundColor: "{colors.dark.line-strong}"
    textColor: "{colors.dark.ink}"
    height: 1px
  dark-board-inset-plate:
    backgroundColor: "{colors.dark.board-raised}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.sm}"
  dark-page:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.ink}"
  dark-panel:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.ink}"
  dark-panel-caption:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted}"
  dark-link:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.primary-text}"
  dark-input:
    backgroundColor: "{colors.dark.field}"
    textColor: "{colors.dark.ink}"
  dark-sign-board:
    backgroundColor: "{colors.dark.board}"
    textColor: "{colors.on-board}"
  dark-button-primary-hover:
    backgroundColor: "{colors.dark.primary-hover}"
    textColor: "{colors.on-primary}"
  dark-status-plenty:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.ok}"
  dark-status-filling:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.warn}"
  dark-status-almost:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.almost}"
  dark-status-full:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.bad}"
  dark-status-info:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.info}"
---

# Design System: AEON Mall BSD City

## Overview

**Creative North Star: "The Mall as a Station"**

The site reads like good transit wayfinding: Jakarta MRT boards and Japanese railway and department-store floor directories. The mall is the station, and its floors are stops on one magenta line. Information that must be trusted (live parking, opening hours, visit help) sits on dark ink sign boards with white Overpass lettering. Everything else stands on a cool platform-white ground and is divided by hairline rules, not by floating cards. Take the content away and the world is still recognisable: black boards, white grotesk, and one magenta line with stops on it.

Identity rests on two inks only: signboard ink and AEON magenta. Magenta is the line colour. It is the 4px rule across the top of the header and the footer, the route that joins the floor roundels and the parking levels, the active nav block, and the one committed magenta field (the plan prompt). Green, amber and red appear only as service status, the way a departure board uses them. Photography of the mall stays as the setting of the home and page heroes, always with a board caption on top of it.

This world replaces the earlier rounded-card app shell. Gradient pills, progress rings, icon tiles, soft drop shadows and 12 to 20px radii are gone.

**Key Characteristics:**
- Ink sign boards (#14171F) in dark mode for the header strip, the parking departure board, visit help, the hero caption and the footer. In light mode the same boards are white plates (surface, 1px rule, a 4px magenta top rule on the parking boards) with ink type, so the light page stays bright; ink is kept for small plates only (the P mark, the segmented-control thumb).
- One magenta route line with stop roundels: floors on Home, the floor filter in Explore, parking levels, report steps.
- Overpass 800 for signs and big tabular numbers; Inter for running text.
- Square sign-plate corners (4 to 6px), hairline rules, no elevation.
- Ruled lists instead of card grids: top picks, plan occasions, popular cravings, footer columns.
- Japanese stacked beside the English sign in muted, widely tracked type.

## Colors

Two inks carry identity, signboard ink and AEON magenta, on a cool platform-white ground; status hues are service signals and nothing else.

### Primary
- **AEON Magenta** (#B51783): the line. Primary buttons, the active nav block, chip and roundel selection, the 4px header and footer rules, route lines, roundel rings, the plan field and links on light ground. Filled magenta keeps #B51783 in dark mode too, so white text on it still passes.
- **Magenta Deep** (#8E1066): hover and pressed state of filled magenta, and the text colour of the white button inside the plan field.
- **Pink on Board** (#F9A8D4): the magenta voice on ink. Brand word in the header title, link hover in the footer, icons on board rows.

### Neutral
- **Signboard Ink** (#14171F), **Board Raised** (#1F2330): sign boards and their inset plates (level number plates, the occasion floor code).
- **On Board** (#FFFFFF), **On Board Muted** (#B9BFCB): lettering and secondary lettering on boards. Board dividers are white at 14% opacity.
- **Platform White** (#F4F5F7): page ground. **Surface** (#FFFFFF): panels, fields, roundel faces.
- **Ink** (#111827) and **Muted** (#575E6B): text on light ground. Ink also draws the 3px rule above every section sign.
- **Line** (#E2E4E9) and **Line Strong** (#CDD1D8): hairline rules and secondary button borders. **Field Line** (#7E8794) is the input border only, so fields meet 3:1 non-text contrast.

### Status
- **Signals on board:** ok (#3DD68C), warn (#FFC24B), bad (#FF7B7B). Used as status dots and level-number colour on ink, always next to a count or a word.
- **Chips on light ground:** plenty (#047857 on #ECFDF5), filling (#8A5300 on #FDF1DC), almost full (#B3400B on #FCEBE2), full (#C01F2F on #FBE9EA), info (#1F5FBF on #E8EFFA).
- **Map categories:** the floor map keeps its own category fills (anchor #F2B8D2, fashion #8FC99A, goods #7FBFE3, food #F2A65A, service #B39DDB, play #E56AA3, parking #1F5FBF on #FFFFFF with #E5E5E5 empty units). They live only inside the map and its legend.

### Dark
Dark mode deepens the ground (#0B0E15), panels (#151A24) and fields (#10141C), and drops the boards to near black (#05070B, raised #121620) so they still read as signs against the ground. Text goes to #F9FAFB and #A1A9B6; magenta as text lightens to #F472B6, and filled magenta hovers to #C81E92. Status text lightens (#4ADE80, #F5B041, #FB923C, #FF7A85, #9DC1FF) on 14% tints.

### Named Rules
**The Two Inks Rule.** Only ink and magenta carry identity. No third accent hue, no gradients on controls, no tinted pink panels.

**The Signal Rule.** Green, amber and red mean service status and are always paired with a number or a word. They are never decoration.

**The One Field Rule.** A page carries at most one solid magenta field (the plan prompt on Home). Everywhere else magenta is a line, a ring, a block on the active item or a button.

## Typography

**Sign Font:** Overpass (self-hosted, fonts/overpass-latin and overpass-latin-ext, weights 400 to 900), falling back to the Japanese system sans and system-ui. A highway-signage grotesk used for headings, nav, buttons, chips, floor codes and every number.
**Body Font:** Inter (self-hosted, fonts/inter.woff2) with the cv11 and ss01 features, falling back to the Japanese system sans. Running text, descriptions, captions and fields.
**Japanese:** Hiragino Sans, BIZ UDPGothic, Meiryo, Yu Gothic, Noto Sans JP (system stack, not downloaded).

### Hierarchy
- **Display** (Overpass 800, clamp 26px to 44px, line-height 1.04, -0.02em): the greeting on the hero board and page hero titles. The second line of the greeting is set in On Board Muted.
- **Headline** (Overpass 800, clamp 22px to 30px, 1.1): section signs, always under a 3px ink rule, followed by the Japanese sign.
- **Title** (Overpass 800, 16 to 17px): panel headings, store names, occasion names, roundel floor codes.
- **Number** (Overpass 800, 48px to 64px, 0.95, -0.03em, tabular): the free-spaces total on the departure board and the best-level figure on Parking. **Number small** (Overpass 800, 18 to 22px, tabular) for per-building counts and level plates.
- **Label** (Overpass 700, 14 to 15px; 11px in the phone tab bar): buttons, nav, chips, links.
- **Body** (Inter 400, 16px, 1.5) and **Body small** (Inter 400, 14px). **Caption** (Inter 600, 12px, 0.02em, muted): small labels in plain sentence case.
- **Sign JP** (600, 13px, 0.24em tracking, muted): the Japanese line beside a section sign. Hidden when the page language is Japanese.
- **Japanese pages:** the hero greeting, section signs and the plan field heading drop to weight 700 with line-height 1.3 and no negative tracking, so kanji and kana stay steady and open.

### Named Rules
**The Tabular Numbers Rule.** Every live count is Overpass with tabular figures, so numbers do not wobble when they update.

**The Plain Label Rule.** Small labels are plain sentence-case text in muted Inter. No uppercase, tracked, coloured kickers above headings.

## Layout

- Phone: one column, sign board tab bar fixed at the bottom (ink, 4px magenta indicator), controls at least 44px. On the home hero the photo and board stack, search first, the parking board directly after.
- Desktop (1024px and up): content up to 1180px. Home sets the atrium photo with its caption board over the left columns and the departure board on the right, stretched to the hero height. Top picks become a three-column ruled directory (32px column gap); plan occasions a two-column ruled list (28px gap). Home sections are 72px apart.
- Nav moves into the header strip from 900px (white in light mode, ink in dark mode).
- Spacing comes from a 4px base: 4, 8, 16, 24, 32, 48, 64, 96, with 44px as the tap minimum.
- Breakpoints observed: 420, 480, 640, 760, 900, 1024 and 1240px.

## Elevation & Depth

Flat. Depth comes from tone, ink boards against platform white, not from shadows. Panels carry no shadow or only a 1px hairline (`0 1px 0 rgba(20,23,31,.04)`).

**Shadow Vocabulary**
- `0 10px 24px -12px rgba(20,23,31,.35)`: the floating chat button only.
- `0 0 0 4px var(--surface)`: a ring that lifts the selected stop roundel off the line.
- Photo heroes use a dark bottom scrim (rgba(10,12,18) from .92 to 0) so white board lettering stays readable.

**The Board Not Shadow Rule.** Separate content by putting it on a board or under a rule, never by lifting it on a shadow.

## Shapes

- Sign plates: 4px corners for buttons, fields, chips, badges, nav blocks and inset plates; 6px for panels, boards, heroes and the parking level list.
- Roundels: full circles with a 3px magenta ring (48px floor stops, 46px floor filter, 14px parking level stops) and the 2px-ring floor badge pill (min 34px wide).
- Route lines: 4px magenta bars that join roundels horizontally (floors) or vertically (parking levels, 3px for report steps).
- Rules: 1px hairlines between list rows, a 3px ink rule above each section sign, a 4px magenta rule across the top of the header and footer.

## Components

### Header and navigation
A strip of signboard. Ink background with a 4px magenta rule on top, white Overpass title with the brand word in Pink on Board, and outline utility buttons (board-line border, white on hover). Desktop nav tabs are Overpass 700 15px in On Board Muted; the active tab is a solid magenta block with white text, and the block slides between tabs. On phones the bottom tab bar is the board, with a 4px magenta indicator over the active tab.

### Sign boards
The hero caption board, visit help and the footer. Ink, 6px corners (4px for the hero caption), white headings, muted lettering, rows divided by white 14% rules. The hero board wipes in from the left (900ms) as the photo settles (1600ms).

### Departure board (live parking)
An ink board: a white "P" plate and title, the free total in the Number style, a 4px status bar with square ends, then one row per building with a status dot (9px), the name, and a free/total count. A magenta "best" plate and an outline alternative sit at the foot with a white link.

### Route line and stop roundels
Floors are stops on a 4px magenta line that draws itself in (1200ms). Each stop is a white roundel with a 3px magenta ring and an Overpass floor code. Hover scales it to 1.08; selected fills it magenta with white text, scales to 1.12 and adds a surface-coloured ring. Parking levels use the same line vertically, with 14px stops beside ruled level rows, each holding an ink level plate whose number is coloured by signal.

### Buttons
- **Primary:** magenta fill, white Overpass 700, 4px corners, 44px tall, 24px side padding. Hover goes to Magenta Deep; active nudges down 1px. Focus shows a 2px magenta outline.
- **Secondary:** white with a 1px Line Strong border and ink text; the border turns ink on hover.
- **Links:** Overpass 700 in magenta with no underline at rest; a 2px underline grows from the left on hover (350ms).
- **Plan field button:** white with Magenta Deep text inside the magenta field; on hover it becomes an ink plate with white text.

### Chips and badges
Square sign plates: white, 1px Line Strong border, Overpass 700 14px. Quick-route chips invert to ink on hover. Selected chips fill magenta. Floor codes in lists are pill badges with a 2px magenta ring. Status chips use the light status pairs with 4px corners.

### Ruled lists
Top picks, plan occasions and popular cravings are lists, not card grids. Rows sit under a 1px or 3px ink rule, divide with 1px hairlines, and take a surface background on hover. A store row is a 40px monogram plate, the name and category, and the floor badge. A selected occasion becomes an ink row with white text.

### Inputs
White fields, 4px corners, a 1px Field Line border, 16px text so phones do not zoom. Focus shows a 2px magenta outline.

### Panels
White, 1px Line border, 6px corners, no shadow, 18px padding. Panel headings are Overpass 800 17px; their icons lose their tiles and sit bare in magenta.

## Do's and Don'ts

### Do:
- **Do** put trusted live information (parking, hours, help) on an ink board (#14171F) with white Overpass lettering.
- **Do** draw floors and levels as stops on one 4px magenta line, with roundels ringed 3px in #B51783.
- **Do** set every count in Overpass 800 with tabular figures.
- **Do** put a 3px ink rule over each section sign, with the Japanese line beside it in muted, tracked type.
- **Do** keep corners at 4px for plates and controls and 6px for panels and boards; circles only for roundels and floor badges.
- **Do** pair every status colour with a number or a word.
- **Do** keep tap targets at 44px and text at WCAG AA in both themes, and keep content visible when motion is reduced.
- **Do** self-host every font; keep AEON magenta at #B51783 and #8E1066.

### Don't:
- **Don't** add a third accent hue, gradient pills, or pink-tinted panels.
- **Don't** bring back progress rings, icon tiles, emoji, or rounded floating cards with drop shadows.
- **Don't** use uppercase tracked kickers or eyebrows above headings.
- **Don't** use more than one solid magenta field per page.
- **Don't** set long running text in Overpass, or signs and numbers in Inter.
- **Don't** use status green, amber or red as decoration.
- **Don't** translate store names or load fonts, icons or CSS from runtime CDNs.
