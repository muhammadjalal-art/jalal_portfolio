import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

// 'cosmic' ko hata kar 'water' add kiya hai
const themeList = ['monochrome', 'water', 'glass', 'bubble', 'nature', 'desert'];

export const ThemeProvider = ({ children }) => {
  const [themeIndex, setThemeIndex] = useState(0);

  const activeTheme = themeList[themeIndex];

  useEffect(() => {
    // HTML tag mein data-theme attribute set karo taake CSS usko pehchan sake
    document.documentElement.setAttribute('data-theme', activeTheme);
  }, [activeTheme]);

  // Button click par agla theme select karne ka function
  const nextTheme = () => {
    setThemeIndex((prevIndex) => (prevIndex + 1) % themeList.length);
  };

  return (
    <ThemeContext.Provider value={{ activeTheme, nextTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};