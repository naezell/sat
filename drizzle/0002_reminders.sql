CREATE TABLE IF NOT EXISTS sat_push_devices (
  endpoint TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  subscription TEXT NOT NULL,
  zone TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  retests INTEGER NOT NULL,
  debriefs INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  last_test_at INTEGER NOT NULL DEFAULT 0,
  last_attempt_at INTEGER NOT NULL DEFAULT 0,
  last_sent_day TEXT,
  retest_key TEXT,
  debrief_key TEXT
);
CREATE INDEX IF NOT EXISTS sat_push_owner ON sat_push_devices(owner_id);
