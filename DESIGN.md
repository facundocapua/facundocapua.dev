---
name: facundocapua.dev
description: A career drawn as a git repository; an editorial document in the language of version control.
colors:
  paper: "#f6f8fa"
  surface: "#ffffff"
  ink: "#0d1117"
  ink-2: "#4a5562"
  rule: "#0d1117"
  rule-soft: "#d0d7de"
  main: "#3b5bdb"
  main-ink: "#3451c7"
  cloud: "#f08c00"
  cloud-ink: "#9a4f00"
  ai: "#12b886"
  ai-ink: "#08714f"
  paper-dark: "#0d1117"
  surface-dark: "#12171f"
  ink-dark: "#e6edf3"
  ink-2-dark: "#9aa5b1"
  rule-soft-dark: "#2b323b"
  main-dark: "#7c93ff"
  main-ink-dark: "#8fa3ff"
  cloud-dark: "#ffa94d"
  cloud-ink-dark: "#ffb466"
  ai-dark: "#3ddba6"
  ai-ink-dark: "#4fe0b0"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(2rem, 1rem + 3vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  display-page:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  display-signoff:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  quote:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    fontVariation: "'wdth' 112"
  subtitle:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    fontVariation: "'wdth' 105"
  lede:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.38
    fontVariation: "'wdth' 105"
  open-item:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.6vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 108"
  body-reading:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
    fontVariation: "'wdth' 100"
  body:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  small:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "'Archivo Variable', 'Archivo', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Martian Mono Variable', ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.3
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 87.5"
  label-nav:
    fontFamily: "'Martian Mono Variable', ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.2
    fontVariation: "'wdth' 87.5"
  label-sm:
    fontFamily: "'Martian Mono Variable', ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.3
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 87.5"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1rem, 4vw, 4rem)"
  section: "clamp(4rem, 9vw, 7rem)"
  page-top: "clamp(3rem, 8vw, 6rem)"
  row: "1rem"
  inset: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.1rem"
  button-primary-hover:
    backgroundColor: "{colors.main}"
    textColor: "{colors.surface}"
  button-primary-copied:
    backgroundColor: "{colors.ai}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.4rem 0.6rem"
  nav-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  branch-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.6rem"
  branch-chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  head-tag:
    backgroundColor: "{colors.ai}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0 0.35rem"
---

# Design System: facundocapua.dev

## Overview

**Creative North Star: "The Annotated Log"**

The site is an editorial document drawn in the language of version control. A cool, near-white paper carries near-black ink; a heavy, expanded grotesque speaks the statements; a narrow mono records the facts (hashes, dates, refs, keys). The one diagram is a vertical commit graph in which segment length is real duration, HEAD sits on top, and three branches each own exactly one colour. Everything else is ink, paper and 1px rules.

Density is editorial, not dashboard: one large statement, generous section gaps, prose held to about 68 characters, data set in dense ruled rows. Hierarchy comes from width and weight on a single variable face rather than from colour, boxes or depth. Interaction is quiet and typographic: hover thickens an underline, firms a border or fills a block in ink.

The world rejects the standard portfolio hero (photo, headline, card grid) and rejects terminal costume. It borrows git's vocabulary, not its green-on-black screen.

**Key Characteristics:**
- Cool paper, near-black ink, mirrored in dark mode.
- Three branch colours (main, cloud, ai), each bound to its branch.
- Archivo Variable at 800 with the width axis opened to 105–118% for display; Martian Mono at 87.5% width for data only.
- 1px ink rules for structure, 1px soft rules between rows.
- Square corners everywhere; no cards; no shadows outside the shortcuts popover.

## Colors

A neutral ink-and-paper document with three branch colours that behave like a legend, never like decoration.

### Primary
- **Leadership Blue** (main): the main branch, the spine of the commit graph and the leadership thread. It is also the one interaction accent: focus outline (2px), text selection, caret, the hover fill of solid buttons and the faint tint on a targeted CV row (8% mix). Text-level uses switch to **Leadership Blue Ink** (main-ink).

### Secondary
- **Cloud Orange** (cloud): the cloud/DevOps branch in the graph and its underline in prose. Too light for text on paper; text uses **Cloud Rust** (cloud-ink).

### Tertiary
- **AI Green** (ai): the AI branch, the HEAD tag, and the "copied" confirmation of the email button (the action that lands on HEAD). Text uses **AI Pine** (ai-ink), e.g. the featured project's ref line and the copy status.

### Neutral
- **Cool Paper** (paper): page ground.
- **Clean Sheet** (surface): the commit-graph column and the popover; one step lifted from paper by tone, not by shadow.
- **Repository Ink** (ink): text, structural rules, and solid fills (primary buttons, current nav item, pressed chip, toast).
- **Muted Slate** (ink-2): secondary text, metadata, figcaptions, footnotes.
- **Soft Rule** (rule-soft): hairlines between rows, quiet control borders.

Dark mode inverts paper and ink (paper-dark, ink-dark) and swaps every branch to a lighter tint (main-dark, cloud-dark, ai-dark and their -ink partners) so strokes and text keep contrast on the dark ground. Print forces pure white paper and pure black ink.

### Named Rules
**The Branch Law Rule.** Main, cloud and ai each belong to their branch. Outside the graph they appear only where a branch is named: the "Cómo trabajo" paragraph underlines branch names 3px in their branch colour, and the featured project's ref line (`HEAD -> ai`) is set in AI Pine. Main additionally carries focus, selection and solid-button hover; ai carries the "copied" success state. No other use.

**The Ink Variant Rule.** A branch colour that sets text uses its `-ink` variant; the base value is for strokes, swatches, underlines and fills.

**The Lighter Tints Rule.** In dark mode every branch moves to its lighter tint; never reuse the light-mode branch hex on the dark ground.

## Typography

**Display Font:** Archivo Variable (with Archivo, system-ui, sans-serif)
**Body Font:** Archivo Variable at normal width
**Label/Mono Font:** Martian Mono Variable (with ui-monospace, monospace)

**Character:** One grotesque does all the talking, stretched wide and heavy for statements and held at normal width for reading; a condensed mono sits beside it like a log's metadata column.

### Hierarchy
- **Display** (800, width 118%, line-height 1.02, -0.02em, balanced wrap): the home statement (fluid from 2rem on phones to 3.75rem), page titles on about and now (2.5rem to 4rem; the CV name caps at 4.5rem), and the footer sign-off and 404 (up to 5rem).
- **Headline** (800, width 118%, clamp(2rem, 4vw, 3.25rem)): section titles on home and about.
- **Quote** (700, width 112%, clamp(1.5rem, 3vw, 2.25rem), line-height 1.15): pull quotes inside prose, ruled above in ink.
- **Title** (800, width 112%, 1.5rem): prose and CV section heads; CV role titles step down to 1.125rem at width 105%.
- **Subtitle** (700, width 105%, 1.25rem): the role line and lead sentences.
- **Lede** (500, width 105%, 1.375rem to 1.75rem, line-height 1.38): the opening paragraph of About.
- **Open item** (700, width 108%, 1.375rem to 2rem): each open item in the /now working tree.
- **Body** (400, width 100%, 1.125rem, line-height 1.6): all prose, max 68ch (46–62ch in hero and featured blocks). Long reading pages (About) step up to 1.1875rem at line-height 1.65.
- **Small and caption** (1rem and 0.9375rem): secondary notes, graph and tree captions, CV sub-copy.
- **Label** (Martian Mono, width 87.5%, tabular numerals): 0.8125rem for issuers, dates and status lines; 0.875rem for the nav, language switch and the contact address; 0.75rem for hashes, branch labels, repo links and kbd.

### Named Rules
**The Data-Only Mono Rule.** Mono sets data and machine output (hashes, dates, refs, branch-style nav, keys, status toasts, the 404 git error). It never sets a sentence of prose or a heading.

**The Width Carries Weight Rule.** Emphasis is expressed on the width and weight axes of the one face. A commit message at rest is 500 at 100%; hovered, focused or HEAD it moves to 800 at 110%.

## Layout

A single centred column (`wrap`, max 90rem) with fluid gutters. The home hero is a two-column grid: the statement on the left, the commit graph on the right (minmax(24rem, 40rem)) on a surface panel bordered left by a 1px ink rule; below 64rem it stacks and the rule moves to the top. Sections sit on a fluid rhythm of clamp(4rem, 9vw, 7rem); page tops open with clamp(3rem, 8vw, 6rem). Page heads close with a 1px ink rule. Lists, tables and CV rows are dense ruled rows (1rem to 1.5rem padding, soft hairline below). The CV uses an 11rem date column beside content, collapsing to one column under 48rem. The commit graph swaps to a narrow layout when its container is under 34rem. Breakpoints observed: 40rem, 48rem, 64rem.

## Elevation & Depth

Flat. Depth is tonal: the graph column and the popover sit on Clean Sheet against Cool Paper, and structure comes from rules, not shadows. The only shadow is on the keyboard-shortcuts popover, which floats over the page with a dimmed backdrop.

### Shadow Vocabulary
- **Popover lift** (`box-shadow: 0 1.5rem 3rem -1rem rgb(13 17 23 / 0.35)`): the shortcuts popover only, with a backdrop of `rgb(13 17 23 / 0.35)`.

### Named Rules
**The Rules Not Shadows Rule.** Separate things with a 1px line: ink for structure (header, page heads, table tops, the graph column), soft for rows. No card, panel or button casts a shadow.

## Shapes

Square corners throughout (0px); there is no radius anywhere in the build. Borders are always 1px. The only curves belong to the graph itself: round line caps on 4px branch edges, circular commit nodes with a 3px stroke, dashed 2px edges for branches still open. Portraits are unframed 4:5 crops in grayscale.

## Components

### Buttons
Solid ink blocks that turn blue on hover.
- **Shape:** square (0px), 1px border matching the fill.
- **Primary:** ink fill, paper text, Archivo 700 at width 110%.
- **Hover / Focus:** fill and border move to main with `on-main` text (white in light mode, ink in dark mode, so the hover keeps AA contrast on the lighter dark-mode blue; 180ms, ease-out); focus is the global 2px main outline at 3px offset. On copy success the button fills ai with ink text.
- **Ghost:** transparent with a 1px ink border; hover fills ink.

### Chips
- **Style:** the branch legend in the graph. Mono label, 1px soft border, a 1.1rem × 3px swatch in the branch colour.
- **State:** hover firms the border to ink; pressed (isolating a branch) fills ink with paper text, and every edge, node and commit outside that branch dims to 18% opacity (240ms).

### Navigation
- **Style:** branch-style nav in mono (`main · sobre-mi · ahora`), 0.875rem, padding 0.4rem 0.6rem, transparent 1px border. Hover shows an ink border; the current page is a solid ink block with paper text, like a checked-out branch. The language switch underlines the target locale; the theme toggle is a soft-bordered mono button. Under 40rem the nav wraps to its own scrolling row and the theme label is visually hidden.

### Data rows and tables
- Ink rule on top, soft hairline under each row; names in Archivo 600, issuers and dates in mono ink-2 at 0.8125rem. Under 40rem rows reflow to a two-column grid.

### Commit Graph (signature)
A vertical history: HEAD at the top, segment length proportional to years. Each commit shows a mono meta line (hash · year, ink-2, 0.75rem), an optional HEAD tag (ai fill, ink text, 700), and a message in Archivo 500 that moves to 800/110% with a 2px branch-coloured underline on hover. Thin soft leader lines connect nodes to messages. The legend sits above under a soft rule; a caption sits below.

### Working tree (/now)
The now page continues the commit graph above HEAD. Open items sit on a dashed 2px AI-green line (dashed means still open), each with a hollow 1rem node in its branch colour, a mono branch label with a 3px swatch, and the item in Archivo 700 at width 108%. The line closes on a filled HEAD node that links home, with the same meta line and HEAD tag as the graph.

### Contact icons
The contact row is the copy-email action followed by LinkedIn, GitHub and X as inline SVG icons (`Icon.astro`; brand marks from Simple Icons) in 2.75rem hit areas, ink at rest and main-ink on hover, labels kept for screen readers. The copy action shows the envelope plus the address in mono (0.875rem, soft underline that firms on hover); on success the envelope swaps to a check in AI Pine and a mono status line reads "Email copied: me@facundocapua.dev" (the copied state stays on ai). Below it, the footer carries a bold "Full CV, with PDF download" link on every page except /cv.

### Shortcuts popover and toast
The only floating surfaces. The popover is a surface panel with a 1px ink border, mono keys in 1px ink-bordered kbd boxes, and the Popover lift shadow. The toast is a bottom-centred ink block with paper mono text that rises 1rem into place over 240ms.

## Do's and Don'ts

### Do:
- **Do** use the width axis for display: 118% for statements and section heads, 112% for titles and quotes, 105% for role lines.
- **Do** set every hash, date, ref, key and nav label in Martian Mono at width 87.5% with tabular numerals.
- **Do** separate content with 1px rules: ink for structure, rule-soft between rows.
- **Do** use a branch's `-ink` variant whenever a branch colour sets text, and the lighter tint in dark mode.
- **Do** show hover by thickening an underline (1px to 2px) or firming a border to ink.
- **Do** keep motion on the ease-out curve `cubic-bezier(0.16, 1, 0.3, 1)` at 160–240ms, and honour reduced motion.

### Don't:
- **Don't** use main, cloud or ai for anything that is not their branch, beyond main's interaction role and ai's copied state.
- **Don't** set prose or headings in mono.
- **Don't** round a corner, wrap content in a card, or add a shadow outside the shortcuts popover.
- **Don't** add eyebrows or kickers above headings.
- **Don't** dress the site as a terminal (dark green-on-black screens, prompts as decoration); git is the vocabulary, the document is the form.
