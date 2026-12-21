import { Pool } from "pg";

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
  demoRequestsTableReady?: Promise<void>;
};

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  "postgresql://grabfood:grabfood_secret@localhost:5432/grabfood_b2b";

const isLocalhost =
  connectionString.includes("localhost") || connectionString.includes("127.0.0.1");

export const pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString,
    ssl: isLocalhost ? false : { rejectUnauthorized: false },
    max: 5,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool;
}

export function ensureDemoRequestsTable(): Promise<void> {
  if (!globalForPg.demoRequestsTableReady) {
    globalForPg.demoRequestsTableReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS demo_requests (
          id SERIAL PRIMARY KEY,
          request_id TEXT NOT NULL UNIQUE,
          full_name TEXT NOT NULL,
          phone TEXT,
          email TEXT NOT NULL,
          company TEXT NOT NULL,
          business_type TEXT,
          job_title TEXT,
          locations TEXT,
          notes TEXT,
          source TEXT,
          status TEXT NOT NULL DEFAULT 'new',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS idx_demo_requests_created_at ON demo_requests (created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_demo_requests_status ON demo_requests (status);
        CREATE INDEX IF NOT EXISTS idx_demo_requests_email ON demo_requests (email);
      `)
      .then(() => undefined)
      .catch((err) => {
        globalForPg.demoRequestsTableReady = undefined;
        throw err;
      });
  }
  return globalForPg.demoRequestsTableReady;
}
