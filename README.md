# Campus Operator

**The student operating system for clarity and execution.**

Campus Operator gives students a structured path from "I don't know what to do" to "I have proof of work." Built around 4-week tracks, weekly check-ins, and peer accountability.

---

## The Problem

Most students don't have a productivity problem. They have a **decision paralysis + execution gap** problem.

- They don't know which path to choose
- They overconsume content, under-execute
- They set vague goals with no follow-through
- They operate alone with no accountability pressure

Campus Operator solves this with three forcing functions:

1. **Decision** — choose a clear track in 5 minutes
2. **Action** — execute 3 focused tasks per week, no more
3. **Visibility** — check in weekly with your accountability pod

---

## Features

| Feature | What it does |
|---|---|
| **Onboarding Engine** | 5-minute intake maps you to 2–3 paths based on interests, skills, and time |
| **4-Week Roadmaps** | Each track has a week-by-week plan with concrete weekly outcomes |
| **Weekly Execution Loop** | 3 tasks per week with skip/carry-forward and progress tracking |
| **Weekly Check-In** | Submit done/partial/struggling each week to advance to the next |
| **Accountability Pods** | 6-person groups with weekly status visibility (no chat) |
| **Build Log** | Log proof-of-work entries across the 4 weeks |
| **Profile** | Auto-generated summary of your track, completions, and outputs |
| **Streak Tracking** | Consecutive weeks completed |

---

## Tracks

| Track | Proof of Work |
|---|---|
| Consulting | Business teardown + recommendation |
| Product | PRD + clickable prototype |
| Finance | Investment memo or sector map |
| Startups | Landing page + 10 user interviews |
| Marketing | Campaign with published numbers |
| UX Design | Redesign with before/after screens |
| Technical Builder | Working tool with a 60-second demo |

---

## Getting Started

**Requirements:** [Bun](https://bun.sh) (or any static file server)

```bash
git clone https://github.com/rish106-hub/campus-operator.git
cd campus-operator
bun run start
```

Open [http://127.0.0.1:4177](http://127.0.0.1:4177)

No build step. No dependencies. Works offline after first load.

**Alternative: any static file server**

```bash
npx serve .
# or
python3 -m http.server 4177
```

---

## How It Works

### Step 1 — Onboarding (5 min)

Fill in your interests, current skills, weekly time available, and near-term goal. The system maps you to 2–3 recommended paths.

### Step 2 — Choose a Path

Pick one 4-week track. Each track has a clear end output — something you can put on a resume or portfolio.

### Step 3 — Weekly Execution Loop

Every week:
- The system shows 3 tasks for the current week
- Mark them done, or skip with a reason
- Submit your weekly check-in (done / partial / struggling)
- Advance to the next week's tasks

### Step 4 — Pod Accountability

You're in a pod of 6 people. Every week, your check-in status is visible to your pod. No chat. Just accountability.

### Step 5 — Profile

Everything you complete builds your proof-of-work profile. Copy it and send it anywhere.

---

## Project Structure

```
campus-operator/
├── index.html      # App shell and all views
├── app.js          # State management, logic, rendering
├── styles.css      # Design system and component styles
├── server.ts       # Bun static file server
├── PRD.md          # Full product requirements document
├── SCHEMA.md       # Supabase schema for future backend
└── SCREENS.md      # Screen map reference
```

---

## Tech Stack

- **Frontend** — Vanilla HTML, CSS, JavaScript (ES Modules)
- **Server** — Bun static file server (zero dependencies)
- **Storage** — Browser `localStorage` (no backend required for MVP)
- **Design** — Custom CSS design system with Inter font

---

## Roadmap

- [ ] Supabase backend (auth + cross-device persistence)
- [ ] Weekly check-in push notifications
- [ ] Real pod matching with live users
- [ ] AI-powered roadmap generation (OpenAI / Deepseek)
- [ ] Export profile as shareable link or PDF
- [ ] Mobile app (React Native / Expo)

---

## Contributing

This is an early 0→1 MVP. If you're a student builder and want to contribute:

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes
4. Open a PR with a clear description of what and why

---

## License

MIT
