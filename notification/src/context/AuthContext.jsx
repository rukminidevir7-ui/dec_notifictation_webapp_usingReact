import { createContext, useState, useContext, useEffect } from 'react';
import { checkPasswordExpiry } from '../services/passwordExpiryService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [passwordExpiryInfo, setPasswordExpiryInfo] = useState(null);

  // Check if user is already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      
      // Check password expiry if available
      if (userData.daysUntilExpiry !== undefined) {
        const expiryInfo = checkPasswordExpiry(userData.daysUntilExpiry);
        setPasswordExpiryInfo(expiryInfo);
      }
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setError(null);
    
    // Check password expiry
    if (userData.daysUntilExpiry !== undefined) {
      const expiryInfo = checkPasswordExpiry(userData.daysUntilExpiry);
      setPasswordExpiryInfo(expiryInfo);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setPasswordExpiryInfo(null);
  };

  const value = {
    user,
    setUser,
    login,
    logout,
    loading,
    error,
    setError,
    passwordExpiryInfo,
    setPasswordExpiryInfo
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
