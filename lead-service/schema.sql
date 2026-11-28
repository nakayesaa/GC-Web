CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY, company TEXT NOT NULL, email TEXT NOT NULL,
  name TEXT NOT NULL, sector TEXT NOT NULL, project TEXT NOT NULL,
  type TEXT NOT NULL, message TEXT NOT NULL, utm_source TEXT NOT NULL,
  created_at TEXT NOT NULL, notified_at TEXT
);
CREATE INDEX IF NOT EXISTS pending_notifications ON leads(created_at) WHERE notified_at IS NULL;
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY, event TEXT NOT NULL, project TEXT NOT NULL,
  detail TEXT NOT NULL, utm_source TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS events_by_date ON events(created_at, event);
CREATE TABLE IF NOT EXISTS rate_windows (
  key TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL
);
