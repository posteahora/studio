-- The text people read under the video when it is published: written by the user's agent or by the user, and shown to the
-- user, who changes it and publishes it.
alter table public.projects
  add column post_text text check (char_length(post_text) <= 5000);
