-- Count calls only. Never store student explanations or model replies.
ALTER TABLE sat_tutor_hints ADD COLUMN turns INTEGER NOT NULL DEFAULT 0;
