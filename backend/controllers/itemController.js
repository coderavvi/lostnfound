import {
  createPendingItem,
  getAllItems,
  getItemById,
  getItemsByType,
  getPendingItems,
} from '../models/item.js';
export async function getPendingItemsController(req, res) {
  try {
    const items = await getPendingItems();
    res.json(items);
  } catch (error) {
    console.error('Error fetching pending items:', error);
    res
      .status(500)
      .json({ success: false, message: 'Failed to fetch pending items' });
  }
}
import { cosineSimilarity } from '../utils/similarity.js';
import { createNotification } from '../models/notification.js';

export async function postItem(req, res) {
  try {
    const { type, title, description, location, date } = req.body;
    let image = null;
    if (req.file) {
      image = req.file.filename;
    }

    console.log('Creating pending item:', {
      userId: req.session.userId,
      type,
      title,
      description,
      location,
      date,
      image,
    });

    // Create item with all fields
    const result = await createPendingItem(
      req.session.userId,
      type,
      title,
      description,
      null, // category is now optional
      location,
      date,
      image
    );

    console.log('Created pending item result:', result);

    if (result.success) {
      // Calculate matches for the new item
      const otherType = type === 'lost' ? 'found' : 'lost';
      const candidates = await getItemsByType(otherType);
      let matches = [];

      for (const candidate of candidates) {
        const score = cosineSimilarity(description, candidate.description);
        matches.push({
          itemId: candidate.id,
          score: score,
        });
      }

      // Sort matches by score and get the best match
      matches.sort((a, b) => b.score - a.score);
      const bestMatch = matches[0];

      // If there's a good match, create notifications
      if (bestMatch && bestMatch.score > 0.7) {
        const matchedItem = await getItemById(bestMatch.itemId);
        await createNotification(
          req.session.userId,
          `Possible match found for your item: ${matchedItem.title}`
        );
        await createNotification(
          matchedItem.userId,
          `Possible match found for your item: ${title}`
        );
      }

      // Add matches to the result
      result.matches = matches;
      res.json(result);
    } else {
      res
        .status(400)
        .json({ success: false, message: 'Failed to create item' });
    }
  } catch (error) {
    console.error('Error in postItem:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getItems(req, res) {
  try {
    console.log('Fetching all items from database');
    const items = await getAllItems();

    // Calculate matches for each item
    for (const item of items) {
      const otherType = item.type === 'lost' ? 'found' : 'lost';
      const candidates = items.filter((c) => c.type === otherType);
      let matches = [];

      for (const candidate of candidates) {
        const score = cosineSimilarity(item.description, candidate.description);
        matches.push({
          itemId: candidate.id,
          score: score,
        });
      }

      // Sort matches by score
      matches.sort((a, b) => b.score - a.score);
      item.matches = matches;
    }

    console.log(`Retrieved ${items.length} items with matches`);
    res.json(items);
  } catch (error) {
    console.error('Error in getItems:', error);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
}

export async function matchItem(req, res) {
  const { itemId } = req.body;
  const item = await getItemById(itemId);
  if (!item)
    return res.status(404).json({ success: false, message: 'Item not found' });
  const otherType = item.type === 'lost' ? 'found' : 'lost';
  const candidates = await getItemsByType(otherType);
  let bestMatch = null;
  let bestScore = 0;
  for (const candidate of candidates) {
    const score = cosineSimilarity(item.description, candidate.description);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = candidate;
    }
  }
  if (bestScore > 0.7 && bestMatch) {
    await createNotification(
      item.userId,
      `Possible match found for your item: ${bestMatch.title}`
    );
    await createNotification(
      bestMatch.userId,
      `Possible match found for your item: ${item.title}`
    );
    res.json({ success: true, match: bestMatch, score: bestScore });
  } else {
    res.json({ success: false, message: 'No significant match found' });
  }
}
