import { describe, it, expect, beforeEach, vi } from 'vitest';
import { loadTheme, getCurrentTheme, applyThemeVariables, resetThemeVariables } from '../themeLoader';

describe('Theme Loader', () => {
  beforeEach(() => {
    // Clear any existing theme
    const existingLink = document.getElementById('theme-stylesheet');
    if (existingLink) {
      existingLink.remove();
    }
    
    // Reset document root styles
    document.documentElement.removeAttribute('style');
  });

  describe('loadTheme', () => {
    it('should load the default theme', async () => {
      await loadTheme('default');
      expect(getCurrentTheme()).toBe('default');
    });

    it('should handle theme loading', async () => {
      const consoleSpy = vi.spyOn(console, 'log');
      await loadTheme('default');
      expect(consoleSpy).toHaveBeenCalledWith("Theme 'default' loaded successfully");
      consoleSpy.mockRestore();
    });
  });

  describe('getCurrentTheme', () => {
    it('should return the current theme name after loading', async () => {
      await loadTheme('default');
      expect(getCurrentTheme()).toBe('default');
    });
  });

  describe('applyThemeVariables', () => {
    it('should apply CSS variables to document root', () => {
      const variables = {
        '--test-color': '#ff0000',
        '--test-size': '16px'
      };

      applyThemeVariables(variables);

      const root = document.documentElement;
      expect(root.style.getPropertyValue('--test-color')).toBe('#ff0000');
      expect(root.style.getPropertyValue('--test-size')).toBe('16px');
    });

    it('should handle multiple variable updates', () => {
      applyThemeVariables({ '--var1': 'value1' });
      applyThemeVariables({ '--var2': 'value2' });

      const root = document.documentElement;
      expect(root.style.getPropertyValue('--var1')).toBe('value1');
      expect(root.style.getPropertyValue('--var2')).toBe('value2');
    });
  });

  describe('resetThemeVariables', () => {
    it('should remove all custom CSS variables', () => {
      applyThemeVariables({
        '--test-color': '#ff0000',
        '--test-size': '16px'
      });

      resetThemeVariables();

      const root = document.documentElement;
      expect(root.hasAttribute('style')).toBe(false);
    });
  });
});
