# Project memory

## Product intent & audience

- Transforming the imported "lettra" site (Three.js TSL text-rendering docs/playground by Joyco Studio) into Santoshi Hajare's personal developer portfolio. Strict preservation of original visuals/scroll/animation is the foundation; identity is built around it.
- Audience: recruiters/visitors; goal is an intentional, immersive creative-technologist portfolio, not a generic template.

## Brand personality & voice

- Identity: **Santoshi Hajare — Developer & Creative Technologist**. Tone: intersection of technology, creativity, experimentation; ambitious ideas → working products (AI apps, agentic systems, interactive experiences, IoT).
- Inherited site voice: technical, precise, typography-driven, docs-style.

## Visual design & UX direction

- Preserved core: GPU text figures (specimen tilt, family weight, rich text, wipe, scramble, liquid water), scroll-synced canvases via PortalGL/`useGLView`, scramble/wipe animations. No GSAP/Lenis.
- Established vocabulary to reuse: `Row`, `Prose`, `SectionTitle` (mono captions like `[about]`), `DemoTitle`, `CopyAction`, `SectionBreak`, plain table markup.
- Hero visual = existing specimen figure (drag-to-tilt) with name/title/intro above it.
- Theme tokens/typography in `src/app/globals.css` (frozen); prose column ~580px — keep project descriptions to 1–2 sentences.

## Decisions, constraints & rationale

- **Option B chosen**: add new portfolio sections (Hero, About, Selected Works, Experience & Achievements, Tech Stack, Contact) reusing existing components, integrated via minimal edits to `playground.tsx` (section insertion + TOC `GROUPS`).
- Proposed new files (pending structure approval): `src/content/portfolio.ts` (single content source) + `src/components/portfolio/{hero,about,works,experience,stack,contact}.tsx`.
- Minimal-edit files: `playground.tsx`, `src/lib/site.ts`, `src/app/layout.tsx`, `not-found.tsx`, `src/content/home.ts`, `src/content/errors.ts`, `llms.txt/route.ts`, `sitemap.ts`, `structured-data.ts`.
- Do-not-touch (user-mandated): `src/gl/stage.ts`, `src/gl/views/*.ts` rendering logic, `examples.tsx`, `layout.tsx`, `packages/*`, `snippets.ts`, `quickstart.ts`, `agent-prompt.ts`, `globals.css`. No new animation libraries, no effect replacements, no timing/scroll/interaction changes.
- Content data: projects CodeChrono (GenAI hackathon winner), Starto (agentic AI workspace), Trusha (algae air purification), PuCheck (IoT pollution monitoring), AgriSight (agtech). Achievements: TechVerse co-founder, 1st GDG GenAI Hackathon, 1st Design X UI/UX, 2nd Trae AI International Hackathon. Background: Electronics & Computer Engineering student. Contact: GitHub, LinkedIn, email.
- Risks noted: longer page shifts scroll positions (PortalGL recompute mitigates); must preserve `SectionBreak` rhythm.
- GPU text strings in `views/*.ts` remain 1:1-swappable constants only if needed; never restructure.

## Open questions & assumptions

- Awaiting user approval of the proposed section structure before any implementation.
- Exact GitHub/LinkedIn URLs and email not yet provided (placeholders in `portfolio.ts` until supplied).
- Whether to update GPU-rendered strings (e.g. "lettra" wordmark) for personal branding — unresolved; would be content-only 1:1 swaps.
- Assumption: new sections slot between existing figures without altering figure order or registration.