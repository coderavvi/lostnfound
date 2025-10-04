import { useItems } from '../contexts/ItemsContext';

export default function Metrics() {
  const { allLostItems, lostItems, foundItems } = useItems();
  const allItems = [...allLostItems, ...foundItems];

  // Calculate metrics
  const totalCount = allItems.length;
  const lostCount = allLostItems.filter(item => item.status !== 'retrieved').length;
  const foundCount = foundItems.length;
  const retrievedCount = allLostItems.filter(item => item.status === 'retrieved').length;
  const pendingCount = allItems.filter(item => item.status === 'pending').length;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-blue-600 text-3xl font-bold">{totalCount}</div>
          <div className="text-gray-600 mt-2">Total Items</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-red-600 text-3xl font-bold">{lostCount}</div>
          <div className="text-gray-600 mt-2">Lost Items</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-green-600 text-3xl font-bold">{foundCount}</div>
          <div className="text-gray-600 mt-2">Found Items</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-emerald-600 text-3xl font-bold">
            {retrievedCount}
          </div>
          <div className="text-gray-600 mt-2">Retrieved Items</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-yellow-600 text-3xl font-bold">
            {pendingCount}
          </div>
          <div className="text-gray-600 mt-2">Pending Items</div>
        </div>
      </div>
    </div>
  );
}
