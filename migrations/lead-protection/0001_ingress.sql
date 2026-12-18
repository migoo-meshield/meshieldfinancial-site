CREATE TABLE IF NOT EXISTS lead_ingress (
  key TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL,
  hits INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS lead_ingress_expiration ON lead_ingress (expires_at);
