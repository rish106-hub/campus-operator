# Campus Operator Backend Schema

Use Supabase when moving beyond the local prototype.

## profiles

- id uuid primary key
- email text unique
- full_name text
- campus text
- year text
- interests text[]
- skills text[]
- time_per_week_hours integer
- confidence text
- near_term_goal text
- chosen_path_id uuid null
- streak_count integer default 0
- created_at timestamptz

## paths

- id uuid primary key
- user_id uuid references profiles(id)
- title text
- fit_reason text
- difficulty text
- proof_of_work text
- created_at timestamptz

## roadmap_weeks

- id uuid primary key
- path_id uuid references paths(id)
- week_number integer
- outcome text
- actions text[]

## weekly_goals

- id uuid primary key
- user_id uuid references profiles(id)
- path_id uuid references paths(id)
- week_start date
- title text
- completed boolean default false
- completed_at timestamptz null

## build_logs

- id uuid primary key
- user_id uuid references profiles(id)
- title text
- description text
- link text null
- skills text[]
- created_at timestamptz

## groups

- id uuid primary key
- name text
- campus text
- created_by uuid references profiles(id)
- created_at timestamptz

## group_members

- group_id uuid references groups(id)
- user_id uuid references profiles(id)
- role text
- joined_at timestamptz

## check_ins

- id uuid primary key
- group_id uuid references groups(id)
- user_id uuid references profiles(id)
- week_start date
- status text
- win text
- blocker text
- created_at timestamptz

