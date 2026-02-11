import { open } from 'sqlite';
import * as sqlite3 from 'sqlite3';

export const databaseProviders = [
  {
    provide: 'SQLITE_DB',
    useFactory: async () => {
      const db = await open({
        filename: './db.sqlite',
        driver: sqlite3.Database,
      });
      await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nome TEXT,
          email TEXT
        )
      `);
      return db;
    },
  },
];