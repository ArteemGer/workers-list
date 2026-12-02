
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Путь к файлу базы данных
const dbPath = path.resolve(__dirname, "../../employees.db");

// Подключение к базе данных
const db = new Database(dbPath);

// Включаем поддержку внешних ключей
db.pragma("foreign_keys = ON");

export default db;
