import React, { createContext, useContext, type ReactNode } from 'react';

interface ThemeContextType {
  theme: 'PULSE' | 'CLASSIC';
}

const ThemeContext = createContext<ThemeContextType>({ theme: 'PULSE' });

export const ThemeProvider: React.FC<{
  theme: 'PULSE' | 'CLASSIC';
  children: ReactNode;
}> = ({ theme, children }) => {
  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
