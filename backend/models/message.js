import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { v4 as uuidv4 } from 'uuid';

let db;
(async () => {
  db = await open({ filename: './lostnfound.db', driver: sqlite3.Database });
})();

export async function createMessage(senderId, receiverId, itemId, message) {
  const id = uuidv4();
  await db.run(
    'INSERT INTO messages (id, sender_id, receiver_id, item_id, message, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    id,
    senderId,
    receiverId,
    itemId,
    message,
    new Date().toISOString()
  );
  return { success: true, messageId: id };
}

export async function getMessagesByUser(userId) {
  return await db.all(
    `SELECT m.*, 
      s.username as sender_username,
      r.username as receiver_username,
      i.title as item_title
    FROM messages m
    JOIN users s ON m.sender_id = s.id
    JOIN users r ON m.receiver_id = r.id
    JOIN items i ON m.item_id = i.id
    WHERE m.sender_id = ? OR m.receiver_id = ?
    ORDER BY m.created_at DESC`,
    userId,
    userId
  );
}

export async function markMessageAsRead(messageId) {
  await db.run('UPDATE messages SET read = 1 WHERE id = ?', messageId);
  return { success: true };
}

export async function getUnreadMessageCount(userId) {
  const result = await db.get(
    'SELECT COUNT(*) as count FROM messages WHERE receiver_id = ? AND read = 0',
    userId
  );
  return result.count;
}
