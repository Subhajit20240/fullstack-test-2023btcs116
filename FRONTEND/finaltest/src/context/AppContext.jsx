import React, { createContext, useContext, useMemo } from 'react';

const Ctx = createContext(null);

export function AppProvider({ children }) {
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  const value = useMemo(() => ({ apiBase }), [apiBase]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
