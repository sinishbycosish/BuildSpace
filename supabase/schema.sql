create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  slug text not null unique,
  plan text not null default 'studio',
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'member', 'viewer')),
  primary key (workspace_id, user_id)
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  description text not null default '',
  status text not null default 'backlog',
  priority text not null default 'medium',
  tags text[] not null default '{}',
  due_date date,
  owner_id uuid references public.profiles(id) on delete set null,
  subtasks jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  folder text not null default 'Inbox',
  content text not null default '',
  summary text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.files (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  uploader_id uuid references public.profiles(id) on delete set null,
  storage_path text,
  name text not null,
  mime_type text,
  size_bytes bigint not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  role text not null default '',
  impact text not null default '',
  stack text[] not null default '{}',
  status text not null default 'draft',
  public_slug text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_chats (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null default 'Untitled chat',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.ai_chats(id) on delete cascade,
  role text not null check (role in ('system', 'user', 'assistant', 'tool')),
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  workspace_id uuid primary key references public.workspaces(id) on delete cascade,
  accent text not null default '#ff334e',
  wallpaper text not null default 'aurora',
  blur integer not null default 28,
  glass integer not null default 68,
  integrations jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  type text not null,
  value numeric,
  metadata jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.tasks enable row level security;
alter table public.notes enable row level security;
alter table public.files enable row level security;
alter table public.projects enable row level security;
alter table public.ai_chats enable row level security;
alter table public.ai_messages enable row level security;
alter table public.settings enable row level security;
alter table public.analytics_events enable row level security;

create policy "profiles_self_read" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_self_update" on public.profiles
  for update using (auth.uid() = id);

create policy "workspace_member_access" on public.workspaces
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = id and m.user_id = auth.uid()
    )
  );

create policy "members_visible_to_members" on public.workspace_members
  for select using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = workspace_members.workspace_id
      and m.user_id = auth.uid()
    )
  );

create policy "tasks_workspace_access" on public.tasks
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = tasks.workspace_id and m.user_id = auth.uid()
    )
  );

create policy "notes_workspace_access" on public.notes
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = notes.workspace_id and m.user_id = auth.uid()
    )
  );

create policy "files_workspace_access" on public.files
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = files.workspace_id and m.user_id = auth.uid()
    )
  );

create policy "projects_workspace_access" on public.projects
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = projects.workspace_id and m.user_id = auth.uid()
    )
  );

create policy "ai_chats_workspace_access" on public.ai_chats
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = ai_chats.workspace_id and m.user_id = auth.uid()
    )
  );

create policy "ai_messages_chat_access" on public.ai_messages
  for all using (
    exists (
      select 1
      from public.ai_chats c
      join public.workspace_members m on m.workspace_id = c.workspace_id
      where c.id = ai_messages.chat_id and m.user_id = auth.uid()
    )
  );

create policy "settings_workspace_access" on public.settings
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = settings.workspace_id and m.user_id = auth.uid()
    )
  );

create policy "analytics_workspace_access" on public.analytics_events
  for all using (
    exists (
      select 1 from public.workspace_members m
      where m.workspace_id = analytics_events.workspace_id and m.user_id = auth.uid()
    )
  );
