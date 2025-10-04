import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

(async () => {
  const db = await open({
    filename: './lostnfound.db',
    driver: sqlite3.Database,
  });

  // Update the items table to allow 'retrieved' status
  await db.exec(`
    CREATE TABLE IF NOT EXISTS items_temp (
      id TEXT PRIMARY KEY,
      userId TEXT,
      type TEXT CHECK (type IN ('lost', 'found')),
      title TEXT,
      description TEXT,
      category TEXT,
      location TEXT,
      date TEXT,
      image TEXT,
      status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined', 'retrieved')),
      createdAt TEXT
    );
    
    INSERT INTO items_temp SELECT * FROM items;
    DROP TABLE items;
    ALTER TABLE items_temp RENAME TO items;
  `);

  console.log('Migration completed successfully');
  process.exit(0);
})().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});