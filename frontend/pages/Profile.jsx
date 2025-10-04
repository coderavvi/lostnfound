import { useItems } from "../contexts/ItemsContext";
import { useAuth } from "../contexts/AuthContext";
import ItemCard from "../components/ItemCard";
import { useState } from "react";
import ItemModal from "../components/ItemModal";

export default function Profile() {
  const { user } = useAuth();
  const { lostItems, foundItems } = useItems();
  const [selected, setSelected] = useState(null);
  const myLost = lostItems.filter((i) => i.userId === user.id);
  const myFound = foundItems.filter((i) => i.userId === user.id);
  return (
    <div className="w-full mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight text-center">
        My{" "}
        <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Posts
        </span>
      </h1>
      <h2 className="text-lg font-semibold mt-4 mb-2">Lost Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-6">
        {myLost.map((item) => (
          <ItemCard key={item.id} item={item} onClick={setSelected} />
        ))}
      </div>
      <h2 className="text-lg font-semibold mt-4 mb-2">Found Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {myFound.map((item) => (
          <ItemCard key={item.id} item={item} onClick={setSelected} />
        ))}
      </div>
      <ItemModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
