import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { v4 as uuidv4 } from 'uuid';

let db;
(async () => {
  db = await open({ filename: './lostnfound.db', driver: sqlite3.Database });
})();

export async function findUser(username, password) {
  return await db.get(
    'SELECT * FROM users WHERE username = ? AND password = ?',
    username,
    password
  );
}

export async function createUser(username, password) {
  const id = uuidv4();
  try {
    await db.run(
      'INSERT INTO users (id, username, password, role) VALUES (?, ?, ?, ?)',
      id,
      username,
      password,
      'user'
    );
    return { success: true };
  } catch (e) {
    return { success: false, message: 'Username already exists' };
  }
}

export async function getUserById(id) {
  return await db.get('SELECT * FROM users WHERE id = ?', id);
}
