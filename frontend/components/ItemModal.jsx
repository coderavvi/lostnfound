import React from "react";

export default function ItemModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/90 rounded-2xl shadow-2xl max-w-md w-full p-8 relative border border-gray-100">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-2xl font-bold transition"
          onClick={onClose}
          aria-label="Close"
        >
          <span className="inline-block align-middle">&times;</span>
        </button>
        <img
          src={item.image}
          alt={item.title}
          className="h-52 w-full object-cover rounded-xl mb-6 shadow"
        />
        <h2 className="text-3xl font-extrabold mb-2 text-gray-800 tracking-tight">
          {item.title}
        </h2>
        <p className="mb-4 text-gray-600 text-base leading-relaxed">
          {item.description}
        </p>
        <div className="flex gap-3 text-sm text-gray-500 mb-2">
          <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
            Category: {item.category}
          </span>
          <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
            Location: {item.location}
          </span>
        </div>
        <div className="text-xs text-gray-400 mt-2">Date: {item.date}</div>
      </div>
    </div>
  );
}
