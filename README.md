# Church Automation

Next.js app for Children's Church attendance, member management, and birthday engagement.

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and fill:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

4. Restart the dev server.

## What is connected

- `Members` page reads/writes from `members` table.
- `Attendance` page reads/writes by service from `attendance` table.
- If env vars are missing, the app falls back to local default demo data.
