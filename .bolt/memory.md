# Project memory

## Product intent & audience

- Converting an imported existing website ("lettra" — a single-page docs/demo site for a Three.js TSL text-rendering library by Joyco Studio) into the owner's personal developer portfolio.
- Strict content-customization task, NOT a redesign: the existing animations, scroll experience, and visuals are the foundation and must be preserved exactly.
- Audience: visitors/recruiters viewing the owner's personal dev portfolio.

## Brand personality & voice

- Inherited from source site: technical, precise, typography-driven, library-documentation tone — to be adapted to the owner's identity once personal details are supplied.

## Visual design & UX direction

- Core experience (all preserved): Three.js/TSL GPU text figures, fluid-sim water effect, scroll-synced canvases, scramble/wipe text animations. No GSAP or Lenis present in the codebase.
- Single-page docs-style layout: panels, control bars, figures, TOC, tables, colophon — no traditional portfolio sections (About/Projects/Experience/Skills/Contact) exist yet.
- Established component vocabulary: `Row`, `Prose`, figure components — any new content should reuse these so it inherits identical look/scroll behavior.
- Theme tokens/typography live in `src/app/globals.css`; brand marks in `src/components/joyco-logo.tsx` and `public/brand/*.svg`.

## Decisions, constraints & rationale

- Hard constraint: do not modify animation logic, scenes, layout, scroll, or interactions. Specific do-not-touch files: `src/gl/stage.ts`, `src/gl/views/*.ts`, `src/components/layout.tsx`, `src/components/examples.tsx`, `src/lib/snippets.ts`, `src/content/agent-prompt.ts`, `src/content/quickstart.ts`, `packages/*`, `src/app/globals.css`.
- Animation preservation outweighs architectural improvements; no refactor for cleanliness, no new animation libraries, no CSS-animation replacements.
- Safe-to-edit (content/identity): `src/lib/site.ts` (central identity: name, title, description, URLs), `src/app/layout.tsx` (metadata), `src/components/playground.tsx` (hero, intro, section copy, TOC, tables, footer links), `src/app/not-found.tsx`, `src/content/home.ts`, `src/content/errors.ts`, `llms.txt/route.ts`, `robots.ts`, `sitemap.ts`, `structured-data.ts`, brand logo files.
- Text strings inside `src/gl/views/*.ts` (e.g. `family.ts` line 24) are swappable 1:1 constants; changing them alters rendered GPU figures but not logic — treat as content if needed, never restructure.
- Audit-only first task completed; awaiting explicit user approval before any edits.
- Two proposed paths for missing portfolio sections, user to choose: (a) repurpose existing sections' copy in place, or (b) add new sections reusing `Row`/`Prose`/figure components.

## Open questions & assumptions

- Awaiting user's name/title and personal content (intro, projects, experience, skills, contact/social).
- Which option the user picks for missing sections: (a) repurpose existing copy or (b) add new sections with existing components.
- Whether GPU-rendered text strings in `src/gl/views/` count as editable content for the user (e.g. replacing "lettra" wordmark strings).
- Assumption: user has approval authority over all content; no file edits until they confirm.