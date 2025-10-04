import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationsContext';
import MessageModal from './MessageModal';
import Toast from './Toast';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const { user } = useAuth();
  const { updateUnreadCount } = useNotifications();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/messages', {
        withCredentials: true,
      });

      // Group messages by itemId
      const groupedMessages = response.data.reduce((acc, message) => {
        const key = message.item_id;
        if (!acc[key]) {
          acc[key] = {
            item: {
              id: message.item_id,
              title: message.item_title,
              userId:
                message.receiver_id === user.id
                  ? message.sender_id
                  : message.receiver_id,
            },
            messages: [message],
            lastMessage: message.message,
            timestamp: message.created_at,
            unread: message.receiver_id === user.id && !message.read,
            otherUser:
              message.sender_id === user.id
                ? message.receiver_username
                : message.sender_username,
          };
        } else {
          acc[key].messages.push(message);
          if (new Date(message.created_at) > new Date(acc[key].timestamp)) {
            // Update if this message is newer
            acc[key].lastMessage = message.message;
            acc[key].timestamp = message.created_at;
            acc[key].unread = message.receiver_id === user.id && !message.read;
          }
        }
        return acc;
      }, {});

      setMessages(
        Object.values(groupedMessages).sort(
          (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        )
      );
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch messages');
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center">Loading messages...</div>;
  if (error) return <Toast message={error} type="error" />;

  return (
    <div className="max-w-4xl mx-auto">
      {messages.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Your inbox is empty</p>
          <p className="text-gray-400 text-sm mt-2">
            Messages from other users about lost and found items will appear
            here
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((thread) => (
            <div
              key={thread.item.id}
              onClick={() => setSelectedItem(thread.item)}
              className={`bg-white p-6 rounded-xl shadow-sm border ${
                thread.unread ? 'border-blue-200 bg-blue-50' : 'border-gray-100'
              } hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer relative`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${
                        thread.unread
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-100 text-blue-600'
                      } flex items-center justify-center relative`}
                    >
                      <span className="font-medium">
                        {thread.otherUser?.charAt(0).toUpperCase() || '?'}
                      </span>
                      {thread.unread && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p
                          className={`font-semibold ${
                            thread.unread ? 'text-blue-900' : 'text-gray-900'
                          }`}
                        >
                          {thread.otherUser}
                        </p>
                        {thread.unread && (
                          <span className="px-2 py-1 text-xs font-medium text-white bg-blue-600 rounded-full">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">
                        About: {thread.item.title}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`text-xs ${
                      thread.unread
                        ? 'text-blue-700 font-medium'
                        : 'text-gray-500'
                    }`}
                  >
                    {new Date(thread.timestamp).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <p
                  className={`text-gray-600 pl-13 ${
                    thread.unread ? 'font-medium' : ''
                  }`}
                >
                  {thread.lastMessage}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedItem && (
        <MessageModal
          item={selectedItem}
          onClose={() => {
            setSelectedItem(null);
            fetchMessages();
            updateUnreadCount();
          }}
        />
      )}
    </div>
  );
};

export default Messages;
