import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAnimated, setIsAnimated] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const toggleAnimations = () => {
    setIsAnimated(prev => !prev);
  };

  const value = {
    isDarkMode,
    isAnimated,
    toggleDarkMode,
    toggleAnimations
  };

  return (
    <ThemeContext.Provider value={value}>
      <div className={`app ${isDarkMode ? 'dark-theme' : ''} ${isAnimated ? 'animations-enabled' : ''}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};