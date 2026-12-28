-- The user presses "Send to Claude" on the project page, and the agent in their chat may be waiting for it:
-- until when it is (renewed every few seconds while it is), and what was pressed that it has not been told yet.
alter table public.projects
  add column agent_waiting_until timestamptz,
  add column pressed text check (pressed in ('changes', 'video')),
  add column pressed_at timestamptz;
