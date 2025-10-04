import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ItemsContext = createContext();

export function ItemsProvider({ children }) {
  const [allLostItems, setAllLostItems] = useState([]); // Store all lost items
  const [lostItems, setLostItems] = useState([]); // Store filtered lost items for main listing
  const [foundItems, setFoundItems] = useState([]);
  const [pendingItems, setPendingItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const init = async () => {
      await checkAdminStatus();
      fetchItems();
    };
    init();
  }, []);

  async function checkAdminStatus() {
    try {
      const response = await axios.get('http://localhost:3001/api/auth/me', {
        withCredentials: true,
      });
      const isAdminUser = response.data.role === 'admin';
      console.log('Admin status check:', {
        userData: response.data,
        isAdmin: isAdminUser,
      });
      setIsAdmin(isAdminUser);
      return isAdminUser;
    } catch (error) {
      console.error('Auth check error:', error);
      setIsAdmin(false);
      return false;
    }
  }

  async function fetchItems() {
    setLoading(true);
    try {
      // Double check admin status before fetching
      const adminCheck = await checkAdminStatus();
      console.log('Fetching items with admin status:', adminCheck);

      // Fetch pending items first if admin
      if (adminCheck) {
        console.log('Admin verified, fetching pending items...');
        try {
          const pendingResponse = await axios.get(
            'http://localhost:3001/api/items/pending',
            {
              withCredentials: true,
            }
          );

          console.log('Raw pending response:', pendingResponse);

          if (pendingResponse.data && Array.isArray(pendingResponse.data)) {
            console.log('Setting pending items:', pendingResponse.data);
            setPendingItems(pendingResponse.data);
          } else {
            console.error(
              'Invalid pending items response:',
              pendingResponse.data
            );
            setPendingItems([]);
          }
        } catch (e) {
          console.error('Pending items fetch error:', e.message);
          setPendingItems([]);
        }
      }

      // Fetch public items
      const itemsResponse = await axios.get('http://localhost:3001/api/items', {
        withCredentials: true,
      });

      // Store all lost items (including retrieved) for the user dashboard
      const allLost = itemsResponse.data.filter(item => item.type === 'lost');
      setAllLostItems(allLost);
      
      // Filter out retrieved items from lost items for the main listing
      setLostItems(allLost.filter(item => item.status !== 'retrieved'));
      
      setFoundItems(itemsResponse.data.filter((item) => item.type === 'found'));
      console.log('Regular items fetched successfully');
    } catch (e) {
      console.error('Error fetching items:', e.response || e);
      if (e.response) {
        console.error('Error response:', e.response.data);
        console.error('Error status:', e.response.status);
      }
      setLostItems([]);
      setFoundItems([]);
      setPendingItems([]);
    }
    setLoading(false);
  }

  const approveItem = async (itemId) => {
    try {
      console.log('Approving item:', itemId);
      await axios.post(
        `http://localhost:3001/api/items/${itemId}/approve`,
        {},
        { withCredentials: true }
      );
      console.log('Item approved successfully');
      // Refresh items after approval
      await fetchItems();
    } catch (error) {
      console.error('Error approving item:', error.response || error);
      throw error;
    }
  };

  const denyItem = async (itemId) => {
    try {
      console.log('Denying item:', itemId);
      await axios.post(
        `http://localhost:3001/api/items/${itemId}/deny`,
        {},
        { withCredentials: true }
      );
      console.log('Item denied successfully');
      // Refresh items after denial
      await fetchItems();
    } catch (error) {
      console.error('Error denying item:', error.response || error);
      throw error;
    }
  };

  return (
    <ItemsContext.Provider
      value={{
        lostItems,
        allLostItems, // Add this for user dashboard
        foundItems,
        pendingItems,
        loading,
        isAdmin,
        setLostItems,
        setFoundItems,
        refreshItems: fetchItems,
        approveItem,
        denyItem,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
}

export function useItems() {
  return useContext(ItemsContext);
}
