---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/about.astro","src/pages/now.astro","src/pages/cv.astro","src/views/About.astro","src/views/Now.astro"]
---

# Surface brief: personal site, stage 1 (home, sobre-mi, ahora, cv)

Mode: Persuade on home; Read on sobre-mi, ahora and cv, inside the same world.
Audience/job: companies, recruiters and peers understand who Facundo is and contact him without friction.
Primary action: copy the email (with mailto fallback). LinkedIn, GitHub and X sit next to it.
Constraints: bilingual (EN at the root, ES under /es/); light and dark themes that follow the system, with a toggle; static Astro build on Cloudflare.
Memorable moment: the career commit graph, whose HEAD is the AI-first team at Globant.
Unresolved: certification verification links; /ahora entries beyond the AI-first transformation and Claude; a better photo.

## Direction contract

THESIS: The career reads as a git repository. One main branch of leadership has cloud and AI branches merging into it, and HEAD is the AI-first team. It refuses the standard portfolio's photo-headline-cards hero and terminal costume; it is an editorial document drawn in the language of version control.

OWN-WORLD: Cool paper ground (#F6F8FA) with near-black ink (#0D1117), mirrored in dark mode as ink on paper inverted. Branch colours are law: leadership blue (#3B5BDB) for main, cloud orange (#F08C00), AI green (#12B886). Nothing else uses them. The display face is an expanded heavy grotesque (Archivo with its width axis). Hashes, dates and data are mono (Martian Mono), never prose. Rules are 1px ink lines and corners are square. No cards and no shadows.

STORY: Visitors read the statement, see twenty years compressed into a graph that ends at the AI-first team, copy the email, and go deeper into sobre-mi, ahora or cv.

FIRST VIEWPORT: The top bar has the name, a branch-style nav (main · sobre-mi · ahora · cv), the ES/EN switch and the theme switch. The left ~55% holds the statement at 56–72px in heavy expanded grotesque, the role line, then the copy-email button with the links. The right ~42%, full height and bordered on the left, holds the vertical commit graph. Segment length is real duration in years, HEAD sits at top, each commit shows hash, date and message, and the branch legend isolates a branch on click.

FORM: Commit history, 3rd on the ordered list (arXiv paper 1st, RFC 2nd). seed:4498ebe83d9ce354
Raises:
- From chromatophore: type weight follows state.
- From Versailles: main is the single axis.
- From the Japanese grid: dense tabular CV rows.
- From labanotation: length is duration.
- From the detector: selecting a branch isolates it.
- From arcade: colour laws per branch.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
