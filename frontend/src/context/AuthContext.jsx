import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('pimpUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (data) => {
    let userData = data.user || data; 
    let token = data.token || localStorage.getItem('pimpToken');

    if (!token && data.token) {
        token = data.token;
    }

    setUser(userData);
    localStorage.setItem('pimpUser', JSON.stringify(userData));

    if (token) {
        localStorage.setItem('pimpToken', token);
    }
  };

  const updateBudget = (newBudget) => {
      if (user) {
          const updatedUser = { ...user, miciBudget: newBudget };
          setUser(updatedUser); 
          localStorage.setItem('pimpUser', JSON.stringify(updatedUser)); 
      }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pimpUser');
    localStorage.removeItem('pimpToken');
    window.location.href = "/login"; 
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateBudget }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);