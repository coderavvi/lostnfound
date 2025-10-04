import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    try {
      const result = await signup({
        username: form.username,
        password: form.password,
      });
      if (result.success) {
        navigate('/login');
      } else {
        setError(result.message || 'Signup failed');
      }
    } catch (err) {
      setError('Signup failed. Please try again.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 border border-gray-100 p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col gap-6"
      >
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-2">
          Sign Up
        </h2>
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded">
            {error}
          </div>
        )}
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Choose a username"
            required
            className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-gray-700 text-base shadow-sm bg-white"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">Password</label>
          <div className="relative">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-gray-700 text-base shadow-sm w-full bg-white"
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 p-0 bg-transparent border-none outline-none"
              onClick={() => setShowPassword((s) => !s)}
              tabIndex={-1}
              style={{ boxShadow: 'none' }}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">Confirm Password</label>
          <input
            name="confirm"
            type={showPassword ? 'text' : 'password'}
            value={form.confirm}
            onChange={handleChange}
            placeholder="Confirm your password"
            required
            className="px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-gray-700 text-base shadow-sm bg-white"
          />
        </div>
        <button
          type="submit"
          className="mt-2 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold shadow hover:from-blue-600 hover:to-cyan-500 transition-all"
        >
          Sign Up
        </button>
        <div className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 hover:underline">
            Sign in
          </a>
        </div>
      </form>
    </div>
  );
}
