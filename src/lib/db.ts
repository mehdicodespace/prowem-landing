import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { seed } from "./seed";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "prowem.db");

const globalForDb = globalThis as unknown as { prowemDb?: Database.Database };

export function getDb() {
  if (!globalForDb.prowemDb) {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    const db = new Database(DB_FILE);
    db.pragma("journal_mode = WAL");
    seed(db);
    globalForDb.prowemDb = db;
  }
  return globalForDb.prowemDb;
}
