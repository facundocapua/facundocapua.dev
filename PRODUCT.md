# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

facundocapua.dev is Facundo Capua's personal site. It serves three audiences, and none of them takes priority:

- **Companies and recruiters**, who evaluate Facundo for leadership roles and reach out to him.
- **Peers and the developer community**, who arrive from GitHub, X or LinkedIn to follow him or connect.
- **People who already know Facundo**, who use the site as a digital business card to find his links and contact details.

The site does not sell freelance work. Contact stays open to conversations in general, including other companies that may want to approach him. When the audiences pull in different directions, the site presents a balanced professional profile.

## Product Purpose

The site shows who Facundo is (a technology leader who is also a passionate geek), what he has built, and how to reach him. It replaces the original single contact card with a multi-page, bilingual site.

Success means a visitor understands three things and can make contact without friction:

- Facundo leads engineering teams and helps them level up.
- He defines technology for high-quality digital products.
- He never stops learning.

## Positioning

- **Role line:** "Technology leader · martech, cloud & AI".
- **Home statement (Spanish):** "Me apasiona la tecnología, aprender todo el tiempo y ayudar a que los equipos que lidero suban de nivel."
- **Persona:** a geek who is passionate about technology. He has more than 20 years in e-commerce and digital platforms and moves early into new technology: he was building with Magento in Argentina when almost nobody else was, and he is now doing the same with AI. He leads teams so they level up and ship top-tier products. As a leader he stays hands-on, because he likes being close to development and understanding how things work.
- **Current role:** Martech Director at Globant. Globant acquired Omni.Pro, where he was DXP Tech Director (2024–2026) leading an engineering organization of 140+ people. Present this as one continuous role.
- **Emphasis:** leadership, technical definition and the most relevant projects. The site does not show a career timeline.

## Information Architecture

- **URLs:** English is the default language and lives at the root. Spanish lives under `/es/...`. A manual ES/EN switcher sits on every page, `hreflang` tags are included, and there is no automatic language redirect.
- **`/`:** the home statement, the role line, the AI-first transformation as the featured project, and contact.
- **`/sobre-mi`:**
  - Leadership approach.
  - The Magento-to-AI "early adopter" story, told as narrative rather than as a "pioneer" claim.
  - The hands-on note: he likes being in the development work and understanding how things work.
  - Certifications, each with a verification link.
  - The Omni.Pro → Globant continuity.
- **`/ahora`:** a "now" page with what he is learning and working on.
- **`/cv`:**
  - Not linked from the main navigation.
  - Full history designed for print, which produces the downloadable PDF in both languages. This is the single source of truth for the CV.
  - Roles from 2013 onward are detailed. 2007–2013 is summarized.
- **`/proyectos`** (stage 2):
  - The AI-first transformation as the lead case study.
  - Four more cases: leading the Omni.Pro engineering organization, the autoscaling Jenkins CI/CD platform, headless e-commerce, and internal developer tooling.
  - A consulting and digital-transformation block.
- **`/blog`** (stage 3): Markdown posts, an RSS feed per language, tags, reading time, auto-generated OG images, and no comments.
- **Contact:** no form. The footer of every page carries the social links, a copy-email button and a `mailto:` link.

## Capabilities and Constraints

- Built with Astro 5 and Tailwind CSS v4 as a static build, with pnpm as the package manager. Content lives in Markdown/MDX in the repo, managed with typed Astro content collections.
- Hosting is **Cloudflare** (Workers with static assets), which also provides the WAF, the CDN, and **Cloudflare Web Analytics** (cookieless). Vercel is not used.
- Contact channels: email `me@facundocapua.dev`, LinkedIn (`linkedin.com/in/facundocapua`), GitHub (`github.com/facundocapua`) and X (`x.com/facundocapua`). The site never shows his personal Gmail address.
- **Rollout:**
  - **Stage 1:** the redesign, `/`, `/sobre-mi`, `/ahora` and `/cv` with the PDF, in both languages, deployed on Cloudflare.
  - **Stage 2:** `/proyectos`.
  - **Stage 3:** `/blog`.
- The site does not show his location.

## Brand Commitments

- Name: Facundo Capua.
- **Voice:** first person, neutral Spanish with no voseo, so it reads naturally in both Spain and Latin America. It is warm and direct, with no corporate jargon. The English version has equal content. Claude drafts the English copy and Facundo reviews it.
- **Geek personality, kept subtle:** monospace metadata, keyboard shortcuts and one hidden easter egg. No terminal-style interface.
- **Hands-on note (Spanish, confirmed):** "Para mí liderar bien un equipo técnico empieza por entender, de verdad, cómo funcionan las cosas."

## Evidence on Hand

- **CV:** a LinkedIn export (`~/Downloads/Profile.pdf`). It is partly outdated, so apply these corrections:
  - The summary should name Globant as his current employer, not Omni.Pro.
  - The Omni.Pro description should be in the past tense.
  - Fix the typos: "sing-on" → "sign-on", "rage" → "range", "Symphony" → "Symfony".
- **Certifications** (all current, all shown):
  - AWS Certified Solutions Architect – Professional
  - AWS Certified Solutions Architect – Associate
  - Magento Certified Developer Plus
  - Adobe Certified Professional – Adobe Commerce Business Practitioner
  - Claude Code in Action
  - EF SET English Certificate (C1 Advanced)

  The verification links are still pending from Facundo.
- **Real project material from the CV:**
  - Leading 140+ people at Omni.Pro.
  - The AI-first transformation of the development team at Globant/Omni.Pro.
  - An autoscaling Jenkins setup on spot instances with Google SSO.
  - Headless e-commerce with Next.js and GraphQL.
  - Internal tooling: a metrics dashboard, a developer CLI and project-bootstrap automation.
  - Magento 2 on Kubernetes and the Magento 1 → Magento 2 migration.
  - Cloud migrations to AWS.
- **Naming rule:** employers (Globant, Omni.Pro, Summa Solutions, The Etailers and others) may be named. Clients must be anonymized because of NDAs, for example "retailer de calzado, Argentina".
- The internal "Jarvis" CLI is not public. Do not link it.
- Real metrics exist but have not been collected yet. Facundo will answer a short questionnaire for each case study. Until then, use clearly marked placeholders and never invent clients, metrics, dates or testimonials.
- **Photo:** use the current `public/avatar.webp` for now. Facundo may supply a better photo later.

## Product Principles

1. **Leader and geek at once.** Every page should show both the person who levels up teams and the person who loves understanding how things work.
2. **Learning is the throughline.** From Magento to AI, show moving early into what comes next. `/ahora` keeps that current.
3. **Proof over claims.** Use real projects, verifiable certifications and real metrics, all anonymized where required. Never fabricate.
4. **Contact is always one step away.** Contact is open to conversations in general. The site is not a sales pitch.
5. **Equal in both languages.** Spanish and English carry the same content and the same quality.
