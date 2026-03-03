# Common UI Components

This directory contains reusable UI components used throughout the ReactPress application.

## Components

### Button
A versatile button component with multiple variants.

**Props:**
- `variant`: 'primary' | 'secondary' | 'danger' (default: 'primary')
- `type`: 'button' | 'submit' | 'reset' (default: 'button')
- `disabled`: boolean (default: false)
- `onClick`: function
- `className`: string (additional CSS classes)

**Usage:**
```jsx
import { Button } from '@/components/common'

<Button variant="primary" onClick={handleClick}>
  Click me
</Button>
```

### Input
A text input component with label and error display.

**Props:**
- `label`: string
- `type`: string (default: 'text')
- `name`: string
- `value`: string
- `onChange`: function
- `placeholder`: string
- `error`: string (error message to display)
- `required`: boolean (default: false)
- `disabled`: boolean (default: false)

**Usage:**
```jsx
import { Input } from '@/components/common'

<Input
  label="Email"
  type="email"
  name="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
  required
/>
```

### Textarea
A textarea component with label and error display.

**Props:**
- `label`: string
- `name`: string
- `value`: string
- `onChange`: function
- `placeholder`: string
- `error`: string
- `required`: boolean (default: false)
- `disabled`: boolean (default: false)
- `rows`: number (default: 4)

**Usage:**
```jsx
import { Textarea } from '@/components/common'

<Textarea
  label="Description"
  name="description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  rows={6}
/>
```

### Select
A dropdown select component with label and error display.

**Props:**
- `label`: string
- `name`: string
- `value`: string
- `onChange`: function
- `options`: array of { value, label }
- `error`: string
- `required`: boolean (default: false)
- `disabled`: boolean (default: false)
- `placeholder`: string (default: 'Select an option')

**Usage:**
```jsx
import { Select } from '@/components/common'

<Select
  label="Status"
  name="status"
  value={status}
  onChange={(e) => setStatus(e.target.value)}
  options={[
    { value: 'draft', label: 'Draft' },
    { value: 'published', label: 'Published' }
  ]}
/>
```

### Modal
A modal dialog component with overlay.

**Props:**
- `isOpen`: boolean
- `onClose`: function
- `title`: string
- `children`: React node (modal content)
- `footer`: React node (modal footer)
- `size`: 'small' | 'medium' | 'large' (default: 'medium')

**Usage:**
```jsx
import { Modal, Button } from '@/components/common'

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Delete"
  footer={
    <>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button variant="danger" onClick={handleDelete}>
        Delete
      </Button>
    </>
  }
>
  <p>Are you sure you want to delete this item?</p>
</Modal>
```

### Loading
A loading spinner component.

**Props:**
- `size`: 'small' | 'medium' | 'large' (default: 'medium')
- `text`: string (optional loading text)

**Usage:**
```jsx
import { Loading } from '@/components/common'

<Loading size="large" text="Loading posts..." />
```

### Alert
An alert/notification component with auto-close functionality.

**Props:**
- `type`: 'success' | 'error' | 'warning' | 'info' (default: 'info')
- `message`: string
- `onClose`: function
- `autoClose`: boolean (default: false)
- `duration`: number in ms (default: 3000)

**Usage:**
```jsx
import { Alert } from '@/components/common'

<Alert
  type="success"
  message="Post created successfully!"
  autoClose
  onClose={() => setAlert(null)}
/>
```

### SEO
A component for managing document title and meta tags for SEO and social sharing.

**Props:**
- `title`: string (default: 'ReactPress CMS')
- `description`: string (default: '')
- `image`: string (default: '')
- `url`: string (default: '')

**Usage:**
```jsx
import { SEO } from '@/components/common'

// In a blog post page
<SEO
  title="My Blog Post - ReactPress"
  description="This is an amazing blog post about React and CMS"
  image="https://example.com/images/post-featured.jpg"
  url="https://example.com/post/my-blog-post"
/>
```

**Features:**
- Updates document title
- Adds meta description tag
- Adds Open Graph tags (og:title, og:description, og:image, og:url, og:type)
- Adds Twitter Card tags (twitter:card, twitter:title, twitter:description, twitter:image)
- Automatically updates tags when props change
- Resets title to default on unmount

**Requirements:** 17.5-17.8

## Importing Components

You can import individual components or all at once:

```jsx
// Individual imports
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'

// Named imports from index
import { Button, Input, Modal } from '@/components/common'
```

## Styling

All components use CSS Modules for scoped styling. The styles are defined in corresponding `.module.css` files and use CSS variables from the global styles for consistency.
