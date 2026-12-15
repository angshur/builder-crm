import { timingSafeEqual } from "node:crypto";
import { listSignups, saveSignup } from "@/lib/store";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const REACH = ["0-5", "5-20", "20+"];
const UNSENT = ["a lot", "a few", "none"];

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }
  // Honeypot: real people never see this field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const email = clean(body.email, 320).toLowerCase();
  if (!EMAIL.test(email)) {
    return Response.json({ error: "That email doesn't look right." }, { status: 400 });
  }
  const weekly = clean(body.weekly_reach, 10);
  const unsent = clean(body.unsent, 10);
  try {
    const isNew = await saveSignup({
      email,
      building: clean(body.building, 300),
      weekly_reach: REACH.includes(weekly) ? weekly : "",
      unsent: UNSENT.includes(unsent) ? unsent : "",
    });
    return Response.json({ ok: true, already: !isNew });
  } catch (e) {
    console.error("signup failed", e);
    return Response.json({ error: "Couldn't save that. Please try again." }, { status: 500 });
  }
}

/** CSV export for the owner: GET /api/signup?key=EXPORT_KEY */
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key") ?? "";
  const want = process.env.EXPORT_KEY ?? "";
  const ok =
    want.length > 0 &&
    key.length === want.length &&
    timingSafeEqual(Buffer.from(key), Buffer.from(want));
  if (!ok) return new Response("Not found", { status: 404 });
  const rows = await listSignups();
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [
    "email,building,weekly_reach,unsent,created_at",
    ...rows.map((r) =>
      [r.email, r.building, r.weekly_reach, r.unsent, r.created_at].map(esc).join(","),
    ),
  ].join("\n");
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8" } });
}
