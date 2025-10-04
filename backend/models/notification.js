import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { v4 as uuidv4 } from 'uuid';

let db;
(async () => {
  db = await open({ filename: './lostnfound.db', driver: sqlite3.Database });
})();

export async function createNotification(userId, message) {
  const id = uuidv4();
  await db.run(
    'INSERT INTO notifications (id, userId, message, createdAt) VALUES (?, ?, ?, ?)',
    id,
    userId,
    message,
    new Date().toISOString()
  );
}

export async function getNotifications(userId) {
  return await db.all('SELECT * FROM notifications WHERE userId = ?', userId);
}

export async function markNotificationRead(notificationId) {
  await db.run(
    'UPDATE notifications SET read = 1 WHERE id = ?',
    notificationId
  );
}
