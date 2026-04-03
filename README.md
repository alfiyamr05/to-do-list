# Todo App

A full-stack personal task manager built with Next.js and Supabase.

## Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project with:
  - Email/password auth enabled (Authentication > Providers)
  - The `tasks` table created by running `supabase/schema.sql` in the SQL editor

## Setup

1. Copy the example env file and fill in your Supabase credentials:

   ```bash
   cp .env.local.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Running

```bash
npm run dev        # development server at http://localhost:3000
npm run build      # production build
npm test           # unit tests (no Supabase needed)
npm run test:e2e   # integration tests (requires dev server + Supabase credentials)
```
