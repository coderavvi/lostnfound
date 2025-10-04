import { useItems } from '../contexts/ItemsContext';
import ItemCard from '../components/ItemCard';
import ItemModal from '../components/ItemModal';
import { useState } from 'react';

export default function Home() {
  const { lostItems, foundItems, loading } = useItems();
  const [selected, setSelected] = useState(null);
  if (loading) {
    return (
      <div className="w-full mx-auto flex justify-center items-center min-h-[60vh]">
        <span className="text-2xl text-gray-500 font-semibold">Loading...</span>
      </div>
    );
  }
  return (
    <div className="w-full mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight text-center">
        <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Lost Items
        </span>
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
        {lostItems.map((item) => (
          <ItemCard key={item.id} item={item} onClick={setSelected} />
        ))}
      </div>
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight text-center">
        <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Found Items
        </span>
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {foundItems.map((item) => (
          <ItemCard key={item.id} item={item} onClick={setSelected} />
        ))}
      </div>
      <ItemModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
