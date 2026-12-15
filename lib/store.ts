import { promises as fs } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

export type Signup = {
  email: string;
  building: string;
  weekly_reach: string;
  unsent: string;
  created_at?: string;
};

const FILE = path.join(process.cwd(), ".data", "signups.json");
let tableReady = false;

function db() {
  const url = process.env.DATABASE_URL;
  return url ? neon(url) : null;
}

async function ensureTable(sql: NonNullable<ReturnType<typeof db>>) {
  if (tableReady) return;
  await sql`CREATE TABLE IF NOT EXISTS signups (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    building TEXT,
    weekly_reach TEXT,
    unsent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  tableReady = true;
}

async function readFile(): Promise<Signup[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

/** Saves a signup. Returns false if the email was already on the list. */
export async function saveSignup(s: Signup): Promise<boolean> {
  const sql = db();
  if (sql) {
    await ensureTable(sql);
    const rows = (await sql`
      INSERT INTO signups (email, building, weekly_reach, unsent)
      VALUES (${s.email}, ${s.building}, ${s.weekly_reach}, ${s.unsent})
      ON CONFLICT (email) DO NOTHING
      RETURNING id`) as unknown[];
    return rows.length > 0;
  }
  if (process.env.VERCEL) throw new Error("DATABASE_URL is not set");
  const all = await readFile();
  if (all.some((x) => x.email === s.email)) return false;
  all.push({ ...s, created_at: new Date().toISOString() });
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(all, null, 2));
  return true;
}

export async function listSignups(): Promise<Signup[]> {
  const sql = db();
  if (sql) {
    await ensureTable(sql);
    return (await sql`
      SELECT email, building, weekly_reach, unsent, created_at
      FROM signups ORDER BY created_at`) as Signup[];
  }
  return readFile();
}
