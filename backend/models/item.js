import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { v4 as uuidv4 } from 'uuid';
import { calculateSimilarity } from '../utils/similarity.js';

let db;
(async () => {
  db = await open({ filename: './lostnfound.db', driver: sqlite3.Database });
})();

export async function getPendingItems() {
  try {
    console.log('Starting to fetch pending items...');

    // First, verify the database connection
    if (!db) {
      console.error('Database connection not initialized');
      return [];
    }

    // Check what items exist in the database first
    const allItems = await db.all('SELECT id, type, status FROM items');
    console.log('All items in database:', allItems);

    // Get the pending items with user information
    const items = await db.all(
      `SELECT i.*, u.username as owner_username 
       FROM items i 
       LEFT JOIN users u ON i.userId = u.id 
       WHERE i.status = 'pending'
       ORDER BY i.createdAt DESC`
    );

    console.log('Fetched pending items:', items);

    if (!items || items.length === 0) {
      console.log('No pending items found');
    } else {
      console.log(`Found ${items.length} pending items:`);
      items.forEach((item) => {
        console.log(
          `- Item ID: ${item.id}, Type: ${item.type}, Title: ${item.title}, Status: ${item.status}`
        );
      });
    }

    return items || [];
  } catch (error) {
    console.error('Error in getPendingItems:', error);
    return [];
  }
}

export async function createPendingItem(
  userId,
  type,
  title,
  description,
  category,
  location,
  date,
  image = null
) {
  const id = uuidv4();
  console.log('Creating pending item with data:', {
    id,
    userId,
    type,
    title,
    description,
    category: category || null,
    location,
    date,
    image,
    status: 'pending',
  });

  try {
    // Verify item doesn't exist first
    const existing = await db.get('SELECT id FROM items WHERE id = ?', id);
    if (existing) {
      console.error('Item with ID already exists:', id);
      return { success: false, error: 'Item ID already exists' };
    }

    await db.run(
      'INSERT INTO items (id, userId, type, title, description, category, location, date, image, createdAt, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      id,
      userId,
      type,
      title,
      description,
      category,
      location,
      date,
      image,
      new Date().toISOString(),
      'pending'
    );

    // Verify the item was created
    const created = await db.get('SELECT * FROM items WHERE id = ?', id);
    console.log('Created item verification:', created);

    return { success: true, id };
  } catch (error) {
    console.error('Error in createPendingItem:', error);
    return { success: false, error: error.message };
  }
}

export async function updateItemStatus(itemId, status) {
  const item = await db.get('SELECT * FROM items WHERE id = ?', itemId);
  if (!item) return { success: false, message: 'Item not found' };
  await db.run('UPDATE items SET status = ? WHERE id = ?', status, itemId);
  if (status === 'approved') {
    await calculateAndStoreMatches(item);
  }
  return { success: true };
}

async function calculateAndStoreMatches(newItem) {
  // Get all items of opposite type (lost/found)
  const oppositeType = newItem.type === 'lost' ? 'found' : 'lost';
  const items = await db.all(
    'SELECT * FROM items WHERE type = ?',
    oppositeType
  );

  for (const item of items) {
    const matchPercentage = calculateSimilarity(
      { title: newItem.title, description: newItem.description },
      { title: item.title, description: item.description }
    );

    if (matchPercentage > 0.3) {
      // Only store significant matches
      await db.run(
        'INSERT INTO matches (id, lost_item_id, found_item_id, match_percentage, created_at) VALUES (?, ?, ?, ?, ?)',
        uuidv4(),
        newItem.type === 'lost' ? newItem.id : item.id,
        newItem.type === 'found' ? newItem.id : item.id,
        matchPercentage,
        new Date().toISOString()
      );
    }
  }
}

export async function getAllItems() {
  try {
    console.log('Fetching all items from database...');
    const items = await db.all(
      'SELECT i.*, u.username as owner_username FROM items i LEFT JOIN users u ON i.userId = u.id'
    );
    console.log(`Found ${items.length} items`);

    // Attach match percentages to items
    for (const item of items) {
      const matches = await getItemMatches(item.id);
      item.matches = matches;
    }

    return items;
  } catch (error) {
    console.error('Error in getAllItems:', error);
    throw error;
  }
}

export async function getItemById(id) {
  const item = await db.get('SELECT * FROM items WHERE id = ?', id);
  if (item) {
    item.matches = await getItemMatches(id);
  }
  return item;
}

export async function getItemsByType(type) {
  const items = await db.all('SELECT * FROM items WHERE type = ?', type);
  // Attach match percentages to items
  for (const item of items) {
    item.matches = await getItemMatches(item.id);
  }
  return items;
}

export async function getItemMatches(itemId) {
  const item = await db.get('SELECT type FROM items WHERE id = ?', itemId);
  if (!item) return [];

  if (item.type === 'lost') {
    return await db.all(
      `SELECT m.*, i.title, i.description, i.image, u.username as owner_username
       FROM matches m
       JOIN items i ON m.found_item_id = i.id
       JOIN users u ON i.userId = u.id
       WHERE m.lost_item_id = ?
       ORDER BY m.match_percentage DESC`,
      itemId
    );
  } else {
    return await db.all(
      `SELECT m.*, i.title, i.description, i.image, u.username as owner_username
       FROM matches m
       JOIN items i ON m.lost_item_id = i.id
       JOIN users u ON i.userId = u.id
       WHERE m.found_item_id = ?
       ORDER BY m.match_percentage DESC`,
      itemId
    );
  }
}
