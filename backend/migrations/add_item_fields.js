import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

async function runMigration() {
  const db = await open({
    filename: './lostnfound.db',
    driver: sqlite3.Database,
  });

  // Add new columns to pending_items table
  await db.exec(`
    ALTER TABLE pending_items ADD COLUMN category TEXT;
    ALTER TABLE pending_items ADD COLUMN location TEXT;
    ALTER TABLE pending_items ADD COLUMN date TEXT;
  `);

  // Add new columns to items table
  await db.exec(`
    ALTER TABLE items ADD COLUMN category TEXT;
    ALTER TABLE items ADD COLUMN location TEXT;
    ALTER TABLE items ADD COLUMN date TEXT;
  `);

  // Add new columns to declined_items table
  await db.exec(`
    ALTER TABLE declined_items ADD COLUMN category TEXT;
    ALTER TABLE declined_items ADD COLUMN location TEXT;
    ALTER TABLE declined_items ADD COLUMN date TEXT;
  `);

  console.log('Migration completed successfully');
  await db.close();
}

runMigration().catch(console.error);
