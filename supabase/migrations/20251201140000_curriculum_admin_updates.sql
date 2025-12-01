-- Admin role flag on profiles
alter table public.profiles
    add column if not exists is_admin boolean not null default false;

-- Enrich learning objectives metadata
alter table public.learning_objectives
    add column if not exists code text,
    add column if not exists description text,
    add column if not exists tags text[],
    add column if not exists state text not null default 'draft',
    add column if not exists version integer not null default 1,
    add column if not exists created_by uuid references auth.users(id) on delete set null,
    add column if not exists updated_by uuid references auth.users(id) on delete set null;

-- Normalise existing data before constraint changes
update public.learning_objectives
set ks_stage = 'ks1_year1'
where coalesce(ks_stage, '') in ('', 'KS1', 'ks1');

update public.learning_objectives
set state = 'draft'
where state is null;

update public.learning_objectives
set difficulty_level = 2
where difficulty_level is null;

update public.learning_objectives
set is_active = case when state = 'published' then true else false end;

-- Tighten column defaults and nullability
alter table public.learning_objectives
    alter column ks_stage set default 'ks1_year1',
    alter column ks_stage set not null,
    alter column difficulty_level set default 2,
    alter column difficulty_level set not null,
    alter column is_active set default false;

-- Business rule constraints
alter table public.learning_objectives
    add constraint learning_objectives_curriculum_area_check
        check (curriculum_area in ('phonics','reading','writing','number','calculation','shape_space_measure','science','other')) not valid;

alter table public.learning_objectives
    add constraint learning_objectives_state_check
        check (state in ('draft','published','retired')) not valid;

alter table public.learning_objectives
    add constraint learning_objectives_active_state_check
        check ((state = 'published' and is_active = true) or (state in ('draft','retired') and is_active = false)) not valid;

alter table public.learning_objectives
    add constraint learning_objectives_difficulty_check
        check (difficulty_level between 1 and 5) not valid;

alter table public.learning_objectives
    add constraint learning_objectives_objective_text_length
        check (char_length(objective_text) between 20 and 250) not valid;

alter table public.learning_objectives
    add constraint learning_objectives_description_length
        check (description is null or char_length(description) <= 500) not valid;

alter table public.learning_objectives
    add constraint learning_objectives_objective_text_no_html
        check (position('<' in objective_text) = 0 and position('>' in objective_text) = 0) not valid;

alter table public.learning_objectives
    add constraint learning_objectives_description_no_html
        check (description is null or (position('<' in description) = 0 and position('>' in description) = 0)) not valid;

alter table public.learning_objectives
    validate constraint learning_objectives_curriculum_area_check;

alter table public.learning_objectives
    validate constraint learning_objectives_state_check;

alter table public.learning_objectives
    validate constraint learning_objectives_active_state_check;

alter table public.learning_objectives
    validate constraint learning_objectives_difficulty_check;

alter table public.learning_objectives
    validate constraint learning_objectives_objective_text_length;

alter table public.learning_objectives
    validate constraint learning_objectives_description_length;

alter table public.learning_objectives
    validate constraint learning_objectives_objective_text_no_html;

alter table public.learning_objectives
    validate constraint learning_objectives_description_no_html;

create unique index if not exists learning_objectives_code_key
    on public.learning_objectives (code)
    where code is not null;

create index if not exists learning_objectives_curriculum_area_idx
    on public.learning_objectives (curriculum_area);

create index if not exists learning_objectives_ks_stage_idx
    on public.learning_objectives (ks_stage);

create index if not exists learning_objectives_state_idx
    on public.learning_objectives (state);

create index if not exists learning_objectives_active_idx
    on public.learning_objectives (is_active)
    where is_active = true;

-- Allow admins to manage objectives via RLS
drop policy if exists "Admins manage objectives" on public.learning_objectives;

create policy "Admins manage objectives"
    on public.learning_objectives
    for all
    to authenticated
    using (
        exists (
            select 1
            from public.profiles p
            where p.id = auth.uid()
              and p.is_admin = true
        )
    )
    with check (
        exists (
            select 1
            from public.profiles p
            where p.id = auth.uid()
              and p.is_admin = true
        )
    );

drop policy if exists "Admins view session objectives" on public.session_objectives;

create policy "Admins view session objectives"
    on public.session_objectives
    for select
    to authenticated
    using (
        exists (
            select 1
            from public.profiles p
            where p.id = auth.uid()
              and p.is_admin = true
        )
    );
