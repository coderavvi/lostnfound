import {
  getNotifications,
  markNotificationRead,
} from '../models/notification.js';

export async function getUserNotifications(req, res) {
  const notes = await getNotifications(req.session.userId);
  res.json(notes);
}

export async function readNotification(req, res) {
  const { notificationId } = req.body;
  await markNotificationRead(notificationId);
  res.json({ success: true });
}
