/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's name from the portfolio contact form
  - `email` (text, not null) — visitor's reply-to email
  - `message` (text, not null) — the message body
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` (visitors submit the form without signing in).
- No SELECT grant for anon/authenticated: messages stay private (only service_role / the owner can read them).
- INSERT-only policy for anon + authenticated: anyone can send a message, nobody can read or change messages through the public API.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anyone_can_send_contact_message" ON contact_messages;
CREATE POLICY "anyone_can_send_contact_message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);