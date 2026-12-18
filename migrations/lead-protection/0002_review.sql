
CREATE TABLE lead_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  retention_days INTEGER NOT NULL CHECK (retention_days BETWEEN 7 AND 90)
);
INSERT INTO lead_settings VALUES (1, 30);
CREATE TABLE lead_reviews (
  id TEXT PRIMARY KEY,
  classification TEXT NOT NULL,
  reason TEXT NOT NULL,
  source TEXT NOT NULL,
  fingerprint TEXT,
  reply_email TEXT,
  decision TEXT CHECK(decision IN ('approve','reject')),
  decided_at INTEGER,
  decided_by TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX lead_reviews_created ON lead_reviews(created_at);
CREATE INDEX lead_reviews_fingerprint ON lead_reviews(fingerprint, decided_at);
CREATE TABLE lead_rules (
  email TEXT PRIMARY KEY,
  decision TEXT NOT NULL CHECK(decision IN ('allow','block'))
);
CREATE TABLE lead_admin_audit (
  id INTEGER PRIMARY KEY,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  reference TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX lead_admin_audit_created ON lead_admin_audit(created_at);
