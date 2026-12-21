---
version: alpha
name: AEON Mall BSD City
description: The page is the atrium's central void. Full-bleed mall photography, magenta banners hanging through porcelain space, Big Shoulders poster caps at extreme scale, live figures in magenta.
colors:
  primary: "#B51783"
  primary-deep: "#8E1066"
  on-primary: "#FFFFFF"
  pink-on-photo: "#F9A8D4"
  ink: "#111827"
  muted: "#5F6570"
  background: "#F7F6F8"
  surface: "#FFFFFF"
  field: "#FFFFFF"
  line: "#E2E4E9"
  line-strong: "#CDD1D8"
  field-line: "#7E8794"
  void: "#120A10"
  board: "#14171F"
  board-raised: "#1F2330"
  on-board: "#FFFFFF"
  on-board-muted: "#B9BFCB"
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
  poster-hero:
    fontFamily: Big Shoulders Display
    fontSize: 13.5rem
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: -0.005em
  poster:
    fontFamily: Big Shoulders Display
    fontSize: 7.25rem
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: 0em
  poster-numeral:
    fontFamily: Big Shoulders Display
    fontSize: 16.25rem
    fontWeight: 900
    lineHeight: 1
    letterSpacing: -0.01em
  poster-marquee:
    fontFamily: Big Shoulders Display
    fontSize: 10.5rem
    fontWeight: 900
    lineHeight: 0.95
  greeting:
    fontFamily: Overpass
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.25
  headline:
    fontFamily: Overpass
    fontSize: 1.875rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.01em
  title:
    fontFamily: Overpass
    fontSize: 1.25rem
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: -0.01em
  figure:
    fontFamily: Overpass
    fontSize: 2.5rem
    fontWeight: 800
    lineHeight: 1
    fontFeature: '"tnum" 1'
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
    fontSize: 0.875rem
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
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
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.32em
rounded:
  none: 0px
  xs: 2px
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
  gutter-min: 20px
  gutter-max: 88px
  tap: 44px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  atrium-hero:
    backgroundColor: "{colors.void}"
    textColor: "{colors.on-primary}"
    typography: "{typography.poster-hero}"
  header-over-photo:
    backgroundColor: "{colors.void}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
  header-brand-over-photo:
    backgroundColor: "{colors.void}"
    textColor: "{colors.pink-on-photo}"
  hanging-banner:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.sign-jp}"
    width: 104px
    height: 640px
  banner-disc:
    backgroundColor: "{colors.on-primary}"
    textColor: "{colors.primary-deep}"
    rounded: "{rounded.full}"
  hero-search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xs}"
    height: 56px
    width: 600px
  hero-search-go:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
    size: 52px
  hero-search-go-hover:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
  hero-chip:
    backgroundColor: "{colors.void}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 8px 14px
    height: 40px
  hero-chip-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  status-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 6px 10px
  section-poster:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.poster}"
  section-poster-jp:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    typography: "{typography.sign-jp}"
  floor-numeral:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    typography: "{typography.poster-numeral}"
  floor-figure:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    typography: "{typography.figure}"
  live-figure:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.number}"
  progress-rail:
    backgroundColor: "{colors.line}"
    textColor: "{colors.primary}"
    height: 2px
  gallery-pane:
    backgroundColor: "{colors.void}"
    textColor: "{colors.on-primary}"
    typography: "{typography.poster}"
    width: 640px
  gallery-count:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 4px 9px
  brand-marquee:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.poster-marquee}"
  brand-marquee-hover:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
  plan-field:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.poster}"
    padding: 0 88px 96px
  plan-field-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    height: 52px
    padding: 0 26px
  plan-field-button-hover:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
  visit-row:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted}"
    typography: "{typography.body}"
    padding: 20px 0
  visit-row-title:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  footer-wordmark:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.poster-hero}"
  page-hero:
    backgroundColor: "{colors.void}"
    textColor: "{colors.on-primary}"
    typography: "{typography.poster}"
    rounded: "{rounded.xs}"
  header-board:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  nav-tab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 10px 16px
  nav-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  departure-board:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.number}"
    rounded: "{rounded.md}"
    padding: 18px
  board-caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
  sign-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.md}"
    padding: 20px
  sign-board-caption:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board-muted}"
    typography: "{typography.caption}"
  board-inset-plate:
    backgroundColor: "{colors.board-raised}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.sm}"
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
  dark-page:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.ink}"
  dark-floor-numeral:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.primary-text}"
    typography: "{typography.poster-numeral}"
  dark-section-poster-jp:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.primary-text}"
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
  dark-rule-hairline:
    backgroundColor: "{colors.dark.line}"
    textColor: "{colors.dark.ink}"
    height: 1px
  dark-rule-strong:
    backgroundColor: "{colors.dark.line-strong}"
    textColor: "{colors.dark.ink}"
    height: 1px
  dark-sign-board:
    backgroundColor: "{colors.dark.board}"
    textColor: "{colors.on-board}"
  dark-board-inset-plate:
    backgroundColor: "{colors.dark.board-raised}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.sm}"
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

**Creative North Star: "The Atrium"**

The page is the mall's central void. You arrive under the lanterns in a full-bleed photograph, then descend floor by floor while magenta campaign banners hang through the space, sweep sideways through what there is to do, watch the brands slide past in giant type, and leave with directions. Each scene moves in its own way: the hero cuts between photographs with hard wipes, the floors pin and count down, the gallery travels sideways, the brands drift with the scroll, the plan field opens from an inset, and the visit photograph unmasks. Between the scenes lies a porcelain-white ground with ink type. Take the content away and the world is still recognisable: real mall photography, one hanging magenta banner, and condensed civic poster caps big enough to cross the edge of the picture.

Identity rests on photography, porcelain, ink and AEON magenta. Magenta is fabric: the tall vertical banner hanging from the top of the hero, the full-bleed plan field, the closing wordmark. It is also the one colour of live information, so every live figure (free parking spaces, stores per floor, gallery counts) is set in it. Inner views (parking, report, directory, map, account) are operate mode. They keep their ruled lists, route-line roundels and service-status chips, now set in the same type, and their page heroes cut in with the same wipe.

This world replaces round 1's "station wayfinding" skin, which boxed a dashboard in one container. ATRIUM rejects the boxed container, the card grid, captioned photographs inside panels, dissolves, rounded cards and gradient chrome.

**Key Characteristics:**
- Full-bleed real photography as the stage (100svh hero, gallery panes, the visit facade), under a dark aubergine veil where type sits on it.
- One hanging magenta banner with vertical いらっしゃいませ and a white seasonal disc; one full magenta field per page (the plan prompt).
- Big Shoulders Display 900 poster caps at extreme scale: the hero title (an outlined second line), section posters, a stroked floor numeral, the brand marquee and the footer wordmark.
- Overpass for labels and figures, Inter for text, vertical Japanese beside every section poster.
- Hard clip-path wipes and reveals on one cut curve; no dissolves, no blur.
- 2px corners in the atrium layer; square-ended rails; no cards.
- Reduced motion gets the same scenes as a calm, complete, static page.

## Colors

Photography supplies the colour; the system adds porcelain, ink and one saturated note of AEON magenta at a time.

### Primary
- **AEON Magenta** (#B51783): hanging fabric and live signal. The hero banner, the plan field, the closing wordmark, the hero search's go button, stroked floor numerals, progress rails, the square marker between brand names, vertical Japanese beside section posters, active nav, primary buttons and links on light ground. Filled magenta stays #B51783 in dark mode so white lettering on it passes.
- **Magenta Deep** (#8E1066): hover and pressed state of filled magenta, the text of the white button inside the plan field, and the glyph in the banner's white disc.
- **Pink on Photo** (#F9A8D4): the brand word in the header while it floats transparent over the hero photograph.

### Neutral
- **Porcelain** (#F7F6F8): the light page ground between scenes. **Surface** (#FFFFFF): panels, fields, the search bar, the departure board in light mode.
- **Ink** (#111827) and **Muted** (#5F6570): text on porcelain. Muted carries descriptions, store counts and visit-row text.
- **Atrium Void** (#120A10): the backing under every photograph before it loads, and the base of the hero veil (rgba(14,8,14) at .86 at the foot, .28 mid-height, .42 at the top).
- **Line** (#E2E4E9) and **Line Strong** (#CDD1D8): hairline rules, empty progress rails and the hover-dimmed brand names. **Field Line** (#7E8794) is the input border only.
- **Signboard Ink** (#14171F), **Board Raised** (#1F2330), **On Board** (#FFFFFF), **On Board Muted** (#B9BFCB): operate-mode boards (dark-mode header and footer, visit help on inner views, level plates) and the plan-field button's hover.

### Status
- **Signals on board:** ok (#3DD68C), warn (#FFC24B), bad (#FF7B7B) for status dots and level numbers on ink.
- **Chips on light ground:** plenty (#047857 on #ECFDF5), filling (#8A5300 on #FDF1DC), almost full (#B3400B on #FCEBE2), full (#C01F2F on #FBE9EA), info (#1F5FBF on #E8EFFA).
- **Map categories:** anchor #F2B8D2, fashion #8FC99A, goods #7FBFE3, food #F2A65A, service #B39DDB, play #E56AA3, parking #1F5FBF on #FFFFFF with #E5E5E5 empty units. They live only inside the floor map and its legend.

### Dark
Dark mode turns the porcelain into night (#0B0E15), panels to #151A24 and fields to #10141C, and drops boards to #05070B (raised #121620). Text goes to #F9FAFB and #A1A9B6. Magenta as text, strokes and live figures lightens to #F472B6; filled magenta (banner, plan field, buttons) stays #B51783 and hovers to #C81E92. Status text lightens to #4ADE80, #F5B041, #FB923C, #FF7A85 and #9DC1FF on 14% tints.

### Named Rules
**The Hanging Fabric Rule.** Magenta appears as fabric: a vertical banner, a full-bleed field or giant lettering. A scene carries one saturated magenta note at a time, and a page carries one full magenta field (the plan prompt).

**The Live Figure Rule.** On the home page, live numbers (free spaces, per-building counts, stores per floor, gallery counts) are set in magenta and nothing else is a figure in that colour. Green, amber and red stay as status dots and chips, always next to a count or a word.

**The No Third Hue Rule.** Only magenta carries identity. No second accent, no gradients on controls, no pink-tinted panels.

## Typography

**Poster Font:** Big Shoulders Display (self-hosted, fonts/big-shoulders-display-latin and -latin-ext, weights 100 to 900, used at 900), exposed as `--f-poster` and falling back to the sign font. Condensed civic poster caps, always uppercase, always huge.
**Sign Font:** Overpass (self-hosted, weights 400 to 900), exposed as `--f-sign`, falling back to the Japanese system sans. Labels, buttons, chips, nav, counters and every live figure.
**Body Font:** Inter (self-hosted, fonts/inter.woff2) with cv11 and ss01. Running text, descriptions, fields.
**Japanese:** Hiragino Sans, BIZ UDPGothic, Meiryo, Yu Gothic, Noto Sans JP (system stack, not downloaded).

### Hierarchy
- **Poster hero** (Big Shoulders 900, min(15.5vw, 23svh) on desktop and min(21vw, 13svh) on phones, line-height .8, -0.005em, uppercase): "AEON MALL / BSD CITY". The second line is outlined (transparent fill, white stroke at max(2px, .012em)). Letters rise one by one. The footer wordmark repeats it at 12.6vw in magenta.
- **Poster** (Big Shoulders 900, clamp 46px to 116px, line-height .86, uppercase): section posters, gallery pane titles (clamp 52px to 108px, .82), the plan heading (clamp 54px to 148px, .84) and inner page hero titles (clamp 48px to 112px, .85).
- **Poster numeral** (Big Shoulders 900, clamp 150px to 260px, or min(68vh, 30vw) when pinned): the floor counter GF, 1F, 2F, 3F, 3MF, stroked 3 to 4px in magenta with a transparent fill.
- **Poster marquee** (Big Shoulders 900, clamp 64px to 168px, .95): brand names; the reverse row is outlined in ink.
- **Greeting** (Overpass 700, clamp 18px to 24px, 1.25, max 34ch): the hero greeting; its second half drops to white at 78%.
- **Figure** (Overpass 800, 40px, tabular): store counts per category on the floor scene, under a 2px ink rule. **Number** (Overpass 800, 48 to 64px, tabular) and **Number small** (18 to 22px) on parking boards.
- **Headline** (Overpass 800, clamp 22px to 30px) and **Title** (Overpass 800, 16 to 20px): operate-mode section signs, panel headings, visit-row headings.
- **Label** (Overpass 700, 13 to 15px): buttons, chips, nav, the shot counter, pane counts.
- **Body** (Inter 400, 16px, 1.6) and **Body small** (Inter 400, 14px). **Caption** (Inter 600, 12px, muted).
- **Sign JP** (700, 13px, 0.32em, vertical-rl): the Japanese line standing beside each section poster in magenta. Hidden when the page language is Japanese.

### Named Rules
**The Type Through the Photograph Rule.** One poster title per scene is large enough to cross its picture's edge: the hero title over the atrium, the gallery title split across the image foot (white on the photo, ink below).

**The Tabular Figures Rule.** Every live count is Overpass with tabular figures, so numbers do not wobble when they update.

**The Plain Label Rule.** Small labels above or beside headings are plain sentence-case text. The vertical Japanese line is the only companion a poster gets; no uppercase tracked kickers.

## Layout

- **Edge to edge.** The home page has no container: `main` loses its max width and padding, and scenes run full bleed. Text aligns to a fluid gutter (`--gut`, clamp 20px to 88px, 5vw).
- **Hero:** 100svh (min 620px desktop, 600px phone). Content sits bottom-left; the banner hangs at the top right (right gutter plus 240px on desktop, 16px on phones); the shot counter and pause control sit bottom-left on desktop and under the header on phones. The live parking board overlaps the hero's lower edge on desktop (min(440px, 34vw), lifted 190px) and follows directly on phones (lifted 28px).
- **Floors:** desktop pins a 100vh stage for 100vh + 4 × 75vh of scroll; two columns (1.05fr / 1fr, 4vw gap), the numeral left, the floor tools right (max 600px), a 2px shaft rail at the right edge. Phones stack the numeral above the tools.
- **Gallery:** desktop pins the track and turns vertical scroll into sideways travel, with a 2px progress rail beneath; panes are min(42vw, 640px) wide and 60vh tall, every fourth one narrower, every third one dropped 9vh. Phones get a native scroll-snapping strip (panes 80 to 84vw).
- **Plan:** a magenta field at least 84svh tall. **Visit:** the facade image sticks beside the rows on desktop (1.1fr / 1fr, 5vw gap) and stacks on phones.
- **Pinning only when it fits:** pinned scenes need at least 900px width and 620px height; otherwise the same scenes flow.
- **Operate views** keep content up to 1180px, a bottom tab bar on phones, header nav from 900px, and 44px minimum targets.
- Spacing uses a 4px base: 4, 8, 16, 24, 32, 48, 64, 96. Scenes are separated by viewport-relative padding (4 to 14vh).
- Breakpoints observed: 480px, 900px, and height queries at 760px and 900px.

## Elevation & Depth

Depth comes from layered speeds rather than shadows. The hero photograph moves slower than the page (pushed down 24vh over the hero), the title rises faster (16vh) and fades, the banner climbs 28vh, and on desktop pointers the stage drifts up to 22px against the cursor. Surfaces otherwise stay flat.

**Shadow Vocabulary**
- `0 24px 60px -30px rgba(20,12,24,.45)`: the live parking board where it overlaps the hero.
- `0 18px 40px -22px rgba(0,0,0,.6)`: the hero search bar over the photograph.
- `0 10px 24px -12px rgba(20,23,31,.35)`: the floating chat button (hidden while the header is transparent over the hero).
- `0 1px 0 rgba(20,23,31,.04)`: operate-mode panels, at most.

**The Layered Speeds Rule.** Show depth by moving planes at different rates, not by lifting cards. A shadow is allowed only where a surface overlaps a photograph.

## Shapes

- **Hard edges.** Atrium elements use 2px corners (search bar, go button, chips, status pill, pane counts, plan button, page heroes); floor-scene chips are square (0). Operate controls keep 4px and panels and boards 6px.
- **The banner:** a vertical rectangle whose foot is cut into a swallowtail (clip-path polygon, 34px notch).
- **Clip-path wipes** (`--x-cut`): photographs enter from the right (inset 0 0 0 100%), gallery images rise from the bottom, section posters unmask from the top, page changes cut up from below (down from above going back). The plan field opens from a 12% by 9% inset and the visit photograph from 16% by 12%.
- **Rails:** 2px square-ended progress rails (floor shaft, gallery) fill in magenta over Line.
- **Circles** only for the banner disc, the pause control, stop roundels, and floor badges.
- **Markers:** a square magenta block (0.16em) follows each brand name in the marquee.

## Components

### Atrium hero
Four real photographs on the void, cut by a hard wipe every 6.2s (1.15s on `--x-cut`) while each pushes in from 1.14 to 1.02 over 7.4s. The header floats transparent over it (white type, pink brand word, outlined utility buttons, a 3px white indicator under the active tab) and turns solid once the hero has scrolled past. Above the title sit a white status pill (open or closed with its hours), the shot counter "01 / 04" with the shot name, and a round pause control. The title letters rise in sequence (38ms apart), then the greeting, the search bar and the quick chips follow. A vertical scroll cue with a running 1px line sits bottom right on desktop.

### Hanging banner
A magenta fabric strip (58 to 104px wide, up to 640px tall) that drops in from the top (1.4s), carrying vertical いらっしゃいませ in white and a white disc with a seasonal kanji in Magenta Deep. It climbs with the scroll.

### Hero search and chips
White bar with 2px corners and 5px padding, 16px input text, a grey search icon and mic, and a 52px magenta go button (hover Magenta Deep). Quick chips are glass outlines (white at 10% fill, 45% border, white Overpass 700 14px, 40px tall) that turn solid white with ink text on hover. On phones they scroll in one row.

### Live parking board
The departure board (white surface with a 4px magenta top rule in light mode, ink board in dark mode). On the home page its live figures are magenta. It rises in once (40px, 1s).

### Section poster
A Big Shoulders poster title with the vertical Japanese line beside it in magenta, aligned to the bottom. Each poster unmasks from the top once as it enters (1s, `--x-cut`).

### Floor descent
A stroked magenta numeral reel (GF to 3MF) beside the floor tools. When pinned, scroll progress picks the floor, the reel slides one floor per step with a slight drift, the shaft rail fills, and the floor panel re-renders with a staggered rise. Floor buttons are 2px plates; clicking one scrolls to that floor. Category counts are 40px magenta figures under a 2px ink rule with a muted label beneath; the panel loses its box and sits on porcelain.

### Gallery panes
Full-bleed image panes with a white count plate (top left), a Big Shoulders title split across the image foot, a muted description and a magenta Japanese line. The image unmasks upwards on entry, parallaxes against the travel and scales to 1.08 on hover. A ruled list pane (popular cravings, white with a Line border) and a white map pane sit in the same track.

### Brand marquee
Two rows of brand names in giant poster caps moving in opposite directions, driven by drift plus scroll velocity. The reverse row is outlined in ink. Hovering a row dims its names to Line Strong; the hovered name turns magenta and shows its floor and category beneath (always shown on touch).

### Plan field
The page's one magenta field, opening from an inset as it enters, with a ghost poster line in white at 14% sliding across it. Poster heading in white, Inter lead in white at 90%, and a white button with Magenta Deep text (52px, 2px corners) that becomes an ink plate on hover.

### Visit
A sticky facade photograph that unmasks and settles from 1.18 to 1, beside ruled rows: Overpass 800 20px headings with magenta stroke icons, muted Inter 16px text, magenta links. Rows slide in from the right once.

### Page heroes and transitions
Inner page heroes wipe in from the right (1s) with a poster title lifting after. View changes use a magenta-world cut: the old page dims and lifts 2vh, the new one wipes up from the bottom (from the top going back).

### Operate-mode components
- **Buttons:** primary is magenta fill, white Overpass 700, 4px corners, 44px tall, 24px side padding, hover Magenta Deep, active nudges down 1px, focus a 2px magenta outline. Secondary is white with a 1px Line Strong border; the border turns ink on hover.
- **Links:** Overpass 700 in magenta, no underline at rest; a 2px underline grows from the left on hover (350ms).
- **Chips and badges:** white plates with a 1px Line Strong border, Overpass 700 14px; selected chips fill magenta. Floor codes in lists are pill badges with a 2px magenta ring. Status chips use the light status pairs.
- **Route line and stop roundels:** floors and parking levels as stops on a 4px magenta line; white roundels with a 3px magenta ring, selected roundels fill magenta. Level rows hold ink level plates coloured by signal.
- **Ruled lists:** store rows, occasions and cravings divide with 1px hairlines under a 1px or 3px ink rule; rows take a surface background on hover.
- **Inputs:** white, 4px corners, 1px Field Line border, 16px text, 2px magenta focus outline.
- **Panels:** white, 1px Line border, 6px corners, 18px padding, no shadow.

## Do's and Don'ts

### Do:
- **Do** stage the home page on full-bleed real mall photography, with the atrium void (#120A10) behind every image.
- **Do** hang magenta as fabric (#B51783): one vertical banner in the hero and one full field per page.
- **Do** set titles in Big Shoulders Display 900 uppercase at poster scale, and pair each section poster with a vertical Japanese line in magenta.
- **Do** set every live figure in Overpass 800 with tabular figures, in magenta on the home page.
- **Do** cut between images and reveal scenes with hard clip-path wipes on `--x-cut` (cubic-bezier(.77,0,.18,1)) and settle with `--x-ease` (cubic-bezier(.16,1,.3,1)).
- **Do** give each scene its own motion (wipe cuts, pinned descent, sideways travel, velocity marquee, inset field, unmask) and pin only at 900px by 620px and up.
- **Do** give reduced motion the same scenes as a static, complete page: no push-in, no lettering, no pinning, every element visible.
- **Do** keep tap targets at 44px, text at WCAG AA in both themes, and a pause control on the hero sequence.
- **Do** self-host every font and keep AEON magenta at #B51783 and #8E1066.

### Don't:
- **Don't** box the home page in a container, or bring back card grids, captioned photos inside panels or rounded floating cards.
- **Don't** dissolve or blur between images; cut.
- **Don't** add a second accent hue, gradient chrome, or pink-tinted panels.
- **Don't** put more than one full magenta field on a page or colour non-live text as a magenta figure.
- **Don't** use uppercase tracked kickers or eyebrows above headings.
- **Don't** set running text in Big Shoulders or Overpass, or figures in Inter.
- **Don't** use status green, amber or red as decoration.
- **Don't** translate store names, or load fonts, icons or CSS from runtime CDNs.
