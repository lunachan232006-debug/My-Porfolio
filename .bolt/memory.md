# Project memory

## Product intent & audience

- Santoshi Hajare's personal developer portfolio, built on the imported "lettra" Three.js TSL text-rendering site (Joyco Studio). Strict preservation of original visuals/scroll/animation was the foundation; identity layered on top.
- Audience: recruiters/visitors; immersive creative-technologist portfolio, not a generic template.

## Brand personality & voice

- Identity: **Santoshi Hajare — Developer & Creative Technologist**. Tone: technology × creativity × experimentation; ambitious ideas → working products (AI apps, agentic systems, interactive experiences, IoT).
- Inherited site voice: technical, precise, typography-driven, docs-style.

## Visual design & UX direction

- Preserved core: all six GPU text figures (specimen tilt, family weight, rich text, wipe, scramble, liquid water), scroll-synced canvases via PortalGL/`useGLView`, scramble/wipe animations, water simulation. No GSAP/Lenis.
- Reused vocabulary: `Row`, `Prose`, `SectionTitle` (mono captions like `[about]`), `DemoTitle`, `CopyAction`, `SectionBreak`, plain table markup.
- Hero: name/title/intro above the drag-to-tilt specimen figure.
- Theme tokens/typography in `src/app/globals.css` (frozen); prose column ~580px; project descriptions kept to 1–2 sentences.

## Decisions, constraints & rationale

- **Option B implemented (approved, built)**: portfolio sections (Hero, About, Selected Works, Experience & Achievements, Tech Stack, Contact) reusing existing components, integrated via minimal edits to `playground.tsx` (sections + TOC `GROUPS`).
- Files created: `src/content/portfolio.ts` (single content source) + `src/components/portfolio/{hero,about,works,experience,stack,contact}.tsx`. All future copy edits go in `portfolio.ts`.
- Minimal-edit files touched: `playground.tsx`, `src/lib/site.ts`, `src/app/layout.tsx`, `not-found.tsx`, `src/content/home.ts`, `src/content/errors.ts`, `llms.txt/route.ts`, `sitemap.ts`, `structured-data.ts`. Identity strings (tab titles, metadata, 404, markdown mirror) updated to her name.
- Do-not-touch (respected, remains mandated): `src/gl/stage.ts`, `src/gl/views/*.ts` rendering logic, `examples.tsx`, `layout.tsx`, `packages/*`, `snippets.ts`, `quickstart.ts`, `agent-prompt.ts`, `globals.css`. No new animation libraries, no effect/timing/scroll/interaction changes.
- Content: CodeChrono (GenAI hackathon winner), Starto (agentic AI workspace), Trusha (algae air purification), PuCheck (IoT pollution monitoring), AgriSight (agtech). Achievements: TechVerse co-founder, 1st GDG GenAI Hackathon, 1st Design X UI/UX, 2nd Trae AI International Hackathon. Electronics & Computer Engineering student.
- Production build passes. Risks handled: longer page shifts scroll positions (PortalGL recompute), `SectionBreak` rhythm preserved.
- GPU text strings in `views/*.ts` remain 1:1-swappable constants only if needed; never restructure.

## Open questions & assumptions

- **Action needed**: GitHub/LinkedIn URLs and email are invented placeholders — user must supply real details in `src/content/portfolio.ts` and `src/lib/site.ts`.
- Whether to swap GPU-rendered strings (e.g. "lettra" wordmark) for personal branding — unresolved; would be content-only 1:1 swaps.
- Assumption held: new sections slot between existing figures without altering figure order or registration (build confirms this worked).