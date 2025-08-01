import React, { createContext, useContext, useState, useEffect } from 'react';

const BalanceContext = createContext();

export const useBalance = () => useContext(BalanceContext);

export const BalanceProvider = ({ children }) => {
  // Try to get balance from localStorage, else default to 10000
  const [balance, setBalance] = useState(() => {
    const stored = localStorage.getItem('balance');
    return stored ? parseFloat(stored) : 10000;
  });

  useEffect(() => {
    localStorage.setItem('balance', balance);
  }, [balance]);

  return (
    <BalanceContext.Provider value={{ balance, setBalance }}>
      {children}
    </BalanceContext.Provider>
  );
};
