CREATE TABLE IF NOT EXISTS sat_tutor_hints (
  owner_id TEXT NOT NULL,
  day TEXT NOT NULL,
  attempt_id TEXT NOT NULL,
  move TEXT NOT NULL,
  ai INTEGER NOT NULL,
  PRIMARY KEY (owner_id, day, attempt_id)
);
