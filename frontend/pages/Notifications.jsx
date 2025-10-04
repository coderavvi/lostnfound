import { useEffect, useState } from 'react';
import { useNotifications } from '../contexts/NotificationsContext';
import axios from 'axios';

export default function Notifications() {
  const { notifications } = useNotifications();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await axios.get('/api/messages');
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (messageId) => {
    try {
      await axios.put(`/api/messages/${messageId}/read`);
      setMessages(
        messages.map((msg) =>
          msg.id === messageId ? { ...msg, read: true } : msg
        )
      );
    } catch (error) {
      console.error('Failed to mark message as read:', error);
    }
  };

  return (
    <div className="w-full mx-auto px-4">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight text-center">
        Notifications
      </h1>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* System Notifications */}
        {notifications.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              System Notifications
            </h2>
            <ul className="space-y-4">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className="bg-white rounded-xl shadow p-4 flex justify-between items-center border border-gray-100"
                >
                  <span>{n.message}</span>
                  <span className="text-xs text-gray-400">{n.date}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Messages */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Messages</h2>
          {loading ? (
            <div className="text-center text-gray-500">Loading messages...</div>
          ) : messages.length > 0 ? (
            <ul className="space-y-4">
              {messages.map((message) => (
                <li
                  key={message.id}
                  className={`bg-white rounded-xl shadow p-4 border ${
                    message.read ? 'border-gray-100' : 'border-blue-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-gray-800">
                        From: {message.sender_username}
                      </p>
                      <p className="text-sm text-gray-500">
                        Re: {message.item_title}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-gray-400">
                        {new Date(message.created_at).toLocaleString()}
                      </span>
                      {!message.read && (
                        <button
                          onClick={() => handleMarkAsRead(message.id)}
                          className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-200"
                        >
                          Mark as Read
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-600 mt-2">{message.message}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center text-gray-500">No messages yet</div>
          )}
        </div>
      </div>
    </div>
  );
}
