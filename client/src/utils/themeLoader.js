/**
 * Theme Loader Utility
 * Dynamically loads and applies theme CSS files
 */

let currentTheme = null;

/**
 * Load a theme by name
 * @param {string} themeName - Name of the theme to load (e.g., 'default')
 * @returns {Promise<void>}
 */
export const loadTheme = async (themeName = 'default') => {
  // Remove existing theme link if present
  if (currentTheme) {
    const existingLink = document.getElementById('theme-stylesheet');
    if (existingLink) {
      existingLink.remove();
    }
  }

  try {
    // Import the theme CSS dynamically
    await import(`../styles/themes/${themeName}.css`);
    
    currentTheme = themeName;
    console.log(`Theme '${themeName}' loaded successfully`);
  } catch (error) {
    console.error(`Failed to load theme '${themeName}':`, error);
    
    // Fallback to default theme if not already trying to load it
    if (themeName !== 'default') {
      console.log('Falling back to default theme');
      await loadTheme('default');
    }
  }
};

/**
 * Get the currently active theme name
 * @returns {string|null}
 */
export const getCurrentTheme = () => {
  return currentTheme;
};

/**
 * Apply theme variables to the document root
 * This can be used for runtime theme customization
 * @param {Object} variables - CSS variable key-value pairs
 */
export const applyThemeVariables = (variables) => {
  const root = document.documentElement;
  
  Object.entries(variables).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
};

/**
 * Reset theme variables to defaults
 */
export const resetThemeVariables = () => {
  const root = document.documentElement;
  root.removeAttribute('style');
};

export default {
  loadTheme,
  getCurrentTheme,
  applyThemeVariables,
  resetThemeVariables
};
