import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

async function runMigration() {
  const db = await open({
    filename: './lostnfound.db',
    driver: sqlite3.Database,
  });

  // Add match_percentage column to items table
  await db.run(`
    ALTER TABLE items 
    ADD COLUMN match_percentage REAL DEFAULT 0
  `);

  // Create matches table to store item matches
  await db.run(`
    CREATE TABLE IF NOT EXISTS matches (
      id TEXT PRIMARY KEY,
      lost_item_id TEXT NOT NULL,
      found_item_id TEXT NOT NULL,
      match_percentage REAL NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (lost_item_id) REFERENCES items (id),
      FOREIGN KEY (found_item_id) REFERENCES items (id)
    )
  `);

  // Create messages table
  await db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      sender_id TEXT NOT NULL,
      receiver_id TEXT NOT NULL,
      item_id TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL,
      read BOOLEAN DEFAULT 0,
      FOREIGN KEY (sender_id) REFERENCES users (id),
      FOREIGN KEY (receiver_id) REFERENCES users (id),
      FOREIGN KEY (item_id) REFERENCES items (id)
    )
  `);

  console.log('Migration completed successfully');
  await db.close();
}

runMigration().catch(console.error);
