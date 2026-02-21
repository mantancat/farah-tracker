import { neon } from "@neondatabase/serverless";

const TRACKER_ID = process.env.TRACKER_ID || "fareezy-default";
const DATABASE_URL =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL_NON_POOLING ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL;
const TOTAL_HOURS = 2000;

let schemaReadyPromise;

function getSqlClient() {
  if (!DATABASE_URL) {
    throw new Error("Missing DATABASE_URL (or POSTGRES_URL) environment variable");
  }
  if (DATABASE_URL.includes("...")) {
    throw new Error("DATABASE_URL is still a placeholder. Use your real Neon connection string.");
  }
  return neon(DATABASE_URL);
}

async function ensureSchema(sql) {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS tracker_sessions (
          tracker_id TEXT NOT NULL,
          hour_number INTEGER NOT NULL,
          completed_date DATE NOT NULL,
          added_seq INTEGER NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (tracker_id, hour_number)
        )
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_tracker_sessions_tracker_seq
        ON tracker_sessions (tracker_id, added_seq)
      `;
    })();
  }

  try {
    await schemaReadyPromise;
  } catch (error) {
    // Allow retry on next request if schema setup fails.
    schemaReadyPromise = undefined;
    throw error;
  }
}

function validateHour(value) {
  const hourNumber = Number(value);
  if (!Number.isInteger(hourNumber)) return null;
  if (hourNumber < 1 || hourNumber > TOTAL_HOURS) return null;
  return hourNumber;
}

function validateDate(value) {
  if (typeof value !== "string") return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  return value;
}

export async function GET() {
  try {
    const sql = getSqlClient();
    await ensureSchema(sql);
    const rows = await sql`
      SELECT hour_number, completed_date::text AS completed_date, added_seq
      FROM tracker_sessions
      WHERE tracker_id = ${TRACKER_ID}
      ORDER BY added_seq ASC
    `;

    const sessions = rows.map((row) => ({
      hourNumber: row.hour_number,
      completedDate: row.completed_date,
      addedSeq: row.added_seq
    }));

    return Response.json({ sessions });
  } catch (error) {
    return Response.json(
      { error: "Unable to load sessions", detail: String(error?.message || error) },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const sql = getSqlClient();
    await ensureSchema(sql);
    const body = await request.json();
    const hourNumber = validateHour(body?.hourNumber);
    const completedDate = validateDate(body?.completedDate);

    if (!hourNumber || !completedDate) {
      return Response.json({ error: "Invalid payload" }, { status: 400 });
    }

    const rows = await sql`
      WITH next_seq AS (
        SELECT COALESCE(MAX(added_seq), 0) + 1 AS seq
        FROM tracker_sessions
        WHERE tracker_id = ${TRACKER_ID}
      ),
      upserted AS (
        INSERT INTO tracker_sessions (tracker_id, hour_number, completed_date, added_seq)
        SELECT ${TRACKER_ID}, ${hourNumber}, ${completedDate}, seq
        FROM next_seq
        ON CONFLICT (tracker_id, hour_number)
        DO UPDATE SET completed_date = EXCLUDED.completed_date
        RETURNING hour_number, completed_date::text AS completed_date, added_seq
      )
      SELECT * FROM upserted
    `;

    const row = rows[0];
    return Response.json({
      session: {
        hourNumber: row.hour_number,
        completedDate: row.completed_date,
        addedSeq: row.added_seq
      }
    });
  } catch (error) {
    return Response.json(
      { error: "Unable to save session", detail: String(error?.message || error) },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const sql = getSqlClient();
    await ensureSchema(sql);
    const { searchParams } = new URL(request.url);
    const hourNumber = validateHour(searchParams.get("hourNumber"));

    if (!hourNumber) {
      return Response.json({ error: "Invalid hourNumber" }, { status: 400 });
    }

    await sql`
      DELETE FROM tracker_sessions
      WHERE tracker_id = ${TRACKER_ID}
        AND hour_number = ${hourNumber}
    `;

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      { error: "Unable to delete session", detail: String(error?.message || error) },
      { status: 500 }
    );
  }
}
