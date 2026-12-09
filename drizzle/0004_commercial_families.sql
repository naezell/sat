CREATE TABLE commercial_families (
  id TEXT PRIMARY KEY NOT NULL,
  parent_uid TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL
);
CREATE TABLE commercial_invites (
  token_hash TEXT PRIMARY KEY NOT NULL,
  family_id TEXT NOT NULL REFERENCES commercial_families(id),
  email TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE TABLE commercial_students (
  uid TEXT PRIMARY KEY NOT NULL,
  family_id TEXT NOT NULL UNIQUE REFERENCES commercial_families(id),
  label TEXT NOT NULL,
  joined_at INTEGER NOT NULL
);
CREATE TABLE commercial_orders (
  id TEXT PRIMARY KEY NOT NULL,
  family_id TEXT NOT NULL REFERENCES commercial_families(id),
  ends_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'expired', 'refunded')),
  payment_intent TEXT UNIQUE
);
CREATE UNIQUE INDEX commercial_one_open_order ON commercial_orders(family_id, ends_at)
WHERE status IN ('pending', 'paid');
CREATE TABLE commercial_refunds (payment_intent TEXT PRIMARY KEY NOT NULL);
