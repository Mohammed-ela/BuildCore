# BuildCore

Personal coaching web app powered by AI. Helps you build discipline, track habits, plan your day, and measure progress over time.

**Live demo → [build-core-fl2ua727d-mohammeds-projects-fc3478d2.vercel.app](https://build-core-fl2ua727d-mohammeds-projects-fc3478d2.vercel.app)**

## Features

- **Tableau de bord** — Daily overview with habit completion, streak, and task progress
- **Coach IA** — Chat with an AI coach powered by Mistral for advice on discipline, nutrition, and training
- **Habitudes** — Track daily habits with streak display and 7-day weekly view
- **Planificateur** — Day planner with task priorities and progress tracking
- **Progrès** — Weekly and monthly analytics with bar and line charts
- **Profil** — Manage your name, email, and active goals

## Tech Stack

- [Next.js 16](https://nextjs.org) — App Router, Server Components
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Supabase](https://supabase.com) — Auth + PostgreSQL database
- [Mistral AI](https://mistral.ai) — Coach chat API
- [Recharts](https://recharts.org) — Data visualizations
- [Lucide React](https://lucide.dev) — Icons

## Setup

### 1. Clone and install

```bash
git clone <repo-url>
cd buildcore-app
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
MISTRAL_API_KEY=your_mistral_api_key
APP_URL=http://localhost:3000
```

### 3. Database setup

Run the migration in your Supabase project — paste `supabase/migrations/001_init.sql` into the Supabase SQL editor, or use the CLI:

```bash
supabase db push
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll be redirected to the login page.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
buildcore-app/
├── app/
│   ├── (auth)/          # Login and register pages
│   ├── (app)/           # Protected app pages
│   │   ├── tableau-de-bord/
│   │   ├── coach/
│   │   ├── habitudes/
│   │   ├── planificateur/
│   │   ├── progres/
│   │   └── profil/
│   └── api/chat/        # Mistral chat endpoint
├── components/
│   ├── layout/          # Sidebar, MobileNav
│   ├── dashboard/
│   ├── coach/
│   ├── habits/
│   ├── planner/
│   └── progress/
├── hooks/               # useChat, useHabits, useTasks
├── lib/
│   ├── supabase/        # Server and client helpers
│   └── ai/              # Mistral wrapper and prompts
├── types/               # TypeScript interfaces
└── supabase/
    ├── migrations/      # SQL schema
    └── seed.sql
```

## Deployment

Deploy on [Vercel](https://vercel.com):

1. Push your repo to GitHub
2. Import the project in Vercel
3. Add environment variables in project settings
4. Deploy — run the DB migration before or immediately after first deploy
