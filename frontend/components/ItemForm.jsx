import { useState } from 'react';

const initialState = {
  title: '',
  description: '',
  location: '',
  date: '',
  image: '',
};

export default function ItemForm({ onSubmit, type }) {
  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image' && files.length) {
      setForm((f) => ({ ...f, image: files[0] }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialState);
  };

  return (
    <form
      className="bg-white/90 border border-gray-100 p-8 rounded-2xl shadow-xl max-w-lg mx-auto flex flex-col gap-5 mt-8"
      onSubmit={handleSubmit}
    >
      <h2 className="text-2xl font-extrabold mb-2 text-gray-800 tracking-tight">
        {type === 'lost' ? 'Report Lost Item' : 'Report Found Item'}
      </h2>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
        className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-gray-700 text-base shadow-sm bg-white"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        required
        className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-gray-700 text-base shadow-sm resize-none min-h-[80px] bg-white"
      />
      <input
        name="location"
        value={form.location}
        onChange={handleChange}
        placeholder="Location"
        required
        className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-gray-700 text-base shadow-sm bg-white"
      />
      <input
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-gray-700 text-base shadow-sm bg-white"
      />
      <input
        name="image"
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-gray-700 text-base shadow-sm bg-white"
      />
      <button
        type="submit"
        className="mt-2 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold shadow hover:from-blue-600 hover:to-cyan-500 transition-all"
      >
        Submit
      </button>
    </form>
  );
}
