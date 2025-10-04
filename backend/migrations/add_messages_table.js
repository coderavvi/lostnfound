export async function up(db) {
  await db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      senderId TEXT NOT NULL,
      receiverId TEXT NOT NULL,
      itemId TEXT NOT NULL,
      content TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      read INTEGER DEFAULT 0,
      FOREIGN KEY (senderId) REFERENCES users (id),
      FOREIGN KEY (receiverId) REFERENCES users (id),
      FOREIGN KEY (itemId) REFERENCES items (id)
    )
  `);
}

export async function down(db) {
  await db.run('DROP TABLE IF EXISTS messages');
}
