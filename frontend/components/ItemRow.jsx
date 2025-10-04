export default function ItemRow({ item }) {
  return (
    <li className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
      <img
        src={item.image}
        alt={item.title}
        className="w-14 h-14 rounded object-cover border"
      />
      <div className="flex-1">
        <div className="font-semibold text-gray-800">
          {item.title}
        </div>
        <div className="text-gray-500 text-sm flex items-center justify-between">
          <span>{item.location} | {item.date}</span>
          {item.status === 'retrieved' && (
            <span className="inline-block px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
              Retrieved
            </span>
          )}
        </div>
      </div>
    </li>
  );
}