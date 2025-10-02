import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem("pos-user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = (user, token) => {
  setUser(user);
  sessionStorage.setItem("pos-user", JSON.stringify(user));
  sessionStorage.setItem("pos-token", token);
};


  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("pos-user");
    sessionStorage.removeItem("pos-token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
