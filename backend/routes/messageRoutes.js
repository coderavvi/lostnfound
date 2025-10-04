import express from 'express';
import {
  createMessage,
  getMessagesByUser,
  markMessageAsRead,
} from '../models/message.js';
import { isAuthenticated } from '../controllers/authController.js';

const router = express.Router();

// Create a new message
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { receiverId, itemId, message } = req.body;
    const result = await createMessage(
      req.session.userId,
      receiverId,
      itemId,
      message
    );
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all messages for the current user
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const messages = await getMessagesByUser(req.session.userId);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark a message as read
router.put('/:messageId/read', isAuthenticated, async (req, res) => {
  try {
    const result = await markMessageAsRead(req.params.messageId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
