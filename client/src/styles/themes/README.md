# ReactPress Themes

This directory contains theme files for the ReactPress public website. Themes control the visual appearance of the public-facing pages including colors, typography, spacing, and responsive behavior.

## Default Theme

The `default.css` theme provides a clean, modern design with:

- **Professional color palette** with primary, secondary, and accent colors
- **Responsive typography** that scales appropriately across devices
- **Comprehensive spacing system** for consistent layouts
- **Smooth transitions and animations** for enhanced user experience
- **Full responsive design** supporting mobile, tablet, and desktop
- **Accessibility features** including reduced motion support
- **Touch-optimized** for mobile devices with appropriate target sizes

## Theme Structure

Each theme file should define CSS custom properties (variables) for:

### Colors
- Primary, secondary, and accent colors
- Text colors (primary, secondary, muted, inverse)
- Background and surface colors
- Status colors (success, warning, error, info)
- Border and divider colors

### Typography
- Font families (primary, heading, monospace)
- Font sizes (xs through 5xl)
- Line heights (tight, normal, relaxed, loose)
- Font weights (light through bold)

### Spacing
- Spacing scale (0 through 20)
- Container padding and max-width
- Component-specific spacing

### Visual Effects
- Border radius values
- Box shadows
- Transitions and animations
- Z-index scale

### Layout
- Container dimensions
- Header and footer heights
- Responsive breakpoints

## Using Themes

### Loading a Theme

Themes are automatically loaded by the application. The default theme is loaded on app initialization in `App.jsx`:

```javascript
import { loadTheme } from './utils/themeLoader';

useEffect(() => {
  loadTheme('default');
}, []);
```

### Switching Themes

To switch themes dynamically (e.g., from settings):

```javascript
import { loadTheme } from '../utils/themeLoader';

const handleThemeChange = async (themeName) => {
  await loadTheme(themeName);
};
```

### Using Theme Variables in Components

Reference theme variables in your CSS modules:

```css
.myComponent {
  background-color: var(--theme-primary);
  color: var(--theme-text-inverse);
  padding: var(--theme-space-4);
  border-radius: var(--theme-radius-md);
  box-shadow: var(--theme-shadow-md);
  transition: all var(--theme-transition-base);
}
```

### Using Theme Classes

The default theme provides utility classes for common patterns:

```jsx
<header className="theme-header">
  <nav>
    <a className="theme-nav-link">Home</a>
  </nav>
</header>

<article className="theme-post-card">
  <div className="theme-content">
    <h1>Post Title</h1>
    <p>Post content...</p>
  </div>
</article>

<button className="theme-btn-primary">Click Me</button>
<button className="theme-btn-secondary">Cancel</button>

<span className="theme-category-tag">Technology</span>
```

## Creating a Custom Theme

To create a new theme:

1. **Create a new CSS file** in this directory (e.g., `dark.css`, `minimal.css`)

2. **Define all required CSS variables** following the structure of `default.css`

3. **Customize component styles** using the theme variables

4. **Test responsive behavior** across all breakpoints

5. **Ensure accessibility** with proper contrast ratios and reduced motion support

### Example Custom Theme Structure

```css
/* mytheme.css */
:root {
  /* Colors */
  --theme-primary: #your-color;
  --theme-secondary: #your-color;
  /* ... define all variables ... */
}

/* Component styles */
.theme-header {
  /* Your custom header styles */
}

.theme-post-card {
  /* Your custom card styles */
}

/* Responsive overrides */
@media (min-width: 768px) {
  /* Tablet styles */
}

@media (min-width: 1024px) {
  /* Desktop styles */
}
```

## Theme Requirements

All themes must:

1. **Define all CSS variables** used by the application
2. **Support responsive design** with mobile-first approach
3. **Maintain accessibility** with WCAG 2.1 AA contrast ratios
4. **Include touch optimizations** for mobile devices
5. **Support reduced motion** preferences
6. **Provide smooth transitions** for interactive elements
7. **Use semantic color names** that describe purpose, not appearance

## Responsive Breakpoints

Themes should support these standard breakpoints:

- **Mobile**: < 640px (default)
- **Small (sm)**: ≥ 640px (landscape phones)
- **Medium (md)**: ≥ 768px (tablets)
- **Large (lg)**: ≥ 1024px (desktops)
- **Extra Large (xl)**: ≥ 1280px (large desktops)

## Accessibility Guidelines

When creating themes:

- **Color Contrast**: Ensure text has at least 4.5:1 contrast ratio with background
- **Touch Targets**: Minimum 44x44px for interactive elements on touch devices
- **Focus Indicators**: Provide visible focus states for keyboard navigation
- **Reduced Motion**: Respect `prefers-reduced-motion` media query
- **Semantic Colors**: Use meaningful color names (e.g., `--theme-error` not `--theme-red`)

## Testing Your Theme

Before deploying a custom theme:

1. Test on multiple devices (mobile, tablet, desktop)
2. Verify color contrast with accessibility tools
3. Test with keyboard navigation
4. Enable reduced motion and verify animations are minimal
5. Test in different browsers (Chrome, Firefox, Safari, Edge)
6. Verify all components render correctly
7. Check responsive behavior at all breakpoints

## Theme Variables Reference

See `default.css` for the complete list of available CSS variables and their default values.

## Admin Dashboard Styling

Note: The admin dashboard uses separate styling defined in `src/styles/index.css` and component-specific CSS modules. Themes only affect the public-facing website (home, blog, posts, pages).

## Future Enhancements

Potential theme system improvements:

- Theme preview in settings
- User-selectable themes
- Dark mode toggle
- Theme customization UI
- Theme marketplace
- Per-page theme overrides
- Seasonal theme scheduling
