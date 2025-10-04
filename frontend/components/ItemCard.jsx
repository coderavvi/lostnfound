import { useAuth } from '../contexts/AuthContext';
import { useItems } from '../contexts/ItemsContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import MatchModal from './MatchModal';
import MessageModal from './MessageModal';

export default function ItemCard({ item, onClick }) {
  const { isAuthenticated, user } = useAuth();
  const { refreshItems } = useItems();
  const navigate = useNavigate();
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);

  const bestMatch = item.matches?.[0];
  const matchPercentage = bestMatch ? Math.round(bestMatch.score * 100) : 0;

  const handleMatchClick = (e) => {
    e.stopPropagation();
    if (isAuthenticated && bestMatch) {
      setSelectedMatch(bestMatch);
      setShowMatchModal(true);
    }
  };

  return (
    <>
      <div
        className="bg-gradient-to-br from-white via-gray-50 to-blue-50 border border-gray-200 rounded-xl shadow-md hover:shadow-xl hover:border-blue-400 transition-all cursor-pointer overflow-hidden flex flex-col group"
        onClick={() => onClick?.(item)}
      >
        <div className="relative">
          <img
            src={item.image ? `http://localhost:3001/uploads/${item.image}` : '/default-item-image.png'}
            alt={item.title}
            className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = '/default-item-image.png';
              e.target.onerror = null;
            }}
          />
          <div
            className={`absolute top-2 right-2 ${
              isAuthenticated && matchPercentage > 0
                ? 'cursor-pointer hover:scale-110'
                : ''
            } transform transition-transform`}
            onClick={matchPercentage > 0 ? handleMatchClick : undefined}
          >
            <div
              className={`${
                matchPercentage > 70
                  ? 'bg-green-500'
                  : matchPercentage > 40
                  ? 'bg-blue-500'
                  : 'bg-gray-500'
              } text-white px-3 py-1 rounded-full text-sm font-semibold`}
            >
              {matchPercentage}% Match
            </div>
          </div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-semibold text-xl mb-1 text-gray-800 group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>
          <p className="text-gray-500 text-base mb-3 line-clamp-2">
            {item.description}
          </p>
          <div className="mt-auto space-y-2">
            <div className="flex justify-between text-xs text-gray-400 font-medium">
              <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {item.location}
              </span>
              <span className="bg-gray-50 text-gray-500 px-2 py-0.5 rounded-full">
                {new Date(item.createdAt).toLocaleDateString()}
              </span>
            </div>
            {matchPercentage > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isAuthenticated) {
                    // Use React Router navigation instead of window.location
                    navigate('/login', {
                      state: { from: window.location.pathname },
                    });
                    return;
                  }
                  // Don't allow messaging your own items
                  if (item.userId === user.id) {
                    return;
                  }
                  setShowMessageModal(true);
                }}
                className={`w-full py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  item.userId === user.id
                    ? 'bg-gray-50 text-gray-400 cursor-not-allowed'
                    : 'text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100'
                }`}
              >
                {item.userId === user.id ? 'Your Item' : 'Send Message'}
              </button>
            )}
            {item.userId === user.id && item.type === 'lost' && (
              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  if (item.status === 'retrieved') return;
                  try {
                    const response = await axios.post(
                      `http://localhost:3001/api/items/${item.id}/retrieved`,
                      {},
                      { withCredentials: true }
                    );
                    if (response.data.success) {
                      refreshItems();
                    }
                  } catch (error) {
                    console.error('Error marking item as retrieved:', error);
                  }
                }}
                disabled={item.status === 'retrieved'}
                className={`w-full py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  item.status === 'retrieved'
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : 'bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700'
                }`}
              >
                {item.status === 'retrieved' ? 'Item Retrieved' : 'Mark as Retrieved'}
              </button>
            )}
          </div>
        </div>
      </div>

      {showMatchModal && selectedMatch && (
        <MatchModal
          match={selectedMatch}
          onClose={() => {
            setShowMatchModal(false);
            setSelectedMatch(null);
          }}
          itemType={item.type}
        />
      )}

      {showMessageModal && (
        <MessageModal item={item} onClose={() => setShowMessageModal(false)} />
      )}
    </>
  );
}
