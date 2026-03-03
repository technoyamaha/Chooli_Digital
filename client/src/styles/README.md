# Styles Directory

This directory contains global styles and CSS modules for the ReactPress application.

## Files

- **index.css**: Global styles, CSS reset, typography, and utility classes
- **Component.module.css**: CSS modules for component-scoped styles (create as needed)

## CSS Modules

CSS Modules provide component-scoped styling. To use CSS modules:

1. Create a file with `.module.css` extension (e.g., `Button.module.css`)
2. Import in your component: `import styles from './Button.module.css'`
3. Use className: `<button className={styles.button}>Click me</button>`

Example CSS Module:

```css
/* Button.module.css */
.button {
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-weight: 500;
  transition: all var(--transition-base);
}

.primary {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.primary:hover {
  background-color: var(--color-primary-dark);
}
```

## Responsive Design

The application uses a mobile-first approach with the following breakpoints:

- **sm**: 640px (landscape phones)
- **md**: 768px (tablets)
- **lg**: 1024px (desktops)
- **xl**: 1280px (large desktops)

Use responsive utility classes like `md:hidden`, `lg:flex`, etc.

## CSS Variables

All CSS variables are defined in `index.css` under `:root`. Use these variables for consistent styling:

- Colors: `var(--color-primary)`, `var(--color-gray-500)`, etc.
- Spacing: `var(--spacing-sm)`, `var(--spacing-md)`, etc.
- Typography: `var(--font-sans)`, `var(--font-mono)`
- Shadows: `var(--shadow-sm)`, `var(--shadow-md)`, etc.
- Border radius: `var(--radius-sm)`, `var(--radius-md)`, etc.
- Transitions: `var(--transition-fast)`, `var(--transition-base)`, etc.
