/* course-data.js — Full-Stack Surf Tracker · Agüita House Sustainability Lab */
window.COURSE = {
  "slug": "full-stack-surf",
  "badge": "Workshop · Next.js · Supabase · Web Push · Claude Code",
  "title": "Full-Stack Surf Tracker",
  "accent": "#5184a8",
  "acc2": "#e7eef3",
  "authors": "Nicola Gasparro & Vicente Matus",
  "heroImage": "assets/final.png",
  "pdfUrl": "",
  "welcome": "Go beyond a static page: build a real <strong>full-stack app</strong> — a live ocean dashboard for <strong>La Cícer Beach</strong> that sends you a <strong>push notification</strong> when it's a good time to surf. Next.js + Supabase + Web Push, all written with <strong>Claude Code</strong>. You'll build the frontend, the database, the API, the login, and a daily robot that checks the waves for you. Agüita House · Sustainability Lab · Las Palmas de Gran Canaria.",
  "units": [
    {
      "name": "Unit 1 — Get Ready",
      "lessons": [
        {
          "title": "Welcome — the full-stack app you'll build",
          "subtitle": "A live ocean dashboard that also texts your phone when the surf is good. Frontend, database, login, and a daily robot — all built from zero with Claude Code.",
          "objective": "Understand what a full-stack app is, what the finished tracker does (dashboard + push notifications), and the journey across the four units.",
          "tags": ["Welcome", "Full-Stack", "Push Notifications", "PWA"]
        },
        {
          "title": "Your toolkit & accounts",
          "subtitle": "VS Code, Node 22, the terminal, Claude Code — plus the free accounts that make a full-stack app possible: Supabase and Vercel.",
          "objective": "Install and verify VS Code, Node 22, Claude Code, and create the Supabase, Vercel, and GitHub accounts you'll need. (Full checklist in PREREQUISITES.md.)",
          "tags": ["VS Code", "Node 22", "Supabase", "Vercel"]
        },
        {
          "title": "Meet Claude Code — your pair programmer",
          "subtitle": "An expert developer sitting next to you. You describe what you want in plain language; it writes and edits real files across the whole project.",
          "objective": "Open Claude Code inside VS Code, understand how an AI coding agent reads and edits a project, and learn the golden rule of prompting: be specific.",
          "tags": ["Claude Code", "AI Agent", "Prompts", "Golden Rule"]
        },
        {
          "title": "The architecture — anatomy of a full-stack app",
          "subtitle": "Browser, server, database, an external weather API, and a scheduled job. Five pieces, one data flow — see how they talk before you build them.",
          "objective": "Explain the role of Next.js, Supabase (Auth + Postgres), Open-Meteo, Web Push, and Vercel Cron, and trace one request from the browser to the database and back.",
          "tags": ["Next.js", "Supabase", "Open-Meteo", "Cron"]
        }
      ]
    },
    {
      "name": "Unit 2 — Build the Frontend",
      "lessons": [
        {
          "title": "Step 1 — Create the Next.js project",
          "subtitle": "One command scaffolds a modern React app with the App Router and TypeScript. Run the dev server and see it live on localhost.",
          "objective": "Use create-next-app to scaffold the project, understand the app/ folder and the App Router, and run npm run dev on http://localhost:3000.",
          "tags": ["create-next-app", "App Router", "TypeScript", "npm run dev"]
        },
        {
          "title": "Step 2 — The Agüita design system",
          "subtitle": "Before any feature: the look. Design tokens, brand colors, and self-hosted fonts in globals.css give the whole app one consistent voice.",
          "objective": "Set up app/globals.css with CSS custom-property tokens (sea-blue, sunset-orange, sand) and self-hosted fonts, and understand why a design system comes first.",
          "tags": ["globals.css", "Design Tokens", "Fonts", "Brand"]
        },
        {
          "title": "Step 3 — The surf logic, part I: get the data",
          "subtitle": "lib/surf.ts is the brain shared by the whole app. It defines the beach, fetches two free weather feeds, and merges them into one tidy hourly list.",
          "objective": "Write LOCATION, fetchConditions(), mergeData(), and the helpers (compass, waveWord, fmt, dayKey) — and understand fetch, JSON, and async/await.",
          "tags": ["lib/surf.ts", "fetch", "mergeData", "Open-Meteo"]
        },
        {
          "title": "Step 4 — The surf logic, part II: the rule",
          "subtitle": "When is it actually good to surf? lowTideIndices finds the low tides, scoreDay scores every hour, and windowMessage writes the notification.",
          "objective": "Implement lowTideIndices(), scoreDay(), windowMessage(), and DEFAULT_PREFS — the four-condition rule (wave, tide, wind, daylight) that powers everything else.",
          "tags": ["scoreDay", "Low Tide", "Rule Engine", "DEFAULT_PREFS"]
        },
        {
          "title": "Step 5 — The dashboard",
          "subtitle": "The main screen comes alive: three condition cards, a day selector, the hourly table, and a banner that announces the next good surf window.",
          "objective": "Build app/components/Dashboard.tsx as a client component: render current conditions, day navigation, the hourly table, and the surf banner from the merged data.",
          "tags": ["React", "Dashboard.tsx", "Client Component", "State"]
        },
        {
          "title": "Step 6 — The tide chart on a canvas",
          "subtitle": "A smooth tide curve drawn pixel by pixel — no chart library — that marks the low-tide minima and shades the good-surf window.",
          "objective": "Build app/components/TideChart.tsx with the canvas 2D context, plot the tide curve, mark minima, and shade the scored window — and learn what devicePixelRatio is.",
          "tags": ["Canvas", "TideChart.tsx", "2D Context", "devicePixelRatio"]
        },
        {
          "title": "Step 7 — Header, layout & home page",
          "subtitle": "The brand header, the root layout (metadata, fonts, PWA hooks), and the home page that ties the dashboard together.",
          "objective": "Build SiteHeader.tsx, app/layout.tsx, and app/page.tsx, and understand the difference between a Server Component (page/layout) and a Client Component (dashboard).",
          "tags": ["layout.tsx", "page.tsx", "Server Components", "SiteHeader"]
        }
      ]
    },
    {
      "name": "Unit 3 — Build the Backend",
      "lessons": [
        {
          "title": "Step 8 — Set up Supabase",
          "subtitle": "Your database and login service in the cloud. Create the project, copy the keys into .env.local, and wire up the three Supabase clients.",
          "objective": "Create a Supabase project, fill .env.local, and add lib/supabase/{client,server,admin,env}.ts — and understand why a server, a browser, and an admin client all exist.",
          "tags": ["Supabase", ".env.local", "SSR Clients", "Service Role"]
        },
        {
          "title": "Step 9 — The database schema",
          "subtitle": "Four tables, Row-Level Security, and a trigger that sets up every new user automatically. This is your data model in one SQL file.",
          "objective": "Write supabase/migrations/0001_init.sql (profiles, surf_preferences, push_subscriptions, notifications_log) with RLS and the signup trigger, and understand why defaults are mirrored in DEFAULT_PREFS.",
          "tags": ["Postgres", "Migration", "RLS", "Trigger"]
        },
        {
          "title": "Step 10 — Authentication",
          "subtitle": "Sign in with Google or a magic link. A login page, a callback that exchanges the code for a session, and middleware that protects private pages.",
          "objective": "Build the login page + LoginForm, the auth/callback route, and middleware.ts, and understand sessions, cookies, and protecting the /settings route.",
          "tags": ["Auth", "OAuth", "Magic Link", "middleware.ts"]
        },
        {
          "title": "Step 11 — The preferences API",
          "subtitle": "Your first real API endpoints: read and update each user's surf thresholds — plus the Settings screen where they edit them.",
          "objective": "Build app/api/preferences/route.ts (GET/PUT) and the Settings UI (SettingsClient.tsx), and understand REST route handlers and how RLS keeps users to their own data.",
          "tags": ["API Routes", "GET/PUT", "REST", "Settings"]
        },
        {
          "title": "Step 12 — Web Push notifications",
          "subtitle": "Teach the app to send notifications to a phone — even when it's closed. VAPID keys, a service worker, and endpoints to save each device.",
          "objective": "Generate VAPID keys, build the push subscribe/unsubscribe routes, lib/push.ts, public/sw.js, and the PWA manifest/icons, and understand how Web Push and service workers work.",
          "tags": ["Web Push", "VAPID", "Service Worker", "PWA"]
        },
        {
          "title": "Step 13 — The daily robot (cron)",
          "subtitle": "The piece that makes it magic: a scheduled job that wakes up every morning, scores today's surf for every user, and pushes alerts.",
          "objective": "Build app/api/cron/check-surf/route.ts and vercel.json, secure it with CRON_SECRET, run scoreDay() per user, and prevent double-sends with notifications_log.",
          "tags": ["Vercel Cron", "check-surf", "CRON_SECRET", "Anti-Spam"]
        }
      ]
    },
    {
      "name": "Unit 4 — Ship & Make It Yours",
      "lessons": [
        {
          "title": "Step 14 — Deploy to Vercel",
          "subtitle": "From localhost to a real URL. Push to GitHub, import on Vercel, set the env vars, fix the redirect URLs, and watch the cron go live.",
          "objective": "Deploy the app on Vercel: set every environment variable, add the production redirect URLs in Supabase and Google, run a clean build, and confirm the cron is scheduled.",
          "tags": ["Deploy", "Vercel", "Env Vars", "Redirect URLs"]
        },
        {
          "title": "Step 15 — Test the whole loop",
          "subtitle": "Prove it end to end: log in, enable notifications, loosen the thresholds, trigger the cron by hand, and feel your phone buzz.",
          "objective": "Subscribe a device, set permissive preferences, trigger /api/cron/check-surf manually with the secret, read the JSON summary, and reset the anti-spam log to re-run.",
          "tags": ["Testing", "Manual Cron", "Push Test", "Demo"]
        },
        {
          "title": "Make it yours — your beach, your rule, your colors",
          "subtitle": "Point it at any beach on Earth, change what 'good surf' means, and repaint the brand. Three prompts, three superpowers.",
          "objective": "Change LOCATION, tune the rule thresholds (DEFAULT_PREFS + the migration defaults together), and restyle the design tokens in globals.css.",
          "tags": ["LOCATION", "Thresholds", "Theme", "Customization"]
        },
        {
          "title": "When things break + glossary",
          "subtitle": "Blank page? Auth redirect loop? Cron returns 403? No push? Every bug has a prompt that fixes it. Plus a full-stack glossary to keep close.",
          "objective": "Use the troubleshooting table to diagnose the most common full-stack failures, learn to paste full errors to Claude, and keep the glossary as you continue learning.",
          "tags": ["Debugging", "Troubleshooting", "Glossary", "Community"]
        }
      ]
    }
  ]
};
