import express from 'express';
import multer from 'multer';
import {
  postItem,
  getItems,
  matchItem,
  getPendingItemsController,
} from '../controllers/itemController.js';
import { updateItemStatus, getItemById } from '../models/item.js';
const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage });

// Middleware to log requests
router.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

import { requireLogin, requireAdmin } from '../middleware/auth.js';

// Public routes
router.get('/', getItems); // Everyone can view items

// Protected routes that require login
router.post('/', requireLogin, upload.single('image'), postItem);
router.post('/match', requireLogin, matchItem);

// Admin only routes
router.get('/pending', requireAdmin, getPendingItemsController);

router.get('/', (req, res, next) => {
  console.log('GET /api/items - Fetching all items');
  getItems(req, res);
});

router.post('/match', requireLogin, (req, res, next) => {
  console.log('POST /api/items/match - Matching items');
  matchItem(req, res);
});

// Approve and deny routes
router.post('/:id/approve', requireLogin, async (req, res) => {
  try {
    const result = await updateItemStatus(req.params.id, 'approved');
    res.json(result);
  } catch (error) {
    console.error('Error approving item:', error);
    res.status(500).json({ success: false, message: 'Failed to approve item' });
  }
});

router.post('/:id/deny', requireLogin, async (req, res) => {
  try {
    const result = await updateItemStatus(req.params.id, 'declined');
    res.json(result);
  } catch (error) {
    console.error('Error denying item:', error);
    res.status(500).json({ success: false, message: 'Failed to deny item' });
  }
});

// Route to mark an item as retrieved
router.post('/:id/retrieved', requireLogin, async (req, res) => {
  try {
    // Get the item first to check ownership
    const item = await getItemById(req.params.id);
    
    // Verify item exists and belongs to the user
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    if (item.userId !== req.session.userId) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this item' });
    }

    const result = await updateItemStatus(req.params.id, 'retrieved');
    res.json({ success: true, message: 'Item marked as retrieved' });
  } catch (error) {
    console.error('Error marking item as retrieved:', error);
    res.status(500).json({ success: false, message: 'Failed to mark item as retrieved' });
  }
});

export default router;
