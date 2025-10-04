import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { v4 as uuidv4 } from 'uuid';

(async () => {
  const db = await open({
    filename: './lostnfound.db',
    driver: sqlite3.Database,
  });
  await db.exec(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT
  );`);
  await db.exec(`CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    userId TEXT,
    type TEXT,
    title TEXT,
    description TEXT,
    image TEXT,
    createdAt TEXT
  );`);
  await db.exec(`CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    userId TEXT,
    message TEXT,
    read INTEGER DEFAULT 0,
    createdAt TEXT
  );`);

  // Seed admin user
  let admin = await db.get('SELECT * FROM users WHERE username = ?', 'admin');
  if (!admin) {
    const adminId = uuidv4();
    await db.run(
      'INSERT INTO users (id, username, password, role) VALUES (?, ?, ?, ?)',
      adminId,
      'admin',
      'adminpass',
      'admin'
    );
    admin = { id: adminId };
    console.log('Seeded admin user: admin/adminpass');
  }

  // Seed sample items
  const items = [
    {
      id: uuidv4(),
      userId: admin.id,
      type: 'lost',
      title: 'Lost Wallet',
      description: 'Black leather wallet lost near library.',
      image: 'sample-wallet.jpg',
      createdAt: new Date().toISOString(),
    },
    {
      id: uuidv4(),
      userId: admin.id,
      type: 'found',
      title: 'Found Umbrella',
      description: 'Black umbrella found in parking lot.',
      image: 'sample-umbrella.jpg',
      createdAt: new Date().toISOString(),
    },
  ];
  for (const item of items) {
    const exists = await db.get(
      'SELECT * FROM items WHERE title = ?',
      item.title
    );
    if (!exists) {
      await db.run(
        'INSERT INTO items (id, userId, type, title, description, image, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
        item.id,
        item.userId,
        item.type,
        item.title,
        item.description,
        item.image,
        item.createdAt
      );
      console.log(`Seeded item: ${item.title}`);
    }
  }
  process.exit(0);
})();
