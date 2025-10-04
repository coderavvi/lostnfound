import express from 'express';
import {
  getUserNotifications,
  readNotification,
} from '../controllers/notificationController.js';
const router = express.Router();

function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ success: false, message: 'Not logged in' });
  }
  next();
}

router.get('/', requireLogin, getUserNotifications);
router.post('/read', requireLogin, readNotification);

export default router;
