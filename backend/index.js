import express from 'express';
import session from 'express-session';
import bodyParser from 'body-parser';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import SQLiteStore from 'connect-sqlite3';
import authRoutes from './routes/authRoutes.js';
import itemRoutes from './routes/itemRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import messageRoutes from './routes/messageRoutes.js';

const app = express();
const PORT = 3001;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads')); // Serve uploaded files
const SQLiteStoreInstance = SQLiteStore(session);

app.use(
  session({
    store: new SQLiteStoreInstance({
      db: 'sessions.db',
      table: 'sessions',
    }),
    secret: process.env.SESSION_SECRET || 'lostnfound_secret',
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
      secure: false, // Set to true in production with HTTPS
      maxAge: 25 * 60 * 1000, // 25 minutes
      httpOnly: true,
      sameSite: 'lax',
    },
    name: 'sessionId',
  })
);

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
  // Add 'image' column to items table if missing
  await db.exec(`CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    userId TEXT,
    type TEXT CHECK (type IN ('lost', 'found')),
    title TEXT,
    description TEXT,
    category TEXT,
    location TEXT,
    date TEXT,
    image TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined')),
    createdAt TEXT
  );`);
  await db.exec(`CREATE TABLE IF NOT EXISTS pending_items (
    id TEXT PRIMARY KEY,
    userId TEXT,
    type TEXT,
    title TEXT,
    description TEXT,
    image TEXT,
    createdAt TEXT
  );`);
  await db.exec(`CREATE TABLE IF NOT EXISTS declined_items (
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
})();

app.use('/api', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/messages', messageRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error in request:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message,
  });
});

// Add database check function
async function checkDatabase() {
  const db = await open({
    filename: './lostnfound.db',
    driver: sqlite3.Database,
  });

  console.log('\nChecking database contents:');

  const items = await db.all('SELECT * FROM items');
  console.log('Items table:', items.length, 'records');

  const pendingItems = await db.all('SELECT * FROM pending_items');
  console.log('Pending items table:', pendingItems.length, 'records');

  const users = await db.all('SELECT id, username, role FROM users');
  console.log('Users table:', users.length, 'records');
}

app.listen(PORT, async () => {
  console.log(`Backend running on http://localhost:${PORT}`);
  await checkDatabase();
});
