# AI Event Concierge

A functional Next.js app that turns a natural language corporate offsite request into an OpenAI-generated venue proposal, then stores every request and result in Supabase.

## Features

- Natural language event search form
- `POST /api/propose-venue` OpenAI proposal generation
- Strict JSON parsing and validation with Zod
- Supabase persistence for request history
- `GET /api/proposals` persisted history endpoint
- Current proposal and previous searches displayed as professional cards
- Loading state while AI is planning

## Environment

Copy `.env.example` to `.env.local` and fill in the values:

```env
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

`OPENAI_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are used only by server routes.

## Database

Run `supabase-schema.sql` in your Supabase SQL editor:

```sql
create table if not exists venue_proposals (
  id uuid primary key default gen_random_uuid(),
  user_request text not null,
  venue_name text not null,
  location text not null,
  estimated_cost text not null,
  why_it_fits text not null,
  created_at timestamptz default now()
);

create index if not exists venue_proposals_created_at_idx
  on venue_proposals (created_at desc);
```

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Test Prompt

```txt
A 10-person leadership retreat in the mountains for 3 days with a $4k budget
```
