import { findUser, createUser } from '../models/user.js';

export async function login(req, res) {
  const { username, password } = req.body;
  const user = await findUser(username, password);
  if (user) {
    req.session.userId = user.id;
    req.session.username = user.username; // Added this line
    req.session.role = user.role;
    res.json({
      success: true,
      user: { id: user.id, username: user.username, role: user.role },
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
}

export async function signup(req, res) {
  const { username, password } = req.body;
  const result = await createUser(username, password);
  if (result.success) {
    res.json({ success: true });
  } else {
    res.status(400).json(result);
  }
}

export function logout(req, res) {
  req.session.destroy();
  res.json({ success: true });
}

export function isAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    next();
  } else {
    res.status(401).json({ success: false, message: 'Not authenticated' });
  }
}
