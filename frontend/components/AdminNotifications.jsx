import { useEffect } from 'react';
import { useItems } from '../contexts/ItemsContext';
import { useNotifications } from '../contexts/NotificationsContext';

export default function AdminNotifications() {
  const {
    lostItems,
    foundItems,
    loading,
    approveItem,
    denyItem,
    isAdmin,
    refreshItems,
  } = useItems();
  const { addNotification } = useNotifications();

  // Get all items and filter for pending ones, same as Metrics component
  const allItems = [...lostItems, ...foundItems];
  const pendingItems = allItems.filter((item) => item.status === 'pending');

  console.log('AdminNotifications render:', {
    isAdmin,
    pendingItemsCount: pendingItems.length,
    allItemsCount: allItems.length,
    pendingItems,
    loading,
  });

  useEffect(() => {
    if (isAdmin) {
      console.log('Admin status confirmed, refreshing items...');
      refreshItems();
    } else {
      console.log('User is not an admin');
    }
  }, [isAdmin]);

  const handleApprove = async (item) => {
    try {
      await approveItem(item.id);
      addNotification({
        type: 'success',
        message: `${
          item.type === 'lost' ? 'Lost' : 'Found'
        } item has been approved`,
      });
    } catch (error) {
      console.error('Error approving item:', error);
      addNotification({
        type: 'error',
        message: 'Failed to approve item',
      });
    }
  };

  const handleDeny = async (item) => {
    try {
      await denyItem(item.id);
      addNotification({
        type: 'info',
        message: `${
          item.type === 'lost' ? 'Lost' : 'Found'
        } item has been denied`,
      });
    } catch (error) {
      console.error('Error denying item:', error);
      addNotification({
        type: 'error',
        message: 'Failed to deny item',
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Pending Approvals</h2>
      {loading ? (
        <p className="text-gray-500">Loading pending items...</p>
      ) : pendingItems.length === 0 ? (
        <p className="text-gray-500">No items pending approval</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pendingItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {item.owner_username || item.userId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        item.type === 'lost'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{item.title}</td>
                  <td className="px-6 py-4 text-gray-900">
                    {item.description}
                  </td>
                  <td className="px-6 py-4 text-gray-900">{item.location}</td>
                  <td className="px-6 py-4 text-gray-900">
                    {item.date ? new Date(item.date).toLocaleDateString() : ''}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={item.status}
                      onChange={async (e) => {
                        const newStatus = e.target.value;
                        if (newStatus === 'approved') await handleApprove(item);
                        else if (newStatus === 'declined')
                          await handleDeny(item);
                      }}
                      className="border rounded px-2 py-1 text-xs text-gray-900"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="declined">Declined</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleApprove(item)}
                      className="text-green-600 hover:text-green-900 mr-4"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleDeny(item)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Deny
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
