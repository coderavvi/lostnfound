import express from 'express';
import { login, signup, logout } from '../controllers/authController.js';
const router = express.Router();

router.post('/login', login);
router.post('/signup', signup);
router.post('/logout', logout);

// Get current user's info
router.get('/me', (req, res) => {
  console.log('GET /me - Session data:', {
    sessionId: req.session.id,
    userId: req.session.userId,
    username: req.session.username,
    role: req.session.role,
    fullSession: req.session,
  });

  if (req.session.userId) {
    const userData = {
      id: req.session.userId,
      username: req.session.username,
      role: req.session.role,
    };
    console.log('Sending user data:', userData);
    res.json(userData);
  } else {
    console.log('No authenticated user found in session');
    res.status(401).json({ message: 'Not authenticated' });
  }
});

export default router;
