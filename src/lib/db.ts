import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { seed } from "./seed";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "prowem.db");

// opens the database. we open a new one every time to be safe,
// dont forget to close it after you are done!!
export function openDb() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR);
  }
  const db = new Database(DB_FILE);
  seed(db);
  return db;
}
