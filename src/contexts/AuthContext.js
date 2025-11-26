import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      const savedRemember = await AsyncStorage.getItem('rememberMe');
      
      if (savedUser && savedRemember === 'true') {
        setUser(JSON.parse(savedUser));
        setRememberMe(true);
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password, remember = false) => {
    try {
      // Simulación de login - En producción, hacer petición a API
      const mockUser = {
        id: '1',
        name: 'Admin Usuario',
        email: email,
        role: email.includes('admin') ? 'admin' : email.includes('tecnico') ? 'tecnico' : 'user',
        phone: '+52 555 123 4567',
        avatar: null,
      };

      setUser(mockUser);
      setRememberMe(remember);

      if (remember) {
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        await AsyncStorage.setItem('rememberMe', 'true');
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const loginWithBiometric = async () => {
    try {
      // Implementar autenticación biométrica
      const savedUser = await AsyncStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        return { success: true };
      }
      return { success: false, error: 'No hay usuario guardado' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const loginWithSSO = async (provider) => {
    try {
      // Implementar SSO
      // En producción, integrar con Microsoft, Google, etc.
      return { success: false, error: 'SSO no implementado aún' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      if (!rememberMe) {
        await AsyncStorage.removeItem('user');
        await AsyncStorage.removeItem('rememberMe');
      }
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const updateProfile = async (data) => {
    try {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      
      if (rememberMe) {
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      }
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    isLoading,
    rememberMe,
    login,
    loginWithBiometric,
    loginWithSSO,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isTechnician: user?.role === 'tecnico',
    isUser: user?.role === 'user',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
