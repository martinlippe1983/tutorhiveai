# TutorHiveAI – MVP Requirements

**Tagline:** “AI-powered tutoring that grows with your child.”  
**Brand:** TutorHiveAI  
**Target Users:** Parents of KS1–KS2 children (initially), UK-based.

---

## 1. MVP Goal & Scope

### 1.1 Primary Goal

Build a **web-based MVP** where:

1. A **parent** can:
   - Sign up / log in.
   - Create one or more **child profiles**.
   - Let their child start a session with an **AI tutor** (e.g. KS1/KS2 Maths, KS2 SPAG).
   - Automatically receive a **weekly email summary** of what the child did.

2. A **child** can:
   - Use a simple chat interface (via parent’s account) to interact with an AI tutor that:
     - uses age-appropriate language,
     - explains concepts step-by-step,
     - stays within safe and curriculum-aligned boundaries.

### 1.2 In Scope (MVP)

- Web app (desktop + mobile web responsive).
- **Supabase** for:
  - Auth (email/password).
  - Database.
  - Storage (reserved, not required for v0).
  - Edge Functions + Cron (for weekly summaries).
- **OpenAI** for:
  - AI tutor chat.
  - Weekly summary text generation.
- **Resend** (or similar) for email.
- **Next.js + TypeScript** for frontend & API routes.

### 1.3 Out of Scope (for this MVP)

- Payments, plans, subscription gating.
- Multiple subjects beyond initial set (we’ll seed 3 tutors only).
- Worksheets/PDF generation.
- Detailed analytics dashboards.
- Mobile native apps (iOS/Android).
- Social login.
- Admin GUI for managing tutors and prompts (we’ll manage via DB directly).

---

## 2. User Roles

### 2.1 Parent (Primary Authenticated User)

- Signs up / logs in.
- Manages children.
- Starts sessions for each child.
- Receives weekly summary email.
- Sees a simple dashboard of children and their last activity.

### 2.2 Child (Indirect User)

- Does **not** have a separate login in MVP.
- Interacts with AI tutor via parent’s account (child switcher / selection).
- Sees a child-friendly chat interface.

---

## 3. Core User Flows

### 3.1 Parent Signup & Login

1. Parent visits home page.
2. Clicks **Sign Up**.
3. Enters email + password.
4. Account is created via Supabase Auth.
5. Automatically, a `profiles` row is created with `plan = 'free'`.
6. Parent is redirected to **Dashboard**.

### 3.2 Add Child Profile

1. On the Dashboard, parent sees “Add child”.
2. Parent enters:
   - Child name (required).
   - Year group (free text or select).
   - Key stage (KS1 / KS2, initial).
3. Child row is created in `children` table with `user_id = auth.uid()`.

### 3.3 Start a Tutor Session

1. From Dashboard, parent clicks on a child.
2. Child detail view shows available tutors (from `tutors` table).
3. Parent/child selects a tutor (e.g. “KS2 Maths Tutor”).
4. A new `sessions` row is created.
5. Child is taken to tutor chat UI for that `session_id`.

### 3.4 AI Tutor Chat

1. Child types a question/message.
2. Frontend sends message to `/api/tutor` with:
   - `session_id`
   - `child_id`
   - `tutor_id`
   - message content
3. Backend:
   - Checks that the session & child belong to the logged-in parent (via Supabase RLS).
   - Loads tutor system prompt.
   - Loads recent messages from `messages`.
   - Calls OpenAI Chat API.
   - Stores both the child message and AI reply in `messages`.
4. Frontend displays AI reply.

### 3.5 Weekly Summary Email

1. Once per week, a Supabase Edge Function runs (cron).
2. It:
   - Finds all parents with activity in the last 7 days.
   - For each child:
     - Fetches sessions/messages within the last 7 days.
     - Prepares a compact JSON summary (topics, frequency, trends).
   - Calls OpenAI to turn the JSON into a natural-language summary (per child).
   - Sends an email via Resend to each parent with:
     - Per-child summary.
3. Optionally stores summary text in `summaries` table.

---

## 4. Functional Requirements

### 4.1 Authentication & Profiles

- Use Supabase Auth (email/password only).
- On new user creation:
  - Create `profiles` row with:
    - `id = auth.users.id`
    - `plan = 'free'` (default)
- Login and signup must use secure flows (no plain-text password handling).

### 4.2 Child Management

- Parent can:
  - Create multiple children.
  - Edit child name, year group, and key stage.
  - Delete a child (cascades to sessions/messages/summaries via foreign keys).

- Validation:
  - `name` required.
  - `user_id` must match `auth.uid()`.

### 4.3 Tutor Management (MVP: Pre-seeded Only)

- `tutors` table is **not** editable via UI in MVP.
- Seed 3 tutors:
  - `maths_ks1` – KS1 Maths Tutor.
  - `maths_ks2` – KS2 Maths Tutor.
  - `spag_ks2` – KS2 SPAG Tutor.
- Each tutor has:
  - `id`, `name`, `subject`, `key_stage`, `system_prompt`.

### 4.4 Tutor Session Handling

- Parent/child selects a tutor from a list.
- System:
  - Creates new `sessions` row when starting a new session.
  - Loads existing messages when revisiting a session.
- Sessions are always scoped to:
  - one child
  - one tutor

### 4.5 AI Chat

- All AI interactions go through a secure backend route (`/api/tutor`).
- Requirements:
  - Use tutor-specific `system_prompt`.
  - Include child’s key stage & year group in the prompt context.
  - Enforce safety:
    - No adult topics.
    - No personal sensitive data storage outside `children` basic info.
    - If child asks for unsafe content, the AI must politely refuse and redirect.
- Responses:
  - Should be friendly, clear, step-by-step.
  - Should ask one question at a time when teaching.

### 4.6 Weekly Summary Emails

- Weekly cron triggers `weekly-summary` Edge Function.
- For each parent:
  - Group activity by child.
  - Summarise:
    - number of sessions.
    - general topics covered (e.g. fractions, spelling).
    - rough engagement pattern (e.g. 3 days active).
  - Use OpenAI to transform raw data into a parent-friendly summary.
- Send email via Resend with:
  - Subject line e.g. `Your child's week with TutorHiveAI`.
  - Body showing per-child summaries.
- Also write summary into `summaries` table (optional but recommended).

---

## 5. Non-Functional Requirements

- **Region/Data Residency:**  
  - Supabase project region must be in **EU** (e.g. Dublin/Frankfurt).
- **Performance:**  
  - Initial page loads < 2s on typical home broadband.
  - API responses for chat within OpenAI latency + 1s.
- **Security:**
  - RLS enforced on all user-accessible tables.
  - No direct cross-user access to children/sessions/messages.
- **Safety:**
  - All AI calls must include a strong safety system prompt.
  - Avoid any personally sensitive data beyond what’s stored in `children`.
- **Accessibility:**
  - Legible font sizes.
  - Good contrast on text.
- **Logging/Monitoring:**
  - At minimum, console logs in Edge Functions for debugging.

---

## 6. Tech Stack & Project Structure

### 6.1 Core Stack

- **Frontend & API:** Next.js (App Router), TypeScript.
- **Backend & DB:** Supabase (Postgres, Auth, Storage, Edge Functions).
- **AI:** OpenAI Chat Completions.
- **Email:** Resend (or similar).
- **Styling:** Any simple approach (Tailwind CSS or CSS Modules).

### 6.2 Suggested Project Structure

```text
tutorhiveai/
  app/
    layout.tsx
    page.tsx              # landing / home
    login/
      page.tsx
    signup/
      page.tsx
    dashboard/
      page.tsx
    children/
      [childId]/
        page.tsx          # child detail + tutors
    sessions/
      [sessionId]/
        page.tsx          # chat UI

  lib/
    supabaseClient.ts
    auth.ts
    api/
      tutorClient.ts      # helper for calling /api/tutor

  pages/api/
    tutor.ts              # AI chat endpoint (or in app/api)
    healthcheck.ts

  supabase/
    config.toml
    migrations/
    functions/
      weekly-summary/
        index.ts

  package.json
  MVPrequirements.md
  .env.local
(Next.js can use app/api routes instead of pages/api if preferred.)
7. Data Model
7.1 Tables
7.1.1 profiles (linked to Supabase auth.users)
Stores user-specific info like subscription plan.
sql
Copy code
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  plan text default 'free',
  created_at timestamptz default now()
);
Trigger to auto-create profile on signup:
sql
Copy code
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure handle_new_user();
7.1.2 children
sql
Copy code
create table if not exists children (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  year_group text,
  key_stage text,
  created_at timestamptz default now()
);
7.1.3 tutors
sql
Copy code
create table if not exists tutors (
  id text primary key,
  name text not null,
  subject text not null,
  key_stage text not null,
  system_prompt text not null,
  created_at timestamptz default now()
);
7.1.4 sessions
sql
Copy code
create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  child_id uuid references children(id) on delete cascade,
  tutor_id text references tutors(id),
  created_at timestamptz default now()
);
7.1.5 messages
sql
Copy code
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id) on delete cascade,
  role text not null,            -- 'user' or 'assistant'
  content text not null,
  created_at timestamptz default now()
);
7.1.6 scores (optional in MVP but included)
sql
Copy code
create table if not exists scores (
  id uuid primary key default gen_random_uuid(),
  child_id uuid references children(id),
  tutor_id text references tutors(id),
  topic text,
  score int,
  total int,
  created_at timestamptz default now()
);
7.1.7 summaries
sql
Copy code
create table if not exists summaries (
  id uuid primary key default gen_random_uuid(),
  child_id uuid references children(id),
  week_start date,
  summary_text text,
  created_at timestamptz default now()
);
8. Security (RLS) Requirements
8.1 Enable RLS
Enable RLS ON for:
children
sessions
messages
scores
summaries
8.2 Policies
children
sql
Copy code
create policy "Parents can select own children"
on children for select
using (auth.uid() = user_id);

create policy "Parents can insert own children"
on children for insert
with check (auth.uid() = user_id);

create policy "Parents can update own children"
on children for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
sessions
sql
Copy code
create policy "Parents see sessions for their children"
on sessions for select
using (
  exists (
    select 1 from children
    where children.id = sessions.child_id
      and children.user_id = auth.uid()
  )
);

create policy "Parents create sessions for their children"
on sessions for insert
with check (
  exists (
    select 1 from children
    where children.id = sessions.child_id
      and children.user_id = auth.uid()
  )
);
messages
sql
Copy code
create policy "Parents see messages for their sessions"
on messages for select
using (
  exists (
    select 1 from sessions
    join children on children.id = sessions.child_id
    where sessions.id = messages.session_id
      and children.user_id = auth.uid()
  )
);

create policy "Parents insert messages for their sessions"
on messages for insert
with check (
  exists (
    select 1 from sessions
    join children on children.id = sessions.child_id
    where sessions.id = messages.session_id
      and children.user_id = auth.uid()
  )
);
scores (if used)
sql
Copy code
create policy "Parents see scores for their children"
on scores for select
using (
  exists (
    select 1 from children
    where children.id = scores.child_id
      and children.user_id = auth.uid()
  )
);

create policy "Parents insert scores for their children"
on scores for insert
with check (
  exists (
    select 1 from children
    where children.id = scores.child_id
      and children.user_id = auth.uid()
  )
);
summaries
sql
Copy code
create policy "Parents see summaries for their children"
on summaries for select
using (
  exists (
    select 1 from children
    where children.id = summaries.child_id
      and children.user_id = auth.uid()
  )
);

create policy "Parents insert summaries for their children"
on summaries for insert
with check (
  exists (
    select 1 from children
    where children.id = summaries.child_id
      and children.user_id = auth.uid()
  )
);
9. AI Tutor Configuration (MVP)
9.1 Tutors to Seed
Insert into tutors:
maths_ks1
maths_ks2
spag_ks2
Each with a system prompt like:
text
Copy code
You are a friendly, patient UK primary school tutor teaching [SUBJECT] at [KEY STAGE].
You are helping a child aged [X] years. Use simple, encouraging language.
Teach step-by-step. Ask one question at a time. Focus on the UK national curriculum.
Do not discuss adult topics, violence, medical advice, or anything unsafe.
If the child asks about something unsafe or personal, gently refuse and suggest they talk to a trusted adult.
Always stay positive and supportive.
The AI API route should replace [SUBJECT], [KEY STAGE], [X] using tutor + child data.
10. API & Backend Requirements
10.1 /api/tutor (chat endpoint)
Method: POST
Body:
session_id
child_id
tutor_id
message (string)
Flow:
Validate user is logged in.
Confirm session belongs to a child belonging to auth.uid() (RLS + server-side check).
Fetch tutor and system prompt.
Load recent messages from messages for context.
Call OpenAI Chat Completion.
Save child message (role = 'user') and AI message (role = 'assistant').
Return AI message to the client.
10.2 weekly-summary Edge Function
Triggered by Supabase schedule (cron) once a week.
Steps:
Query sessions/messages from last 7 days.
Group by parent + child.
Build JSON summary per child (topics, frequency).
Call OpenAI to turn JSON into natural-language summary.
Save summary into summaries table.
Send email via Resend to each parent.
11. Environment Variables (MVP)
NEXT_PUBLIC_SUPABASE_URL
SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY (server-side only)
OPENAI_API_KEY
RESEND_API_KEY (or equivalent)
All must be configured in:
.env.local for Next.js
Supabase Edge Functions environment (if needed).
12. Minimum UI Screens
12.1 Landing Page (/)
Logo + tagline.
Brief explanation.
CTA: “Get started” → signup.
12.2 Signup (/signup)
Email, password.
Supabase signup.
On success → Dashboard.
12.3 Login (/login)
Email, password.
Supabase login.
On success → Dashboard.
12.4 Dashboard (/dashboard)
List of children.
Button: “Add child”.
For each child: “View” to go to child page.
12.5 Child Detail (/children/[childId])
Show child info.
List available tutors (3 for MVP).
Button: “Start session” for each tutor.
12.6 Session Chat (/sessions/[sessionId])
Chat window:
Scrollable messages.
Input box + send button.
Shows tutor name and child’s name.
Uses /api/tutor for messaging.
13. Future Extensions (Not in MVP but design-friendly)
Stripe payments and plan upgrades using profiles.plan.
Additional subjects & key stages.
Quizzes, worksheets, and PDF exports.
Parent dashboard with charts.
Separate child-facing view (with PIN, no parent UI).
End of MVPrequirements.md