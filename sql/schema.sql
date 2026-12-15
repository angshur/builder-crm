-- Created automatically on the first signup; kept here for reference.
CREATE TABLE IF NOT EXISTS signups (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  building TEXT,
  weekly_reach TEXT,
  unsent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
