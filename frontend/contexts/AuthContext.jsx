import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();
const guestUser = { role: 'guest' };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(guestUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/auth/me', {
        withCredentials: true,
      });
      if (res.data) {
        setUser(res.data);
      }
    } catch (error) {
      console.log('Not authenticated');
      setUser(guestUser);
    } finally {
      setLoading(false);
    }
  };

  const login = async ({ username, password }) => {
    try {
      const res = await axios.post(
        'http://localhost:3001/api/login',
        { username, password },
        { withCredentials: true }
      );
      setUser(res.data.user);
      return { success: true, user: res.data.user };
    } catch (e) {
      return {
        success: false,
        message: e.response?.data?.message || 'Login failed',
      };
    }
  };

  const signup = async ({ username, password }) => {
    try {
      await axios.post(
        'http://localhost:3001/api/signup',
        { username, password },
        { withCredentials: true }
      );
      return { success: true };
    } catch (e) {
      return {
        success: false,
        message: e.response?.data?.message || 'Signup failed',
      };
    }
  };

  const logout = async () => {
    await axios.post(
      'http://localhost:3001/api/logout',
      {},
      { withCredentials: true }
    );
    setUser(guestUser);
  };

  if (loading) {
    return <div>Loading...</div>; // Or your loading component
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        signup,
        isAuthenticated: user.role !== 'guest',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
