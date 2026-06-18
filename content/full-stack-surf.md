<!-- slug: 01 -->
## Welcome — the full-stack app you'll build

In the first workshop you built a **static web page**: three files that ask the internet for ocean data and draw it on screen. Beautiful — but it can only ever *show* you things while you're looking at it.

Today you'll build something that works **even when your laptop is closed**: a **full-stack app** that watches the surf for you and **sends a notification to your phone** when it's a good time to paddle out at **La Cícer Beach**.

**This is what you'll have at the end:**

![Finished app](assets/final.png)

### What does "full-stack" mean?

A modern app has two halves:

| Half | Where it runs | What it does |
|---|---|---|
| **Frontend** | In your browser | What you see and click — the dashboard, the chart, the buttons. |
| **Backend** | On a server, in the cloud | What you *don't* see — the database, the login, the robot that checks the surf at dawn. |

"Full-stack" just means you build **both halves**. The static page from workshop one was frontend only. Now we add a backend: a place to store users and their preferences, a way to log in, and a scheduled job that runs every morning whether or not anyone is watching.

### What your app will do

- Show the **live dashboard** (tide, wind, waves, chart, table) — like before, but built with real app tools.
- Let people **sign in** with Google or a magic email link.
- Let each person set **their own rules** for what "good surf" means.
- Every morning, **check today's conditions** and **push a notification** to everyone whose rules are met.

### What you'll learn

- What a **frontend**, a **backend**, a **database**, and an **API** really are — by building each one.
- How to use **Next.js** (a real web framework), **Supabase** (a cloud database + login), and **Web Push** (phone notifications).
- How to direct **Claude Code** through a project with *many* files — not just three.
- How to **deploy** it all to the internet for free.

### What you do NOT need

> **You don't need to have memorised the first workshop, and you don't need to be a developer.** Every line of code is written *for* you by Claude Code. Your job is to understand the shape of the thing and direct the building. We'll go one small step at a time.

> **Heads up:** this app is bigger than the static page. Take your time, and check the result after every step before moving on. Finishing every step is less important than understanding the pieces.

| | |
|---|---|
| **Where** | Agüita House · Sustainability Lab — Las Palmas de Gran Canaria |
| **By** | Nicola Gasparro & Vicente Matus |
| **Built with** | Next.js · Supabase · Web Push · Claude Code |

<!-- slug: 02 -->
## Your toolkit & accounts

A static page needs almost nothing. A full-stack app needs a few more tools and — this is new — a couple of **free cloud accounts**, because part of your app will live on the internet, not just on your laptop.

> **Do this before the workshop if you can.** There's a full checklist in **PREREQUISITES.md** at the root of this project. Below is the short version.

### The tools on your laptop

| Tool | What it is | How to check |
|---|---|---|
| **VS Code** | Your code editor (with a built-in terminal). | A window opens with a sidebar. |
| **Node.js 22** | The engine that runs JavaScript *outside* the browser — Next.js needs it. | Terminal: `node -v` → `v22.x.x` |
| **git** | Tracks changes to your code; used to deploy. | Terminal: `git --version` → a number |
| **Claude Code** | Your AI pair programmer. | Terminal: `claude --version` → a number |

> **Why Node now, and not Python?** The first workshop used Python only to start a tiny local server. Next.js brings its *own* server (`npm run dev`), and it runs on **Node**. Install Node 22 LTS from <https://nodejs.org>.

### The free accounts

| Account | What it gives you | Sign up |
|---|---|---|
| **GitHub** | Stores your code online; Vercel deploys from it. | <https://github.com> |
| **Supabase** | Your **database** + **login system** in the cloud (free tier). | <https://supabase.com> |
| **Vercel** | Hosts your app on a real URL + runs the daily robot. | <https://vercel.com> |
| **Google** | Used so people can "Sign in with Google". | You already have one. |

> **Don't worry about what these do yet.** We'll set up Supabase in Unit 3 and Vercel in Unit 4, step by step. For now, just create the accounts so they're ready.

### The setup checklist

- [ ] `node -v` shows `v22` or higher
- [ ] `claude --version` replies with a number
- [ ] You can log into GitHub, Supabase, and Vercel in the browser
- [ ] VS Code opens

> **Stuck installing?** Raise your hand. Installation is the one part where a human helper beats any prompt.

<!-- slug: 03 -->
## Meet Claude Code — your pair programmer

**Claude Code** is like having an expert developer sitting next to you. You describe what you want in plain language and it writes the code — directly into your project files. In the first workshop it edited three files. Today it will create and edit **dozens** across many folders, and it keeps the whole project in its head while doing it.

### Why an agent matters more in a big project

A static page fits in your head. A full-stack app does not: it has a frontend, a database schema, API routes, login logic, a service worker. An **agent** can *read the whole project*, understand how the pieces connect, and make a change that touches several files at once — with your permission, one step at a time.

### How to open it

1. Open **VS Code**.
2. **Terminal → New Terminal**.
3. Type `claude` and press **Enter**.
4. A box appears. That's your line to Claude.

### The golden rule still applies: be specific

A vague prompt in a big project is even more dangerous than in a small one — there are more wrong things to build. Compare:

> *"add login"* ❌

> *"Add a login page at app/login that offers two options: Sign in with Google, and a magic-link email field. Use the Supabase browser client. After login, redirect to /settings."* ✅

The second prompt names the **file**, the **behavior**, and the **tools**. That's what gets you *your* app instead of a generic one.

### Two habits for today

- **Build one step, then check it.** After each lesson's prompt, run the app and look before moving on. Don't paste five prompts in a row.
- **Paste the full error.** When something breaks, copy the *entire* red error message into Claude. The error is the most useful prompt you have.

> **Mindset:** you are the architect, Claude is the builder. You decide what gets built and verify it; Claude lays the bricks. In a full-stack app, that division of labour is what keeps you in control.

<!-- slug: 04 -->
## The architecture — anatomy of a full-stack app

Before we build, let's see the whole machine. A full-stack app is **five pieces that talk to each other**. Understanding this picture is the single most useful thing in this workshop — every later step is just building one of these boxes.

```
  Your phone / browser
        │
        ▼
  ┌─────────────────────────┐        ┌──────────────────┐
  │  Next.js app (Vercel)   │──auth──│  Supabase Auth   │  Google / email
  │  • dashboard (frontend) │        └──────────────────┘
  │  • API routes (backend) │──data──┌──────────────────┐
  │  • service worker       │        │ Supabase Postgres│  (your database)
  └─────────────────────────┘        └──────────────────┘
        ▲                                     ▲
        │ Vercel Cron (every morning)         │ (the robot writes here)
        └─ /api/cron/check-surf ─► Open-Meteo ─► scoreDay() ─► Web Push ─► 📱
```

### The five pieces

| Piece | Plain-English job | We build it in |
|---|---|---|
| **Next.js** | The framework that runs *both* the pages you see **and** the backend code. One project, two halves. | Unit 2 & 3 |
| **Open-Meteo** | A free weather service. The same data source as workshop one — tide, wind, waves. | Step 3 |
| **Supabase** | Two things in one: a **database** (Postgres) to store users & preferences, and an **Auth** service so people can log in. | Unit 3 |
| **Web Push** | The technology browsers use to send notifications to a phone, even when the site is closed. | Step 12 |
| **Vercel Cron** | A scheduled alarm clock in the cloud that calls one of our backend routes every morning. | Step 13 |

### Follow one notification, start to finish

This is the whole app in one sentence, so keep it in mind:

> Every morning **Vercel Cron** calls our route → the route asks **Open-Meteo** for today's conditions → it reads each user's rules from **Supabase** → it runs `scoreDay()` to decide if the surf is good → if yes, it sends a **Web Push** → your **phone** buzzes. 🏄

### A word on "frontend vs backend" in Next.js

The clever part: in Next.js, the frontend (pages under `app/`) and the backend (routes under `app/api/`) live in the **same project**. Some code runs in the browser (a "Client Component"), some runs on the server (an "API route", a "Server Component"). We'll point out which is which as we go. For now: **same project, two places it can run.**

<!-- slug: 05 -->
## Step 1 — Create the Next.js project

Time to build. Where the first app was three empty files you made by hand, a Next.js app is created by a single command that scaffolds dozens of files for you.

### Do it

Open a terminal in the folder where you keep your projects, then start Claude Code and give it the first prompt:

```text
Create a new Next.js app in the current folder called "surf-tracker".
Use: the App Router, TypeScript, and the src-less layout (an app/ folder
at the root). Don't add Tailwind — we'll write plain CSS with our own
design tokens. After it's created, show me the folder structure and
explain what app/layout.tsx and app/page.tsx are for.
```

Behind the scenes Claude runs `npx create-next-app@latest`. When it's done:

```bash
cd surf-tracker
npm run dev
```

Open <http://localhost:3000>.

### What you should see

The default Next.js welcome page. It's not ours yet — but the app is alive, with a real development server that **reloads automatically** every time a file changes. Leave `npm run dev` running in its terminal all day.

### Going deeper: the folder you'll live in

| File / folder | What it is |
|---|---|
| `app/` | Your pages and backend routes. The heart of the app. |
| `app/page.tsx` | The home page (`/`). A React component that returns the screen. |
| `app/layout.tsx` | The shell wrapped around every page — `<html>`, fonts, metadata. |
| `app/api/` | (We'll create this.) Backend routes — the server half. |
| `lib/` | (We'll create this.) Shared logic, not tied to one page. |
| `public/` | Static files served as-is (icons, the service worker). |
| `package.json` | The list of dependencies and the `npm run` scripts. |

> **What is React?** Next.js is built on **React**, a way of describing a screen as **components** — reusable functions that return what to display. `app/page.tsx` *is* a component. You'll write a few; Claude writes the tricky parts.

<!-- slug: 06 -->
## Step 2 — The Agüita design system

In the first workshop we styled the page near the end. In a real app it pays to set up the **look** first — a small set of reusable "design tokens" (colors, spacing, fonts) that every later screen draws from. Change a token once, and the whole app updates.

### Do it

```text
Replace app/globals.css with the Agüita design system. Define CSS custom
properties on :root for our brand:
  --sea: #5184a8        (primary, sea blue)
  --sunset: #e27f1e     (accent / call-to-action, sunset orange)
  --sand and neutral grays for backgrounds and text
  --radius for rounded corners, and an 8px-based spacing scale
Set a light theme: soft sand/white background, dark readable text.
Add base styles for body, headings, links, buttons (pill-shaped), and
cards (white, rounded, soft shadow). Use a clean system font stack for now.
Keep it readable and friendly — lowercase, airy, lots of breathing room.
```

### What you should see

The welcome page restyled in Agüita colors — sea blue and warm sand instead of the Next.js default black-and-white. Nothing *does* anything yet, but it already feels like our app.

### Going deeper: why tokens?

A **design token** is a named value you reuse everywhere:

```css
:root {
  --sea: #5184a8;
  --sunset: #e27f1e;
  --radius: 14px;
}
.button { background: var(--sea); border-radius: var(--radius); }
```

Later, in the final unit, you'll change `--sea` to *one* new color and the entire app — buttons, links, chart — re-themes itself. That's the payoff of doing this first.

> **Brand voice:** Agüita uses lowercase headlines, sea-blue as the primary, sunset-orange only for the one button you really want people to press. Self-hosted fonts (Avocado Cake for display, Helvetica Neue for UI) can be added later by dropping them in `public/fonts/`; the system font stack is a fine start.

<!-- slug: 07 -->
## Step 3 — The surf logic, part I: get the data

Here's a big idea that separates an app from a page: **shared logic**. We'll write one file, `lib/surf.ts`, that knows how to fetch and understand ocean data — and **both** the dashboard (frontend) *and* the morning robot (backend) will use it. Write the rule once, use it everywhere.

This step builds the *data* half of that file: fetch the two Open-Meteo feeds and merge them into one tidy hourly list.

### Do it

```text
Create lib/surf.ts (TypeScript). Add:

1. LOCATION = { name: "La Cícer Beach", lat: 28.138, lon: -15.443,
   timezone: "Atlantic/Canary" } as a const.

2. A HourRecord type: { time, day, hour, tide, wave, windSpeed, windDir }
   where the numbers can be null.

3. Two Open-Meteo URLs for LOCATION, forecast_days=4, timezone from LOCATION:
   - Marine API: hourly = wave_height, sea_level_height_msl
   - Forecast API: hourly = wind_speed_10m, wind_direction_10m

4. mergeData(marine, weather): join the two responses on their shared
   "time" axis into HourRecord[]. Use a Map keyed by time for the wind data.

5. fetchConditions(): fetch both URLs in parallel with Promise.all, throw on
   non-ok responses, then return mergeData(...). It must work both in the
   browser and on the server (use the global fetch).

6. Helpers: compass(deg) -> 16-point label, waveWord(m) -> "Flat" /
   "Small" / "Knee–waist high" / "Chest high" / "Overhead" / "Big",
   fmt(value, decimals) -> string or "—", dayKey(date), uniqueDays(hours).

Export everything. Add brief comments explaining each function.
```

### What you should see

No visible change yet — this file has no screen. But you can prove it works. Ask Claude:

```text
Add a temporary console.log in app/page.tsx that calls fetchConditions()
and logs the first 3 HourRecords, so I can see real data in the terminal.
```

You should see real numbers — tide, wave, wind — for La Cícer. Remove the temporary log afterward.

### Going deeper: merging two feeds

The tide/wave data and the wind data come from **two different APIs**. `mergeData` lines them up by their shared timestamp:

```ts
const windByTime = new Map();           // index wind by its time string
weather.time.forEach((t, i) => windByTime.set(t, { windSpeed: ..., windDir: ... }));
return marine.time.map((t, i) => ({      // walk the marine times…
  time: t, day: t.slice(0,10), hour: new Date(t).getHours(),
  tide: ..., wave: ...,                   // …take tide & wave from marine
  ...windByTime.get(t),                   // …and look up the matching wind
}));
```

A **Map** is a fast lookup table — "given this time, what was the wind?" — which is exactly the join we need.

<!-- slug: 08 -->
## Step 4 — The surf logic, part II: the rule

Now the brain. When is it actually *good* to surf? We'll add the scoring rule to `lib/surf.ts`. This is the most important code in the whole app — it's what decides whether your phone buzzes.

### The rule in words

An hour is **good surf** when **all four** are true:

1. **Wave** height is in range: `minWave ≤ wave ≤ maxWave` (default **0.5–1.5 m**).
2. **Low tide**: the hour is close to a tide minimum (within `lowTideWindowH`, default **±1.5 h**).
3. **Wind**: `wind < maxWind` (default **18 km/h**).
4. **Daylight**: the hour is between `hourStart` and `hourEnd` (default **7–20**).

These thresholds aren't fixed — each user will be able to change them later. So we store them in a `SurfPrefs` type, with `DEFAULT_PREFS` as the starting point.

### Do it

```text
Extend lib/surf.ts with the scoring rule:

1. A SurfPrefs type: { minWaveM, maxWaveM, lowTideWindowH, maxWindKmh,
   hourStart, hourEnd } and DEFAULT_PREFS = { 0.5, 1.5, 1.5, 18, 7, 20 }.

2. lowTideIndices(dayRows): return the indices of local tide minima for one
   day — an hour whose tide is <= both neighbours AND in the lower half of
   the day's tidal range. Day endpoints count if they're in that lower band.

3. A SurfWindow type and scoreDay(dayRows, prefs = DEFAULT_PREFS): mark every
   hour where wave is in [minWaveM, maxWaveM], wind < maxWindKmh, hour within
   [hourStart, hourEnd], AND within lowTideWindowH of a low-tide index. Merge
   contiguous good hours into windows. For each window, pick bestHour = the
   hour closest to a tide minimum.

4. windowMessage(win): return { title, body } for a notification, e.g.
   title "Hey, take a break 🏄, good conditions at La Cícer" and a body like
   "Sun, 18 Jun · 09h–14h at low tide: 1.2m waves, 12km/h wind NW."

Keep DEFAULT_PREFS values handy — we'll mirror them in the database later.
```

### What you should see

Still no screen — but this is logic worth **testing**. Ask Claude:

```text
Write lib/surf.test.ts using node --test that checks lowTideIndices and
scoreDay on a small hand-made day of HourRecords (one clear low tide).
Add an npm script "test:surf" that runs it, and run it for me.
```

Green tests mean your rule works. This is your first taste of **automated testing** — proving code is correct without clicking around.

> **Remember this:** the defaults `0.5 / 1.5 / 1.5 / 18 / 7 / 20` live in **two places** by the end — here in `DEFAULT_PREFS`, and in the database table we build in Step 9. If you ever change one, change both.

<!-- slug: 09 -->
## Step 5 — The dashboard

Now we build what people see: the main screen. Because the data logic already lives in `lib/surf.ts`, the dashboard's job is purely to *display* it.

This is a **Client Component** — it runs in the browser because it has interactivity (clicking between days) and live state.

### Do it

```text
Create app/components/Dashboard.tsx as a React client component (add
"use client" at the top). It should:

- On mount, call fetchConditions() from @/lib/surf and store the hours in
  state; show a loading state, then an error state if it fails.
- A "current conditions" row of three cards (use our .card style): tide in
  metres, wind speed + direction with a small arrow rotated to windDir, and
  wave height in metres plus waveWord(...).
- A day selector: pill buttons for each unique day (Today, then dayLabel
  for the rest). Clicking one sets the active day (state) and re-renders.
- For the active day, an hourly table: hour, tide, wind (arrow + km/h),
  wave (with a small bar). Highlight the row for the current hour.
- A "surf banner": run scoreDay() on the active day's rows; if there's a
  window, show a friendly banner ("good window 09h–14h…"); if not, a calm
  "no clear window today" message.

Use the helpers from @/lib/surf (compass, waveWord, fmt). Keep it tidy and
on-brand. Render it from app/page.tsx so I can see it.
```

### What you should see

The real dashboard: three live cards, day pills you can click, and an hourly table that updates per day — all in Agüita colors. The surf banner tells you whether today has a good window.

### Going deeper: state and re-rendering

A **Client Component** can hold **state** — values that, when they change, make React redraw the screen:

```tsx
const [activeDay, setActiveDay] = useState(today);
// clicking a pill:  onClick={() => setActiveDay(d)}
// React notices activeDay changed → re-renders the table for that day.
```

You describe *what the screen looks like for a given state*; React handles redrawing when the state changes. That's the core idea of React in one paragraph.

<!-- slug: 10 -->
## Step 6 — The tide chart on a canvas

A picture beats a table. We'll draw the tide as a smooth curve on a `<canvas>` — no chart library, just the browser's 2D drawing tools — and mark the low tides and the good-surf window right on it.

### Do it

```text
Create app/components/TideChart.tsx (client component) that takes the active
day's HourRecord[] as a prop and draws the tide curve on a <canvas>:

- Use the canvas 2D context. Scale for devicePixelRatio so it's crisp on
  retina screens, and redraw on resize.
- Plot tide (y) against hour (x) as a smooth line with a soft gradient fill
  underneath, in our sea-blue.
- Draw light horizontal grid lines and hour labels on the x-axis.
- Mark the low-tide minima (use lowTideIndices) with a dot.
- Shade the good-surf window (from scoreDay) as a translucent band.
- Draw a "now" marker at the current hour.

Add it to the Dashboard above the hourly table, for the active day.
```

### What you should see

A clean tide curve under your cards, with the low tides dotted and the good-surf window highlighted as a soft band — the same information as the table, but instantly readable.

### Going deeper: what is a canvas?

A `<canvas>` is a blank rectangle you draw on with JavaScript, pixel by pixel:

```ts
const ctx = canvas.getContext("2d");
ctx.beginPath();
ctx.moveTo(x0, y0);
ctx.lineTo(x1, y1);   // …one segment per hour…
ctx.stroke();
```

`devicePixelRatio` is why we scale: a "retina" screen packs 2–3 real pixels into each CSS pixel, so we draw at higher resolution and then size it down — otherwise the line looks blurry.

<!-- slug: 11 -->
## Step 7 — Header, layout & home page

Let's frame the app: a brand header, the root layout (the shell every page sits in), and a tidy home page. This step also introduces the most important Next.js distinction: **Server Components vs Client Components**.

### Do it

```text
Three things:

1. Create app/components/SiteHeader.tsx: the Agüita brand (logo + name) on
   the left, and a "right" slot (a prop) for actions like Login / Settings.
   It can be a server component.

2. Update app/layout.tsx: set metadata (title "Agüita Surf", description),
   link the fonts, set the theme-color, and register the PWA bits later.
   Wrap children in <body> with our globals.

3. Update app/page.tsx: a Server Component that renders <SiteHeader /> and
   then <Dashboard />. Pass the header a right slot with a link to /settings
   (we'll build it next unit) and a Login link.

Explain which of these run on the server and which in the browser.
```

### What you should see

A finished-looking single page: branded header on top, dashboard below. The frontend is essentially done — what's missing is everything *behind* it, which is Unit 3.

### Going deeper: server vs client

| | Server Component | Client Component |
|---|---|---|
| Runs | On the server, before the page is sent | In the browser, after it loads |
| Marker | (default in `app/`) | `"use client"` at the top |
| Good for | Pages, layouts, reading data/secrets | Clicks, state, canvas, anything interactive |
| Examples here | `layout.tsx`, `page.tsx`, `SiteHeader` | `Dashboard`, `TideChart` |

> **Rule of thumb:** start on the server (the default), and only add `"use client"` to the piece that genuinely needs interactivity. Our dashboard needs it (clicks, state); the page that contains it does not.

<!-- slug: 12 -->
## Step 8 — Set up Supabase

Welcome to the backend. So far the app only *reads* public weather data. To have **users**, **logins**, and **saved preferences**, we need a database and an auth service. **Supabase** gives us both, free.

### Do it (in the browser)

1. Go to <https://supabase.com> → **New project**. Pick a name and a strong database password. Wait for it to provision.
2. In **Project Settings → API**, copy three values: the **Project URL**, the **anon public key**, and the **service_role key** (keep this one secret).

### Do it (in the project)

```text
Set up Supabase in the project:

1. Install @supabase/ssr and @supabase/supabase-js.

2. Create lib/supabase/env.ts that reads NEXT_PUBLIC_SUPABASE_URL and
   NEXT_PUBLIC_SUPABASE_ANON_KEY, exports them plus a supabaseConfigured
   boolean (true only when both are present) so the app can still render
   publicly if they're missing.

3. Create three clients:
   - lib/supabase/client.ts: a browser client (createBrowserClient).
   - lib/supabase/server.ts: a server client bound to request cookies
     (createServerClient with getAll/setAll), plus a getUser() helper.
     Return null when not configured.
   - lib/supabase/admin.ts: a service-role client (createClient with the
     service key, no session persistence). Server-only — for the cron.

Then create .env.local from a new .env.example and explain each variable.
```

Fill `.env.local` with the three values you copied (restart `npm run dev` after editing env files).

### What you should see

No visible change — but `supabaseConfigured` is now `true`, and the app can talk to your database. We'll prove it in the next step.

### Going deeper: why **three** clients?

| Client | Runs where | Sees as | Used for |
|---|---|---|---|
| **browser** | In the page | The logged-in user | Login form, client reads |
| **server** | In API routes / server components | The logged-in user (via cookie) | Reading the caller's own data |
| **admin** | Cron only, server | **Superuser** (bypasses security) | The morning robot, acting for everyone |

The admin client uses the **service-role key**, which ignores the per-user security rules we set up next. That's exactly why it must **never** touch the browser — keep it server-only.

<!-- slug: 13 -->
## Step 9 — The database schema

A database needs **tables** — the shape of your data. We'll define four, all in one SQL file, with two professional touches: **Row-Level Security** (each user can only see their own rows) and a **trigger** (every new signup is set up automatically).

### The four tables

| Table | One row per… | Holds |
|---|---|---|
| `profiles` | user | email, created date |
| `surf_preferences` | user | their thresholds (the rule, per person) |
| `push_subscriptions` | device | the Web Push address of a phone/browser |
| `notifications_log` | user + day | anti-spam: at most one alert per user per day |

### Do it

```text
Create supabase/migrations/0001_init.sql defining four tables in the public
schema:

- profiles(id uuid PK -> auth.users.id on delete cascade, email, created_at)
- surf_preferences(user_id uuid PK -> auth.users, enabled bool default true,
  min_wave_m default 0.5, max_wave_m default 1.5, low_tide_window_h default
  1.5, max_wind_kmh default 18, hour_start default 7, hour_end default 20,
  notify_hour default 6, updated_at) — these defaults must match DEFAULT_PREFS.
- push_subscriptions(id uuid PK, user_id -> auth.users, endpoint text unique,
  p256dh, auth, user_agent, created_at) with an index on user_id.
- notifications_log(id uuid PK, user_id -> auth.users, day date, reason,
  sent_at, unique(user_id, day)).

Enable Row Level Security on all four. Policies: each user can read/write
ONLY their own rows (auth.uid() = user_id). notifications_log: users can read
their own; inserts come only from the service role.

Finally, a handle_new_user() trigger function (security definer) that runs
after insert on auth.users and creates a profiles row + a surf_preferences
row (defaults) for the new user. Create the trigger.
```

### Do it (run the migration)

In Supabase → **SQL Editor**, paste the contents of `supabase/migrations/0001_init.sql` and click **Run**. Check **Table Editor** — your four tables appear.

### Going deeper: Row-Level Security (RLS)

RLS is a rule *inside the database* that filters every query by who's asking:

```sql
create policy "prefs self all" on surf_preferences
  for all using (auth.uid() = user_id);
```

This says: "a user may only touch rows where `user_id` equals their own id." Even if someone tampered with the frontend, the database itself refuses to hand over anyone else's data. The cron's **service-role** client is the deliberate exception — it needs to read everyone to notify everyone.

> **The two-places rule again:** `surf_preferences` defaults here must equal `DEFAULT_PREFS` in `lib/surf.ts`. Change one, change the other.

<!-- slug: 14 -->
## Step 10 — Authentication

Now people can sign in. Supabase Auth handles the hard parts (passwords, tokens); we build the **login page**, the **callback** that completes the sign-in, and **middleware** that protects private pages.

### Do it (in Supabase)

In **Authentication → Providers**: enable **Email** (magic link), and enable **Google** (paste a Google OAuth Client ID/Secret from the Google Cloud Console — these go *here*, never in your code). In **Authentication → URL Configuration**, add `http://localhost:3000/auth/callback` to the redirect URLs.

### Do it (in the project)

```text
Add authentication:

1. app/login/page.tsx + app/login/LoginForm.tsx (client component): two
   options — "Sign in with Google" (supabase.auth.signInWithOAuth) and a
   magic-link email field (signInWithOtp). Use the browser Supabase client.
   Both redirect to /auth/callback (carry a ?next= param).

2. app/auth/callback/route.ts: a GET route that reads ?code, calls
   supabase.auth.exchangeCodeForSession(code) on the server client, then
   redirects to ?next (default /settings). On failure redirect to
   /login?error=auth.

3. middleware.ts: on every request (except static assets, sw.js, manifest,
   icons), refresh the Supabase session cookie. If there's no user and the
   path starts with /settings, redirect to /login?next=/settings. No-op if
   Supabase isn't configured.
```

### What you should see

Visit `/login` → sign in with Google or request a magic link → you land back in the app, signed in. Try visiting `/settings` while logged out: you're bounced to `/login`. That's middleware doing its job.

### Going deeper: sessions, cookies, middleware

When you log in, Supabase stores a **session** in a cookie. The **middleware** runs before every page, refreshes that cookie so it doesn't expire mid-visit, and acts as a bouncer for private routes:

```ts
const { data: { user } } = await supabase.auth.getUser();
if (!user && pathname.startsWith("/settings"))
  return NextResponse.redirect("/login?next=/settings");
```

The **callback** is the moment of truth: Google (or the email link) sends the user back with a one-time `code`, and `exchangeCodeForSession` trades it for the real session.

<!-- slug: 15 -->
## Step 11 — The preferences API

Time for your first real **API endpoints** — backend URLs the frontend calls to read and write data. We'll let each user read and update *their own* surf thresholds, and build the **Settings** screen that uses them.

### Do it

```text
1. Create app/api/preferences/route.ts with two handlers (use the server
   Supabase client):
   - GET: get the logged-in user (401 if none); return their row from
     surf_preferences; if it doesn't exist yet, upsert a default row and
     return it.
   - PUT: get the user (401 if none); read the JSON body; accept ONLY known
     fields (enabled boolean; min_wave_m, max_wave_m, low_tide_window_h,
     max_wind_kmh, hour_start, hour_end, notify_hour as finite numbers);
     upsert on user_id with updated_at = now; return the saved row.

2. Create app/settings/page.tsx (server, behind the middleware gate) +
   app/settings/SettingsClient.tsx (client): a form bound to the
   preferences. A toggle for "receive surf alerts", and number inputs for
   each threshold. Load via GET on mount, save via PUT. Keep number inputs
   as STRINGS while editing (so a field can be cleared), parse on save.
```

### What you should see

Log in, open `/settings`: a form pre-filled with your defaults. Change a threshold, save, reload — it persists. You just did a full round trip: browser → API route → database → back. That's the backend working.

![The settings screen — push notifications and your preferred surf conditions](assets/settings.png)

### Going deeper: what is a REST API route?

A route handler is a function that runs on the server when a URL is hit, named after the HTTP **verb**:

| Verb | Means | Here |
|---|---|---|
| `GET` | "read something" | fetch my preferences |
| `PUT` | "update something" | save my preferences |

RLS makes these routes safe almost for free: the server client acts *as the logged-in user*, so the database only ever returns or writes **that user's** row — even though the code never filters by id for the write.

> **Why strings while editing?** If you parse a number input on every keystroke, the field can't be emptied to retype it. Keep it text in the form, convert to a number only when saving.

<!-- slug: 16 -->
## Step 12 — Web Push notifications

The headline feature: notifications on a phone, even when the app is closed. This needs three new ideas — **VAPID keys** (proof of who's sending), a **service worker** (a script that runs in the background), and endpoints to remember each device.

### Do it (generate keys)

```bash
npx web-push generate-vapid-keys
```

Put the keys in `.env.local`: `NEXT_PUBLIC_VAPID_PUBLIC_KEY` and `VAPID_PUBLIC_KEY` both = the public key, `VAPID_PRIVATE_KEY` = the private key, and `VAPID_SUBJECT=mailto:you@example.com`.

### Do it (in the project)

```text
Add Web Push:

1. public/sw.js — a service worker: on "push", show a notification (title,
   body, icon /icons/icon-192.png, tag, a data.url); on "notificationclick",
   focus or open that url. Add install/activate handlers (skipWaiting,
   clients.claim).

2. public/manifest.webmanifest + app icons (icon-192, icon-512,
   apple-touch-icon 180x180 opaque) in public/icons. Link the manifest and
   theme-color from app/layout.tsx so the app is an installable PWA.

3. lib/push.ts — a server wrapper around web-push: configure VAPID lazily
   from env; sendPush(sub, payload) returns { ok } or { ok:false, gone }
   where gone is true for HTTP 404/410 (dead subscription); pushConfigured().

4. app/api/push/subscribe (POST) and app/api/push/unsubscribe (POST): get
   the user (401 if none); subscribe upserts { user_id, endpoint, p256dh,
   auth, user_agent } on endpoint; unsubscribe deletes by endpoint.

5. In SettingsClient, add an "Enable notifications" button: register the
   service worker, ask Notification permission, subscribe via the push
   manager with the public VAPID key, and POST the subscription to
   /api/push/subscribe.
```

### What you should see

In `/settings`, click **Enable notifications** → the browser asks permission → allow. The device is now stored in `push_subscriptions`. We'll actually *fire* a notification in the next step.

### Going deeper: how Web Push works

```
Browser asks its push service for a "subscription" (a unique address + keys)
   → we save it in push_subscriptions
Later, our server signs a message with the VAPID private key and sends it to
that address → the push service wakes the service worker → sw.js shows the
notification — even if the site/tab is closed.
```

A **service worker** is a script the browser keeps running in the background, separate from any page. That's what makes "closed app, still buzzes" possible.

> **iPhone note:** Web Push needs iOS 16.4+ **and** the app added to the Home Screen (Share → Add to Home). The home-screen icon comes from `apple-touch-icon` (must be opaque). Android Chrome works straight from the browser.

<!-- slug: 17 -->
## Step 13 — The daily robot (cron)

Every piece is in place; now we connect them. This single backend route is the magic: a **scheduled job** that wakes every morning, checks today's surf, and notifies everyone whose rules are met.

### Do it

```text
1. Create app/api/cron/check-surf/route.ts (GET, export dynamic =
   "force-dynamic", maxDuration 60):
   - Auth: require CRON_SECRET, either as "Authorization: Bearer <secret>"
     OR a ?secret= query param. 403 if missing/wrong.
   - 503 if pushConfigured() is false or the admin client is null.
   - fetchConditions(); keep only today's rows (dayKey(new Date())).
   - Read surf_preferences where enabled = true (admin client).
   - Read notifications_log for today; skip users already notified
     (anti-spam).
   - For each remaining user: build SurfPrefs from their row, run
     scoreDay(todayRows, prefs); if there's a window, load their
     push_subscriptions and sendPush(windowMessage(window)) to each. If a
     send is "gone", delete that subscription. If at least one delivered,
     upsert notifications_log (user_id, day) so they aren't notified again
     today.
   - Return a summary: { ok, day, candidates, usersNotified, pushSent,
     expiredRemoved }.

2. Create vercel.json scheduling "/api/cron/check-surf" at "0 5 * * *"
   (05:00 UTC ≈ 06:00 in the Canaries).
```

### What you should see

Test it locally without waiting for dawn:

```bash
curl "http://localhost:3000/api/cron/check-surf?secret=YOUR_CRON_SECRET"
```

You get a JSON summary. If you're logged in, subscribed, and today has a window for your thresholds → your device buzzes. 🎉

### Going deeper: why a secret, and why a log?

- **`CRON_SECRET`** stops strangers from triggering your robot. Vercel sends it automatically as a `Bearer` header on schedule; the `?secret=` form is for manual testing. Without it, anyone could spam your users.
- **`notifications_log`** with its `unique(user_id, day)` guarantees **one alert per person per day**, no matter how often the route runs. That's why the cron *upserts* a log row after a successful send.

> **It's correct to send nothing.** If waves or wind are out of range at low tide, `scoreDay` returns no window and nobody is notified. That's the rule working, not a bug.

<!-- slug: 18 -->
## Step 14 — Deploy to Vercel

Your app runs on your laptop. Let's put it on the real internet — with a public URL and the morning robot running automatically — for free.

### Do it

```text
Help me deploy:

1. Make sure .env.local and .next are gitignored. Then git init, commit
   everything, and walk me through creating a GitHub repo and pushing.

2. Before pushing, run a CLEAN production build (rm -rf .next && npm run
   build) and fix anything it flags — Vercel builds from scratch.
```

Then in the browser:

1. On **Vercel**, **Import** your GitHub repo.
2. Add **every** variable from `.env.example` in Vercel's project settings: the Supabase keys, all the VAPID keys, `VAPID_SUBJECT`, and `CRON_SECRET`.
3. Deploy. You'll get a URL like `https://your-app.vercel.app`.
4. In **Supabase → Auth → URL Configuration** and in the **Google Console**, add `https://your-app.vercel.app/auth/callback` to the redirect URLs.

### What you should see

Your app, live on a public URL. Visit it on your phone, sign in, enable notifications. The cron in `vercel.json` is now scheduled — check **Vercel → your project → Cron Jobs** to confirm it's listed for `0 5 * * *`.

### Going deeper: the clean-build habit

> Your local `.next` cache can hide errors that only appear on Vercel's fresh build (a classic: a `useSearchParams` that needs a `<Suspense>` wrapper). **Always run `rm -rf .next && npm run build` before pushing.** If it builds clean locally from scratch, it'll build clean on Vercel.

Environment variables you set locally in `.env.local` must be re-entered in **Vercel's** settings — the server in the cloud can't see your laptop's file.

<!-- slug: 19 -->
## Step 15 — Test the whole loop

Let's prove the entire machine end to end, on purpose, without waiting for the perfect surf day.

### Do it

1. On the live site, **log in** and **enable notifications** on your phone.
2. In `/settings`, set deliberately **permissive** thresholds so any hour with data qualifies:

   | Field | Demo value |
   |---|---|
   | receive surf alerts | **ON** |
   | Min wave | `0` |
   | Max wave | `10` |
   | Low-tide window | `24` |
   | Max wind | `200` |
   | Start hour | `0` |
   | End hour | `23` |

3. Trigger the production cron by hand:

   ```bash
   SECRET=YOUR_CRON_SECRET
   curl -s "https://your-app.vercel.app/api/cron/check-surf?secret=$SECRET"
   ```

### What you should see

A JSON summary with `usersNotified ≥ 1` and `pushSent ≥ 1` — and a notification on your phone. The full loop works: schedule → fetch → score → push → 📱.

### Re-running the demo

The anti-spam log allows **one alert per user per day**. To run it again the same day, clear today's log first (Supabase → SQL Editor):

```sql
delete from public.notifications_log where day = current_date;
```

> **If `usersNotified` stays 0:** a user is notified only if they're `enabled`, have a **push subscription**, and have **permissive thresholds** (with the defaults, real weather decides). An inverted hour range (`hour_start > hour_end`) never produces a window. When done, restore the defaults: `0.5 / 1.5 / 1.5 / 18 / 7 / 20`.

<!-- slug: 20 -->
## Make it yours — your beach, your rule, your colors

You built it; now bend it. Three changes, three superpowers.

### Your beach

```text
Change LOCATION in lib/surf.ts to <your beach name> at latitude <lat>,
longitude <lon>, timezone <IANA tz>. Confirm the Open-Meteo URLs still use
LOCATION so everything follows automatically.
```

Find coordinates by right-clicking your spot in Google Maps.

### Your rule

```text
I want "good surf" to mean bigger waves: change DEFAULT_PREFS in lib/surf.ts
AND the matching column defaults in supabase/migrations/0001_init.sql to
min_wave 1.0, max_wave 2.5. Remind me they must stay in sync.
```

> Existing users keep their saved preferences; defaults only apply to new signups and to the in-app reset. Anyone can already tune their own thresholds in `/settings`.

### Your colors

```text
Re-theme the app: change --sea and --sunset (and related tokens) in
app/globals.css to <your palette>. Because everything uses the tokens, the
whole app — buttons, links, chart — should follow.
```

This is the payoff of Step 2: one edit, whole-app restyle.

### Ideas to keep going

- A **midday** cron check (add a second entry in `vercel.json`).
- Actually use `notify_hour` so each user is checked at their preferred time.
- A weekly **email** summary instead of (or alongside) push.
- A second data field on the dashboard (UV index, water temperature) from Open-Meteo.

<!-- slug: 21 -->
## When things break + glossary

Full-stack apps have more moving parts, so they have more ways to break — but each failure has a tell, and a prompt that fixes it. The golden rule holds: **paste the full error to Claude.**

### The troubleshooting table

| What you see | Ask Claude |
|---|---|
| Build fails on Vercel but works locally | "The Vercel build fails with this error but `npm run dev` works. Here's the full log: …" (often a missing `<Suspense>` around `useSearchParams`) |
| Login redirects in a loop or to `/login?error=auth` | "Login fails with error=auth. Check app/auth/callback/route.ts and confirm my redirect URLs are added in Supabase and Google." |
| `/api/...` returns 401 | "This API call returns 401 unauthorized. Am I logged in, and is the server Supabase client reading the session cookie?" |
| Cron returns `{ "error": "forbidden" }` (403) | "The cron returns forbidden. Compare CRON_SECRET in my request to the one in Vercel's env vars." |
| `usersNotified: 0` | "The cron ran but notified nobody. Check: enabled users, push subscriptions, and whether thresholds are permissive." |
| No notification on iPhone | "No push on iPhone. Confirm iOS 16.4+, the app is added to the Home Screen, and apple-touch-icon is opaque." |
| Page is blank | "The page is blank. Open the browser console and read the first error to me; find it in my code and fix it." |

### Full-stack glossary

| Term | Meaning |
|---|---|
| **Frontend** | The part that runs in the browser — what you see and click. |
| **Backend** | The part that runs on a server — database, login, scheduled jobs. |
| **Full-stack** | An app that includes both. |
| **Framework** | A toolkit that structures an app for you. Here: **Next.js**. |
| **Component** | A reusable function that returns a piece of the screen (React). |
| **Server / Client Component** | Code that runs on the server vs in the browser (`"use client"`). |
| **API route** | A backend URL the frontend calls to read/write data. |
| **REST / GET / PUT** | A convention for API URLs; verbs meaning read / update. |
| **Database** | Where data is stored permanently. Here: Postgres, via **Supabase**. |
| **Schema / migration** | The shape of the tables / a file that creates them. |
| **RLS** | Row-Level Security — the DB rule that limits each user to their own rows. |
| **Auth** | Logging users in. Here: Supabase (Google + magic link). |
| **Session / cookie** | The proof, stored in the browser, that you're logged in. |
| **Middleware** | Code that runs before every request (refresh session, guard pages). |
| **Service worker** | A background script that can show notifications when the app is closed. |
| **Web Push / VAPID** | The tech for phone notifications / the keys that authorise them. |
| **PWA** | A web app installable to the home screen like a native app. |
| **Cron** | A scheduled job that runs on a timer. Here: **Vercel Cron**, daily. |
| **Environment variable** | A secret/config value (keys, URLs) kept out of the code. |
| **Deploy** | Putting your app on the internet. Here: **Vercel**. |

### Keep going

You've built a real full-stack app: a frontend, a database with security, authentication, an API, push notifications, and a scheduled job — and put it online. That's the same shape as countless production apps. Change the beach, change the rule, share the URL with friends — and keep Claude Code close as your pair programmer.

> **Agüita House · Sustainability Lab** — Las Palmas de Gran Canaria. Built with Claude Code by Nicola Gasparro & Vicente Matus. 🌊
