import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => authService.getStoredToken());
  const [currentUser, setCurrentUser] = useState(() => authService.getStoredUser());
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    authService.clearSession();
    setToken(null);
    setCurrentUser(null);
  }, []);

  // Restore and validate session on initial mount / page refresh
  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      const storedToken = authService.getStoredToken();
      if (!storedToken) {
        if (isMounted) {
          setToken(null);
          setCurrentUser(null);
          setLoading(false);
        }
        return;
      }

      try {
        const data = await authService.getMe();
        if (isMounted && data?.user) {
          setToken(storedToken);
          setCurrentUser(data.user);
          authService.saveSession(storedToken, data.user);
        }
      } catch {
        if (isMounted) {
          authService.clearSession();
          setToken(null);
          setCurrentUser(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    verifySession();

    const handleUnauthorized = () => {
      logout();
    };
    window.addEventListener('auth:unauthorized', handleUnauthorized);

    return () => {
      isMounted = false;
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, [logout]);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    authService.saveSession(data.token, data.user);
    setToken(data.token);
    setCurrentUser(data.user);
    return data;
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    return data;
  };

  const value = {
    currentUser,
    token,
    loading,
    isAuthenticated: Boolean(token && currentUser),
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
