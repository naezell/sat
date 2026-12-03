CREATE TABLE IF NOT EXISTS skill_mastery_state (
  user_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  elo_theta REAL NOT NULL,
  attempt_count INTEGER NOT NULL CHECK (attempt_count >= 0),
  mastery_tier TEXT NOT NULL CHECK (mastery_tier IN ('exploring', 'building', 'exam_ready', 'verified_hard')),
  clean_hard_streak INTEGER NOT NULL CHECK (clean_hard_streak >= 0),
  next_retest_due_at TEXT,
  high_misses INTEGER NOT NULL CHECK (high_misses >= 0),
  source_revision INTEGER NOT NULL,
  model_version INTEGER NOT NULL,
  as_of_day TEXT NOT NULL,
  PRIMARY KEY (user_id, skill_id)
);
