---
name: Minyoung (Kevin) Baek
description: Bilingual personal homepage for a computational social science researcher and ML engineer.
colors:
  paper: "#ffffff"
  surface: "#f7f8fa"
  ink: "#111827"
  text: "#374151"
  muted: "#6b7280"
  hairline: "#e5e7eb"
  hairline-strong: "#d1d5db"
  signal-blue: "#2563eb"
  signal-blue-deep: "#1d4ed8"
  night-paper: "#0b0d12"
  night-surface: "#12151c"
  night-ink: "#eef0f4"
  night-text: "#c4c9d2"
  night-muted: "#8d94a1"
  night-hairline: "#20242e"
  night-hairline-strong: "#2d3240"
  night-blue: "#7ea6ff"
  night-blue-light: "#a5c0ff"
typography:
  display:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Segoe UI, Roboto, Noto Sans KR, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  display-statement:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "clamp(1.25rem, 2.4vw, 1.625rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  headline-close:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "clamp(1.625rem, 3.4vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  title-lg:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  lead-sm:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "tnum"
  caption:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
  micro:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  pill: "999px"
  circle: "50%"
  card: "14px"
  soft: "8px"
  focus: "4px"
spacing:
  gutter: "1.5rem"
  gutter-wide: "3rem"
  bar-height: "4.5rem"
  content: "960px"
  rail-column: "13.5rem"
  card-padding: "1.75rem"
  section: "5rem"
  section-wide: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.35rem"
  button-lg:
    padding: "0.9rem 1.8rem"
    typography: "{typography.body}"
  icon-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    rounded: "{rounded.circle}"
    size: "2.25rem"
  lang-option:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.75rem"
  lang-option-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.soft}"
    height: "3rem"
    padding: "0 1.25rem"
  tab-active:
    textColor: "{colors.ink}"
  tag:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.micro}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.65rem"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.8rem"
  project-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "1.75rem"
---

# Design System: Minyoung (Kevin) Baek

## Overview

**Creative North Star: "The Quiet Front Page"**

A personal homepage in the category's canonical shape, finished carefully: the name owns the first screen, then the work arrives in plain sections on a white page. Everything is ink and cool gray; a single blue appears only where something has been achieved or can be acted on. The system is calm, legible in English and Korean alike, and equally finished in light and dark.

Density is low and rhythmic. One content column (960px) carries the page; a fixed top bar and, on wide screens, a left social rail frame it without competing. Depth is almost absent at rest: hairline borders and one faint tinted surface separate things, and a soft shadow appears only as a response to hover.

**Key Characteristics:**
- White paper, near-black ink, cool grays; one blue held in reserve.
- Pretendard for both languages, one family across every role, tabular figures for dates and metrics.
- Full-height front page with the name at display size.
- Hairlines and pills; 14px cards, no shadows at rest.
- Motion is short and decelerating (one expo-out curve), and collapses under reduced motion.

## Colors

A neutral ink-and-gray palette with one restrained blue; dark mode is a full parallel set, not an inversion.

### Primary
- **Signal Blue** (signal-blue): the active research tab indicator, the focus outline, primary-button hover fill, social-rail and email-link hover. In dark mode it becomes Night Blue (night-blue).
- **Signal Blue Deep** (signal-blue-deep): the text color of measured results ("1st Place", "+4%p accuracy") in light mode, deep enough to pass contrast at small sizes. In dark mode results use Night Blue; Night Blue Light (night-blue-light) is the dark counterpart of this role.

### Neutral
- **Paper** (paper) / **Night Paper** (night-paper): page background, top bar base (86% mixed with transparency under blur).
- **Surface** (surface) / **Night Surface** (night-surface): project cards, tag fill, tab hover wash, portrait placeholder.
- **Ink** (ink) / **Night Ink** (night-ink): headings, brand, primary button fill, active language option, active tab label.
- **Text** (text) / **Night Text** (night-text): body copy.
- **Muted** (muted) / **Night Muted** (night-muted): hero statement line, nav links, metadata, dates, inactive tabs and language option, footer.
- **Hairline** (hairline) / **Night Hairline** (night-hairline): borders of cards, chips, tag insets, tab rail, section-title rule, scrolled top bar.
- **Hairline Strong** (hairline-strong) / **Night Hairline Strong** (night-hairline-strong): outline buttons, hovered cards, social-rail stem, underline color of the email link.

### Named Rules
**The Earned Blue Rule.** Blue marks results, the active tab indicator, focus, and hover on links and buttons. Nothing else is blue at rest: not headings, not tags, not section rules.

**The Parallel Night Rule.** Every light token has a hand-picked dark twin; dark mode swaps the set via `data-theme="dark"`, never by filter or inversion.

## Typography

**Display Font:** Pretendard Variable (with Pretendard, system UI, Apple SD Gothic Neo, Noto Sans KR fallbacks)
**Body Font:** the same family
**Label/Mono Font:** none distinct; figures use `font-variant-numeric: tabular-nums`.

**Character:** One neutral grotesque carries both scripts, so English and Korean pages share a single voice. Hierarchy comes from size, weight 700 versus 400/500/600, and tight negative tracking on large sizes.

### Hierarchy
- **Display** (700, clamp(2.25rem, 6vw, 4rem), 1.02, -0.04em; -0.03em in Korean): the name on the front page only.
- **Hero Sub** (600, clamp(1.25rem, 2.4vw, 1.625rem), 1.4, ink): the one statement line beneath the name, and the Korean 입니다 suffix (in muted). The front page holds exactly three levels (display name, hero sub, muted lead) in two tones (ink, muted).
- **Headline Close** (700, clamp(2.25rem, 6vw, 3.5rem), 1.1): the contact close title.
- **Headline** (700, clamp(1.625rem, 3.4vw, 2rem), 1.2): section titles, followed by a hairline rule.
- **Title** (700; 1.25rem research panel, 1.1875rem project card, 1.125rem education entry; 1.35–1.4): entry headings, balanced wrapping.
- **Lead** (400, 1.0625rem, muted on the front page; 1.0625rem contact lead; 1.75): introductory paragraphs, max 36rem / 30rem.
- **Body** (400, 1rem, 1.7): prose, max 38rem; 0.9375rem for card descriptions, buttons, subheads, skill labels, footer email.
- **Label** (500–600, 0.875rem): nav links, tabs, metadata, chips, result rows.
- **Caption** (600, 0.8125rem): language switch options and footer.
- **Micro** (600, 0.75rem, 1.5): tag chips only.

### Named Rules
**The One Family Rule.** Pretendard for every role in both languages; no second display face.

**The Figures Line Up Rule.** Dates, metrics and result figures use tabular numerals.

## Layout

A single centered column, max 960px plus gutters (1.5rem, 3rem from 768px). A fixed top bar (4.5rem) holds the name, section links, Résumé button, language switch and theme toggle; it gains a hairline once scrolled, slides away on scroll down past 120px, returns on scroll up or keyboard focus. Anchor scrolling is offset by the bar height.

The front page is full height (100svh), content vertically centered. Sections are padded 5rem (7rem from 768px). About splits 3fr/2fr from 768px with the portrait at most 300px wide. Research, Skills and Education share a 13.5rem left label column from 640px. Project cards go two-up from 700px. The contact close is centered, max 36rem.

Breakpoints: 420px (compact bar), 640px (label column, vertical tabs), 700px (two-up cards), 768px (wide gutter, larger section padding, About split), 900px (inline nav; below it a drop-down menu panel), 1200px (left social rail, fixed at 2.5rem with a 6rem vertical hairline stem).

## Elevation & Depth

Flat by default. Separation comes from hairline borders and the faint Surface tint. The one shadow is soft and diffuse and appears only on hover over a project card and under the open mobile menu panel. The top bar uses a translucent background with backdrop blur rather than a shadow.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 10px 30px -12px rgba(17, 24, 39, 0.18), 0 2px 6px -2px rgba(17, 24, 39, 0.06)`; dark: `0 10px 30px -12px rgba(0, 0, 0, 0.6), 0 2px 6px -2px rgba(0, 0, 0, 0.4)`): hovered project card (with a 4px rise), open mobile menu.

### Named Rules
**The Lift On Response Rule.** Nothing casts a shadow at rest; a shadow answers a pointer or an open panel.

## Shapes

Pills (999px) for every interactive capsule: buttons, the language switch and its options, chips and tags. Circles (50%) for icon buttons. Soft 14px corners for content containers (project cards, the portrait). 8px for the vertical tab hover wash (right side only) and the skip link. 4px on the focus outline. Lines are 1px hairlines; the active-tab indicator is a 2px bar.

## Components

### Buttons
Calm, ink-first capsules.
- **Shape:** full pill (999px).
- **Primary:** Ink fill, Paper text, 600 weight, 0.9375rem, padding 0.7rem 1.35rem.
- **Hover / Focus:** primary fills Signal Blue with white text (Night Paper text in dark); all buttons rise 1px; focus is a 2px blue outline at 3px offset.
- **Outline:** transparent with Hairline Strong border and Ink text; border turns Ink on hover. Used for Résumé.
- **Large:** 0.9rem 1.8rem padding, 1rem text, on the front page.
- **Icon button:** 2.25rem circle, hairline border, Muted icon (18px stroke icon) turning Ink on hover. Theme toggle and menu toggle.

### Language Switch
A two-option segmented control (EN | 한국어), both options always visible: a pill track with a hairline border and 3px inset; the active option is filled Ink with Paper text; the inactive option is Muted, Ink on hover. No sliding thumb. Switching cross-fades the page via a 0.32s view transition.

### Chips
- **Tags:** Surface fill, 1px inset hairline, Text color, 0.75rem/600, pill. Neutral always; used for topics and skills.
- **Interest chips:** transparent with a hairline border, 0.875rem, pill. Used in About.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** Surface.
- **Shadow Strategy:** Lift on hover only (pointer devices), with a 4px rise and Hairline Strong border.
- **Border:** 1px Hairline.
- **Internal Padding:** 1.75rem.
- **Anatomy:** result row first (blue result left, muted date right), title, description, tags pinned to the bottom, then an optional link row (hairline above, muted GitHub icon link that turns blue on hover). A link with an empty href is a slot and is hidden; the row hides when every link in it is empty.
- **Korean name suffix:** on the Korean front page the name is followed by 입니다 at the Hero Sub size, weight 600, muted colour, so the name keeps the emphasis.

### Navigation
- **Desktop (≥900px):** inline Muted 0.875rem/500 links turning Ink on hover, then an outline Résumé button.
- **Mobile:** menu toggle opens a full-width Paper panel under the bar with 1.125rem/600 links, hairline bottom and Lift shadow. The language switch stays in the bar at every width.
- **Social rail (≥1200px):** stacked Muted stroke icons over a hairline stem; hover turns Signal Blue and rises 2px.

### Research Tabs (Signature Component)
WAI-ARIA tabs. Below 640px: two equal horizontal tabs over a bottom hairline with a 2px blue indicator sliding along it. From 640px: a vertical 13.5rem list on a left hairline, each tab 3rem tall, with the 2px blue indicator sliding vertically (0.4s expo-out). Inactive tabs are Muted; hover adds a Surface wash; the selected tab is Ink.

### Section Title
Headline text followed by a hairline rule that grows up to 18rem. No numbering, no label above it.

## Do's and Don'ts

### Do:
- **Do** keep blue for results, the active tab indicator, focus, and link/button hover.
- **Do** use Pretendard for both languages and tabular numerals for dates and metrics.
- **Do** separate with 1px hairlines and the Surface tint; reserve the Lift shadow for hover and open panels.
- **Do** use pills (999px) for buttons, switches and chips, 14px for cards, 50% for icon buttons.
- **Do** use the shared expo-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`) for movement, and honor reduced motion.
- **Do** give every light token its dark twin.

### Don't:
- **Don't** color tags, headings or section rules blue.
- **Don't** put shadows on cards at rest.
- **Don't** number section headings or put an eyebrow label above them.
- **Don't** add a second typeface for display.
- **Don't** hide the language switch behind the mobile menu.
