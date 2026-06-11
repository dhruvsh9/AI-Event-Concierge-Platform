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
