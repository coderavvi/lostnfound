import { useItems } from "../contexts/ItemsContext";
import ItemCard from "../components/ItemCard";
import ItemModal from "../components/ItemModal";
import { useState } from "react";

export default function LostItems() {
  const { lostItems } = useItems();
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const filtered = lostItems
    .filter((item) => item.status !== 'retrieved') // Filter out retrieved items
    .filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
    );
  return (
    <div className="w-full mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 tracking-tight text-center">
        Lost{" "}
        <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Items
        </span>
      </h1>
      <div className="flex justify-center mb-8">
        <input
          className="w-full max-w-lg px-4 py-2 rounded-lg border border-gray-300 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-gray-700 text-base shadow-sm"
          placeholder="Search lost items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filtered.map((item) => (
          <ItemCard key={item.id} item={item} onClick={setSelected} />
        ))}
      </div>
      <ItemModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
