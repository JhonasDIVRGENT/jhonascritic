import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "db.json");

export const readDb = () => {
  const raw = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(raw);
};

export const writeDb = (payload) => {
  fs.writeFileSync(dbPath, JSON.stringify(payload, null, 2));
};

export const withDb = (cb) => {
  const db = readDb();
  const result = cb(db);
  writeDb(db);
  return result;
};
