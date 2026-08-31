import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(path.join(dataDir, "app.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS referrals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    referrer_name TEXT NOT NULL,
    referrer_phone TEXT NOT NULL,
    friend1_name TEXT NOT NULL,
    friend1_phone TEXT NOT NULL,
    friend2_name TEXT NOT NULL,
    friend2_phone TEXT NOT NULL,
    referrer_message_status TEXT NOT NULL DEFAULT 'pending',
    friend1_message_status TEXT NOT NULL DEFAULT 'pending',
    friend2_message_status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export type MessageStatus = "pending" | "sent" | "failed";

export interface ReferralInput {
  referrerName: string;
  referrerPhone: string;
  friend1Name: string;
  friend1Phone: string;
  friend2Name: string;
  friend2Phone: string;
}

export function insertReferral(input: ReferralInput): number {
  const stmt = db.prepare(`
    INSERT INTO referrals (
      referrer_name, referrer_phone,
      friend1_name, friend1_phone,
      friend2_name, friend2_phone
    ) VALUES (@referrerName, @referrerPhone, @friend1Name, @friend1Phone, @friend2Name, @friend2Phone)
  `);
  const result = stmt.run(input);
  return Number(result.lastInsertRowid);
}

export function updateMessageStatuses(
  id: number,
  statuses: {
    referrer: MessageStatus;
    friend1: MessageStatus;
    friend2: MessageStatus;
  }
): void {
  db.prepare(
    `UPDATE referrals SET
      referrer_message_status = @referrer,
      friend1_message_status = @friend1,
      friend2_message_status = @friend2
     WHERE id = @id`
  ).run({ id, ...statuses });
}

export default db;
