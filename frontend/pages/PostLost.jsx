import ItemForm from '../components/ItemForm';
import { useItems } from '../contexts/ItemsContext';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationsContext';
import { useNavigate } from 'react-router-dom';

import axios from 'axios';

export default function PostLost() {
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  const handleSubmit = async (item) => {
    const formData = new FormData();
    formData.append('type', 'lost');
    formData.append('title', item.title);
    formData.append('description', item.description);
    formData.append('category', item.category);
    formData.append('location', item.location);
    formData.append('date', item.date);
    if (item.image) formData.append('image', item.image);
    try {
      await axios.post('http://localhost:3001/api/items', formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      addNotification({
        id: Date.now(),
        message: 'Lost item posted! Pending admin approval.',
        type: 'lost',
      });
      navigate('/profile');
    } catch (err) {
      addNotification({
        id: Date.now(),
        message: 'Failed to post lost item.',
        type: 'error',
      });
    }
  };
  return <ItemForm onSubmit={handleSubmit} type="lost" />;
}
