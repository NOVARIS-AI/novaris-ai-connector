PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS provider_credentials (
 id TEXT PRIMARY KEY, provider TEXT NOT NULL, label TEXT NOT NULL, base_url TEXT NOT NULL,
 kind TEXT NOT NULL CHECK(kind IN ('openai','gemini')), secret_cipher TEXT NOT NULL, secret_iv TEXT NOT NULL,
 models_json TEXT NOT NULL DEFAULT '[]', health TEXT NOT NULL DEFAULT 'unknown',
 enabled INTEGER NOT NULL DEFAULT 1, priority INTEGER NOT NULL DEFAULT 0,
 cooldown_until INTEGER, last_error TEXT, created_at INTEGER NOT NULL, last_probe INTEGER
);
CREATE TABLE IF NOT EXISTS plan_credentials (
 plan TEXT NOT NULL CHECK(plan IN ('free','plus','pro')), credential_id TEXT NOT NULL REFERENCES provider_credentials(id) ON DELETE CASCADE,
 PRIMARY KEY(plan,credential_id)
);
CREATE TABLE IF NOT EXISTS customer_keys (
 id TEXT PRIMARY KEY, key_hash TEXT NOT NULL UNIQUE, key_prefix TEXT NOT NULL, label TEXT NOT NULL,
 plan TEXT NOT NULL CHECK(plan IN ('free','plus','pro')), monthly_limit INTEGER NOT NULL,
 used_units INTEGER NOT NULL DEFAULT 0, period TEXT NOT NULL, revoked INTEGER NOT NULL DEFAULT 0,
 created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS admin_sessions (
 token_hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_customer_keys_hash ON customer_keys(key_hash);
CREATE INDEX IF NOT EXISTS idx_plan_credentials_plan ON plan_credentials(plan);

CREATE TABLE IF NOT EXISTS admin_login_attempts (
 ip_hash TEXT NOT NULL, attempted_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_login_attempts_ip_time ON admin_login_attempts(ip_hash,attempted_at);

CREATE TABLE IF NOT EXISTS admin_oidc_transactions (
  state_hash TEXT PRIMARY KEY,
  verifier TEXT NOT NULL,
  nonce TEXT NOT NULL,
  browser_hash TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS admin_oidc_transactions_expiry_idx ON admin_oidc_transactions(expires_at);
