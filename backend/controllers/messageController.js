import {
  createMessage,
  getMessagesByUser,
  markMessageAsRead,
  getUnreadMessageCount,
} from '../models/message.js';

export async function sendMessage(req, res) {
  try {
    const { receiverId, itemId, message } = req.body;
    const senderId = req.session.userId;

    if (!senderId) {
      return res
        .status(401)
        .json({ success: false, message: 'Not authenticated' });
    }

    const result = await createMessage(senderId, receiverId, itemId, message);
    res.json(result);
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ success: false, message: 'Failed to send message' });
  }
}

export async function getUserMessages(req, res) {
  try {
    const userId = req.session.userId;
    const messages = await getMessagesByUser(userId);
    res.json(messages);
  } catch (error) {
    console.error('Error getting messages:', error);
    res.status(500).json({ success: false, message: 'Failed to get messages' });
  }
}

export async function readMessage(req, res) {
  try {
    const { messageId } = req.params;
    await markMessageAsRead(messageId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error marking message as read:', error);
    res
      .status(500)
      .json({ success: false, message: 'Failed to mark message as read' });
  }
}

export async function getUnreadCount(req, res) {
  try {
    const userId = req.session.userId;
    const count = await getUnreadMessageCount(userId);
    res.json({ count });
  } catch (error) {
    console.error('Error getting unread count:', error);
    res
      .status(500)
      .json({ success: false, message: 'Failed to get unread count' });
  }
}
