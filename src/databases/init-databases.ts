import { SQLiteDatabase } from "expo-sqlite";

export async function initializeDatabase(db: SQLiteDatabase) {
  console.log("Banco iniciar criacao");

  await db.execAsync("PRAGMA foreign_keys = ON;");

  const { user_version } =
    (await db.getFirstAsync<{ user_version: number }>(
      "PRAGMA user_version;"
    )) ?? { user_version: 0 };

  let version = user_version;

  if (version < 1) {
    await db.execAsync(`
      ----------------------------------------------------
      -- Usuários
      ----------------------------------------------------
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT ,
        username TEXT,
        avatar TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      PRAGMA user_version = 1;
    `);

    version = 1;
  }

  console.log("Banco inicializado. Versão:", version);
}