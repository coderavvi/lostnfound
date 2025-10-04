import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const NotificationsContext = createContext();

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadMessages, setUnreadMessages] = useState(0);

  useEffect(() => {
    async function fetchNotifications() {
      try {
        const [notificationsRes, messagesRes] = await Promise.all([
          axios.get('http://localhost:3001/api/notifications', {
            withCredentials: true,
          }),
          axios.get('http://localhost:3001/api/messages/unread/count', {
            withCredentials: true,
          }),
        ]);

        setNotifications(notificationsRes.data);
        setUnreadMessages(messagesRes.data.count);
      } catch (e) {
        setNotifications([]);
        setUnreadMessages(0);
      }
    }
    fetchNotifications();

    // Poll for new messages every 30 seconds
    const interval = setInterval(async () => {
      try {
        const { data } = await axios.get(
          'http://localhost:3001/api/messages/unread/count',
          {
            withCredentials: true,
          }
        );
        setUnreadMessages(data.count);
      } catch (e) {
        console.error('Error polling messages:', e);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const addNotification = async (notification) => {
    setNotifications((prev) => [notification, ...prev]);
  };
  const removeNotification = async (id) => {
    await axios.post(
      'http://localhost:3001/api/notifications/read',
      { notificationId: id },
      { withCredentials: true }
    );
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const updateUnreadCount = async () => {
    try {
      const { data } = await axios.get(
        'http://localhost:3001/api/messages/unread/count',
        {
          withCredentials: true,
        }
      );
      setUnreadMessages(data.count);
    } catch (e) {
      console.error('Error updating unread count:', e);
    }
  };

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        unreadMessages,
        updateUnreadCount,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationsContext);
}
