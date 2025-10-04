import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../contexts/NotificationsContext';
import ItemForm from '../components/ItemForm';

export default function PostFound() {
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  const handleSubmit = async (item) => {
    const formData = new FormData();
    formData.append('type', 'found');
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
        message: 'Found item posted! Pending admin approval.',
        type: 'found',
      });
      navigate('/profile');
    } catch (err) {
      addNotification({
        id: Date.now(),
        message: 'Failed to post found item.',
        type: 'error',
      });
    }
  };
  return <ItemForm onSubmit={handleSubmit} type="found" />;
}
