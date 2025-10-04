import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationsContext';
export default function Navbar() {
  const { user, logout } = useAuth();
  const { unreadMessages } = useNotifications();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg shadow-lg mb-8 rounded-b-xl border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="font-bold text-2xl text-blue-700 tracking-tight drop-shadow-sm"
        >
          <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            ABU Campus Lost & Found Portal
          </span>
        </Link>
        <div className="flex gap-2 sm:gap-4 items-center">
          {user.role === 'admin' && (
            <>
              <div className="relative">
                <NavLink to="/admin" label="Admin" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
              </div>
              <NavLink to="/lost" label="Lost Items" />
              <NavLink to="/found" label="Found Items" />
              <button
                onClick={handleLogout}
                className="ml-2 px-3 py-1 rounded text-sm font-medium text-gray-500 hover:text-white hover:bg-red-500 transition"
              >
                Logout
              </button>
            </>
          )}
          {user.role !== 'guest' && user.role !== 'admin' && (
            <>
              <NavLink to="/lost" label="Lost Items" />
              <NavLink to="/found" label="Found Items" />
              <NavLink to="/post-lost" label="Post Lost" />
              <NavLink to="/post-found" label="Post Found" />
              <div className="relative inline-block">
                <NavLink to="/messages" label="Messages" />
                {unreadMessages > 0 && (
                  <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
                )}
              </div>
              <NavLink to="/profile" label="Profile" />
              <button
                onClick={handleLogout}
                className="ml-2 px-3 py-1 rounded text-sm font-medium text-gray-500 hover:text-white hover:bg-red-500 transition"
              >
                Logout
              </button>
            </>
          )}
          {(user.role === 'guest' || !user.role) && (
            <Link
              to="/login"
              className="ml-2 px-3 py-1 rounded text-sm font-medium text-blue-500 hover:bg-blue-100 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, label }) {
  return (
    <Link
      to={to}
      className="px-3 py-1 rounded text-sm font-medium transition-colors duration-200 text-gray-700 hover:text-blue-600 hover:bg-blue-50 [&.active]:bg-blue-600 [&.active]:text-white [&.active]:shadow-md"
    >
      {label}
    </Link>
  );
}
