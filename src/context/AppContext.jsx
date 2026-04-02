import { createContext, useState, useEffect } from 'react';
import { initialTransactions } from '../data/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState('Viewer'); // 'Viewer' or 'Admin'
  
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Transactions state
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem('transactions');
    return savedData ? JSON.parse(savedData) : initialTransactions;
  });

  // Derived state
  const balance = transactions.reduce((acc, curr) => acc + (curr.type === 'income' ? curr.amount : -curr.amount), 0);
  const income = transactions.reduce((acc, curr) => acc + (curr.type === 'income' ? curr.amount : 0), 0);
  const expenses = transactions.reduce((acc, curr) => acc + (curr.type === 'expense' ? curr.amount : 0), 0);

  // Sync theme
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Sync transactions
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTx) => {
    if (role !== 'Admin') return;
    setTransactions([{ ...newTx, id: Date.now() }, ...transactions]);
  };

  const deleteTransaction = (id) => {
    if (role !== 'Admin') return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{
      role, setRole,
      darkMode, setDarkMode,
      transactions, addTransaction, deleteTransaction,
      balance, income, expenses
    }}>
      {children}
    </AppContext.Provider>
  );
};
