# Full-Stack Surf Tracker — Course Site

Interactive course-style webpage for the **Full-Stack Surf Tracker** workshop
(Agüita House · Sustainability Lab · Las Palmas de Gran Canaria).

The sequel to *Surf API from Zero*: where the first workshop built a static
3-file page, this one builds the **whole full-stack app** with Claude Code —
frontend **and** backend, end to end. 21 lessons across 4 units cover the
Next.js dashboard, the Supabase database (Auth + Postgres + RLS), the API
routes, Web Push notifications, and a daily Vercel Cron — then deployment.

The app being built is documented and implemented in
[`../surf-api-legacy`](../surf-api-legacy) (project name `aguita-surf`); every
lesson maps to a real file there.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

No build step — plain HTML/CSS/JS static site, deployable as-is to Vercel,
Netlify, or GitHub Pages.

## Structure

```
index.html                 page shell (sidebar, topbar, slide container)
template/template.css      styles (Agüita sea-blue theme)
template/template.js       runtime: builds cover + lessons from course data
data/course-data.js        course metadata (units, lessons, colors, slug)
content/full-stack-surf.md lesson bodies, split by <!-- slug: NN --> markers
PREREQUISITES.md           what students set up before the workshop
assets/                    logo.png, final.png (dashboard), settings.png
```

The delivery engine (`template/`) is copied verbatim from `surf-api-course`
and is content-agnostic: it injects the theme colors from `window.COURSE`,
builds the sidebar/cover from `course-data.js`, then lazy-loads
`content/<COURSE.slug>.md` and splits it on `<!-- slug: NN -->` markers,
mapping numbered chunks to lessons **in order**. The slug is `full-stack-surf`,
so the content file is `content/full-stack-surf.md` — keep the chunk count and
order in sync with the lessons in `course-data.js`.

## Editing the course

- **Add or reorder a lesson:** edit the `units[].lessons[]` array in
  `data/course-data.js`, then add/move the matching `<!-- slug: NN -->` chunk
  in `content/full-stack-surf.md`. Counts and order must match.
- **Re-theme:** change `accent` / `acc2` in `data/course-data.js`.
- **Assets:** `final.png` (the dashboard screenshot, used on the cover and in
  lesson 1) and `settings.png` (the `/settings` screenshot, used in lesson 11)
  are real captures of `surf-api-legacy`. The architecture is shown as an ASCII
  diagram inside lesson 4 — no image needed.

## The course outline

- **Unit 1 — Get Ready:** what full-stack means, toolkit & accounts, Claude
  Code, the five-piece architecture.
- **Unit 2 — Build the Frontend:** Next.js project, design system, the shared
  `lib/surf.ts` logic (fetch + the scoring rule), dashboard, tide chart,
  layout.
- **Unit 3 — Build the Backend:** Supabase setup & clients, the database schema
  (RLS + signup trigger), authentication, the preferences API, Web Push, the
  daily cron.
- **Unit 4 — Ship & Make It Yours:** deploy to Vercel, test the whole loop,
  customize, debug + glossary.

## Credits

By **Nicola Gasparro** & **Vicente Matus** · Agüita House · Sustainability Lab.
Page template adapted from the inventor-loco / `surf-api-course` template.
