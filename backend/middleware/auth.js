import { findUser } from '../models/user.js';

export function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ success: false, message: 'Not logged in' });
  }
  next();
}

export function requireAdmin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ success: false, message: 'Not logged in' });
  }
  if (req.session.role !== 'admin') {
    return res
      .status(403)
      .json({ success: false, message: 'Admin access required' });
  }
  next();
}

export async function validateSession(req, res, next) {
  if (req.session.userId) {
    const user = await findUser(null, null, req.session.userId);
    if (!user) {
      req.session.destroy();
      return res
        .status(401)
        .json({ success: false, message: 'Invalid session' });
    }
  }
  next();
}
