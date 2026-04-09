// src/config/themes.js
// Multi-Theme Configuration System for Light & Dark Modes

export const themes = {
  // ========== LIGHT THEMES ==========
  
  // Light Theme 1: Oceanic Elegance (Current - Keep as is)
  lightOceanic: {
    id: 'lightOceanic',
    name: 'Oceanic Elegance',
    mode: 'light',
    category: 'light',
    description: 'Warm beige with deep navy accents',
    colors: {
      primary: '#FFC570',      // Warm gold
      secondary: '#EFD2B0',    // Soft beige
      tertiary: '#547792',     // Muted blue
      dark: '#1A3263',         // Deep navy
      white: '#FFFFFF',
      lightGray: '#F5F5F5',
      darkGray: '#333333',
      success: '#4CAF50',
      error: '#f44336',
      warning: '#ff9800'
    }
  },
  
  // Light Theme 2: Soft Pastel
  lightPastel: {
    id: 'lightPastel',
    name: 'Soft Pastel',
    mode: 'light',
    category: 'light',
    description: 'Gentle pastel colors for a calming feel',
    colors: {
      primary: '#F4A261',      // Warm orange
      secondary: '#E9C46A',    // Soft yellow
      tertiary: '#2A9D8F',     // Teal
      dark: '#264653',         // Dark teal
      white: '#FFFFFF',
      lightGray: '#F8F9FA',
      darkGray: '#6C757D',
      success: '#4CAF50',
      error: '#f44336',
      warning: '#ff9800'
    }
  },
  
  // Light Theme 3: Royal Elegance
  lightRoyal: {
    id: 'lightRoyal',
    name: 'Royal Elegance',
    mode: 'light',
    category: 'light',
    description: 'Purple and gold royal theme',
    colors: {
      primary: '#C5A3FF',      // Lavender
      secondary: '#F3E8FF',    // Light purple
      tertiary: '#9B59B6',     // Purple
      dark: '#2C0B4E',         // Deep purple
      white: '#FFFFFF',
      lightGray: '#F9F0FF',
      darkGray: '#6C3483',
      success: '#4CAF50',
      error: '#f44336',
      warning: '#ff9800'
    }
  },
  
  // Light Theme 4: Fresh Mint
  lightMint: {
    id: 'lightMint',
    name: 'Fresh Mint',
    mode: 'light',
    category: 'light',
    description: 'Fresh green and mint theme',
    colors: {
      primary: '#A8E6CF',      // Mint green
      secondary: '#DCEDC1',    // Light green
      tertiary: '#FFD3B6',     // Peach
      dark: '#2C5F2D',         // Forest green
      white: '#FFFFFF',
      lightGray: '#F5F5F5',
      darkGray: '#555555',
      success: '#4CAF50',
      error: '#f44336',
      warning: '#ff9800'
    }
  },
  
  // ========== DARK THEMES ==========
  
  // Dark Theme 1: Deep Ocean (Your suggested colors)
  darkOcean: {
    id: 'darkOcean',
    name: 'Deep Ocean',
    mode: 'dark',
    category: 'dark',
    description: 'Deep navy blue with warm beige accents',
    colors: {
      primary: '#D2C1B6',      // Warm beige
      secondary: '#234C6A',    // Medium navy
      tertiary: '#456882',     // Muted blue
      dark: '#D2C1B6',         // Warm beige text
      white: '#1B3C53',        // Deep navy background
      lightGray: '#2D5A7A',
      darkGray: '#456882',
      success: '#6BBF6F',
      error: '#f6685e',
      warning: '#ffb74d'
    }
  },
  
  // Dark Theme 2: Midnight Blue
  darkMidnight: {
    id: 'darkMidnight',
    name: 'Midnight Blue',
    mode: 'dark',
    category: 'dark',
    description: 'Deep midnight blue with gold accents',
    colors: {
      primary: '#FFC570',      // Gold
      secondary: '#1A2A3A',    // Dark blue-gray
      tertiary: '#2C4C6E',     // Muted blue
      dark: '#FFC570',         // Gold text
      white: '#0F1A24',        // Very dark blue
      lightGray: '#1E2F3D',
      darkGray: '#4A6A85',
      success: '#4CAF50',
      error: '#f44336',
      warning: '#ff9800'
    }
  },
  
  // Dark Theme 3: Forest Night
  darkForest: {
    id: 'darkForest',
    name: 'Forest Night',
    mode: 'dark',
    category: 'dark',
    description: 'Dark forest green with sage accents',
    colors: {
      primary: '#A8D5BA',      // Sage green
      secondary: '#1A2E24',    // Dark forest
      tertiary: '#2D4A3E',     // Muted green
      dark: '#E8F0E8',         // Light green-white
      white: '#0D1F18',        // Very dark green
      lightGray: '#243B30',
      darkGray: '#5B8C6F',
      success: '#81C784',
      error: '#e57373',
      warning: '#ffb74d'
    }
  },
  
  // Dark Theme 4: Royal Night
  darkRoyal: {
    id: 'darkRoyal',
    name: 'Royal Night',
    mode: 'dark',
    category: 'dark',
    description: 'Dark purple with rose gold accents',
    colors: {
      primary: '#E8B4B8',      // Rose gold
      secondary: '#2D1B36',    // Dark purple
      tertiary: '#6B4E6E',     // Muted purple
      dark: '#F0D9E0',         // Light pink text
      white: '#1A0F20',        // Dark purple-black
      lightGray: '#3D2648',
      darkGray: '#B898C7',
      success: '#81C784',
      error: '#e57373',
      warning: '#ffb74d'
    }
  },
  
  // Dark Theme 5: Slate Gray
  darkSlate: {
    id: 'darkSlate',
    name: 'Slate Gray',
    mode: 'dark',
    category: 'dark',
    description: 'Modern slate gray with teal accents',
    colors: {
      primary: '#4ECDC4',      // Teal
      secondary: '#2C3E50',    // Dark slate
      tertiary: '#34495E',     // Muted slate
      dark: '#ECF0F1',         // Light gray text
      white: '#1A252F',        // Dark slate background
      lightGray: '#2C3E50',
      darkGray: '#7F8C8D',
      success: '#4CAF50',
      error: '#f44336',
      warning: '#ff9800'
    }
  },
  
  // Dark Theme 6: Warm Coffee
  darkCoffee: {
    id: 'darkCoffee',
    name: 'Warm Coffee',
    mode: 'dark',
    category: 'dark',
    description: 'Warm coffee brown with caramel accents',
    colors: {
      primary: '#D4A373',      // Caramel
      secondary: '#3E2723',    // Dark coffee
      tertiary: '#5D4037',     // Muted brown
      dark: '#EFE0D4',         // Cream text
      white: '#2D1A11',        // Dark brown background
      lightGray: '#4E342E',
      darkGray: '#8D6E63',
      success: '#81C784',
      error: '#e57373',
      warning: '#ffb74d'
    }
  }
};

// Get saved theme from localStorage
export const getSavedTheme = () => {
  const saved = localStorage.getItem('salon_theme');
  if (saved && themes[saved]) {
    return saved;
  }
  return 'lightOceanic'; // Default theme
};

// Apply theme to CSS variables
export const applyTheme = (themeId) => {
  const theme = themes[themeId];
  if (!theme) return;
  
  const root = document.documentElement;
  
  // Set CSS variables
  root.style.setProperty('--color-primary', theme.colors.primary);
  root.style.setProperty('--color-secondary', theme.colors.secondary);
  root.style.setProperty('--color-tertiary', theme.colors.tertiary);
  root.style.setProperty('--color-dark', theme.colors.dark);
  root.style.setProperty('--color-white', theme.colors.white);
  root.style.setProperty('--color-light-gray', theme.colors.lightGray);
  root.style.setProperty('--color-dark-gray', theme.colors.darkGray);
  root.style.setProperty('--color-success', theme.colors.success);
  root.style.setProperty('--color-error', theme.colors.error);
  root.style.setProperty('--color-warning', theme.colors.warning);
  
  // Set data attribute for body class
  document.body.setAttribute('data-theme', themeId);
  document.body.setAttribute('data-mode', theme.mode);
  
  // Add/remove dark class for compatibility
  if (theme.mode === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  
  // Save to localStorage
  localStorage.setItem('salon_theme', themeId);
};

// Get themes by category
export const getThemesByCategory = (category) => {
  return Object.keys(themes)
    .filter(key => themes[key].category === category)
    .map(key => ({
      id: key,
      name: themes[key].name,
      mode: themes[key].mode,
      description: themes[key].description,
      previewColor: themes[key].colors.primary
    }));
};

// Get all themes
export const getAllThemes = () => {
  return Object.keys(themes).map(key => ({
    id: key,
    name: themes[key].name,
    mode: themes[key].mode,
    category: themes[key].category,
    description: themes[key].description,
    previewColor: themes[key].colors.primary
  }));
};
