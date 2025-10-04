import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

async function runMigration() {
  const db = await open({
    filename: './lostnfound.db',
    driver: sqlite3.Database,
  });

  // Add status field to items table
  await db.run(`ALTER TABLE items ADD COLUMN status TEXT DEFAULT 'pending'`);

  // Migrate items from pending_items and declined_items tables
  const pendingItems = await db.all('SELECT * FROM pending_items');
  for (const item of pendingItems) {
    await db.run(
      'INSERT INTO items (id, userId, type, title, description, category, location, date, image, createdAt, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      item.id,
      item.userId,
      item.type,
      item.title,
      item.description,
      item.category,
      item.location,
      item.date,
      item.image,
      item.createdAt,
      'pending'
    );
  }

  const declinedItems = await db.all('SELECT * FROM declined_items');
  for (const item of declinedItems) {
    await db.run(
      'INSERT INTO items (id, userId, type, title, description, category, location, date, image, createdAt, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      item.id,
      item.userId,
      item.type,
      item.title,
      item.description,
      item.category,
      item.location,
      item.date,
      item.image,
      item.createdAt,
      'declined'
    );
  }

  // Drop old tables
  await db.run('DROP TABLE IF EXISTS pending_items');
  await db.run('DROP TABLE IF EXISTS declined_items');

  console.log('Migration completed: status field added and tables removed.');
  await db.close();
}

runMigration().catch(console.error);
