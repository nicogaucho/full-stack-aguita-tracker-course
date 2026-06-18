# Before the workshop — student prerequisites

The **Full-Stack Surf Tracker** workshop builds a real app that lives partly on
your laptop and partly in the cloud. That means a little more setup than a
static page. **Please do everything below before the session** — installing
tools and creating accounts is the one part where doing it live wastes everyone's
time.

Budget ~30 minutes. If you get stuck, bring your laptop early and a helper will
sort it in minutes.

---

## 1. Tools on your laptop

| Tool | What it's for | Install | Verify (in a terminal) |
|---|---|---|---|
| **VS Code** | Your code editor + built-in terminal | <https://code.visualstudio.com> | A window opens with a sidebar |
| **Node.js 22 (LTS)** | Runs Next.js (the framework) | <https://nodejs.org> | `node -v` → `v22.x.x` (or higher) |
| **npm** | Installs project packages (ships with Node) | (comes with Node) | `npm -v` → a number |
| **git** | Tracks code & deploys it | <https://git-scm.com> (preinstalled on macOS) | `git --version` → a number |
| **Claude Code** | Your AI pair programmer | <https://claude.com/claude-code> | `claude --version` → a number |

> **Node version matters.** Next.js 15 needs a modern Node. If `node -v` shows
> v18 or lower, install the **22 LTS** build before the workshop.

---

## 2. Free accounts to create

All free tiers — no credit card needed for the workshop.

| Account | Why you need it | Sign up |
|---|---|---|
| **Claude** | To use Claude Code | <https://claude.ai> |
| **GitHub** | Stores your code; Vercel deploys from it | <https://github.com> |
| **Supabase** | Your cloud **database** + **login** service | <https://supabase.com> |
| **Vercel** | Hosts the app on a real URL + runs the daily robot | <https://vercel.com> |
| **Google** | So the app can offer "Sign in with Google" | (you already have one) |

> **Tip:** sign into GitHub, Supabase, and Vercel **with your GitHub account**
> where offered — fewer passwords, and Vercel connects to GitHub instantly.

You do **not** need to create the Supabase project or the Vercel project ahead
of time — we do that together in Units 3 and 4. Just have the accounts ready.

---

## 3. Keys & secrets you'll generate during the workshop

You don't need these now — this is just so nothing surprises you. We'll make
them together at the relevant step:

- **VAPID keys** (for push notifications) — generated with
  `npx web-push generate-vapid-keys` in **Step 12**.
- **`CRON_SECRET`** (protects the daily robot) — any long random string, set in
  **Step 13/14**.
- **Supabase keys** (Project URL, anon key, service-role key) — copied from your
  Supabase dashboard in **Step 8**.

These all live in a local `.env.local` file (never committed) and, once
deployed, in Vercel's project settings.

> **One safety rule, learn it now:** your **Google OAuth** client id/secret and
> your **service-role key** are powerful. They go in the Supabase dashboard or in
> environment variables **only** — never pasted into code or pushed to GitHub.

---

## 4. Nice to have

- A **phone** (iPhone on iOS 16.4+ or any Android) to receive a real push
  notification at the end. iPhone push requires adding the app to the Home
  Screen — we'll cover it.
- Headphones, and a charged laptop. We'll be running a dev server all session.

---

## You're ready when…

- [ ] `node -v` → **v22+**
- [ ] `npm -v` and `git --version` → both reply with a number
- [ ] `claude --version` → replies with a number (and you can log in)
- [ ] You can sign into **GitHub**, **Supabase**, and **Vercel** in the browser
- [ ] VS Code opens and you can open **Terminal → New Terminal**

See you at **Agüita House · Sustainability Lab**. 🌊
