CREATE TABLE sat_sync (
  owner_id text PRIMARY KEY NOT NULL,
  revision integer NOT NULL CHECK (revision > 0),
  data text NOT NULL
);
