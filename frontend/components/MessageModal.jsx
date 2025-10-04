import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

export default function MessageModal({ item, onClose }) {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [conversation, setConversation] = useState([]);

  const scrollToBottom = () => {
    const container = document.getElementById('messageContainer');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  };

  useEffect(() => {
    fetchConversation();
  }, []);

  useEffect(() => {
    if (conversation.length > 0) {
      scrollToBottom();
    }
  }, [conversation]);

  const fetchConversation = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/messages?itemId=${item.id}`,
        {
          withCredentials: true,
        }
      );
      setConversation(response.data);
    } catch (error) {
      console.error('Error fetching conversation:', error);
      setError('Failed to load conversation');
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setError('');

    try {
      await axios.post(
        'http://localhost:3001/api/messages',
        {
          receiverId: item.userId,
          itemId: item.id,
          message: message.trim(),
        },
        {
          withCredentials: true,
        }
      );

      setMessage('');
      fetchConversation();
    } catch (error) {
      console.error('Error sending message:', error);
      setError('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-lg">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold">Messages about {item.title}</h2>
        </div>

        <div
          className="p-4 max-h-96 overflow-y-auto flex flex-col"
          id="messageContainer"
        >
          {conversation.length === 0 ? (
            <p className="text-gray-500 text-center">No messages yet</p>
          ) : (
            <div className="space-y-4 flex-1">
              {conversation
                .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
                .map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-lg ${
                      msg.sender_id === user.id
                        ? 'bg-blue-100 ml-8'
                        : 'bg-gray-100 mr-8'
                    }`}
                  >
                    <p className="text-sm font-medium mb-1">
                      {msg.sender_id === user.id ? 'You' : msg.sender_username}
                    </p>
                    <p className="text-gray-700">{msg.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(msg.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t">
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white text-gray-900"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !message.trim()}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </div>

        <div className="p-4 border-t text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
