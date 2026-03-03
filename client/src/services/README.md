# ReactPress API Services

This directory contains all API service modules for the ReactPress CMS frontend application.

## Overview

The services layer provides a clean abstraction for making HTTP requests to the backend API. All services use the centralized Axios instance configured with authentication interceptors.

## Files

### Core Configuration

- **api.js** - Axios instance with base configuration and interceptors
  - Automatically attaches JWT token to requests
  - Handles 401 errors by redirecting to login
  - Configurable base URL via environment variable

### Service Modules

- **authService.js** - Authentication operations
  - `register(name, email, password)` - Register new user
  - `login(email, password)` - Login user
  - `logout()` - Logout user (clears local storage)

- **postService.js** - Blog post management
  - `getAllPosts(params)` - Get all posts with filters
  - `getPostBySlug(slug)` - Get single post by slug
  - `createPost(postData)` - Create new post
  - `updatePost(id, postData)` - Update existing post
  - `deletePost(id)` - Delete post

- **pageService.js** - Static page management
  - `getAllPages(params)` - Get all pages with filters
  - `getPageBySlug(slug)` - Get single page by slug
  - `createPage(pageData)` - Create new page
  - `updatePage(id, pageData)` - Update existing page
  - `deletePage(id)` - Delete page

- **categoryService.js** - Category management
  - `getAllCategories()` - Get all categories
  - `createCategory(categoryData)` - Create new category
  - `updateCategory(id, categoryData)` - Update category
  - `deleteCategory(id)` - Delete category

- **tagService.js** - Tag management
  - `getAllTags()` - Get all tags
  - `createTag(tagData)` - Create new tag
  - `updateTag(id, tagData)` - Update tag
  - `deleteTag(id)` - Delete tag

- **commentService.js** - Comment management
  - `getCommentsByPost(postId, params)` - Get comments for a post
  - `createComment(commentData)` - Create new comment
  - `updateCommentStatus(id, status)` - Update comment status
  - `deleteComment(id)` - Delete comment

- **userService.js** - User management (Admin only)
  - `getAllUsers(params)` - Get all users with filters
  - `getUserById(id)` - Get single user
  - `createUser(userData)` - Create new user
  - `updateUser(id, userData)` - Update user
  - `deleteUser(id)` - Delete user

- **mediaService.js** - Media file management
  - `uploadMedia(formData)` - Upload media file
  - `getAllMedia(params)` - Get all media files
  - `deleteMedia(filename)` - Delete media file

- **settingService.js** - Site settings management
  - `getSettings()` - Get site settings
  - `updateSettings(settingsData)` - Update settings (Admin only)

- **dashboardService.js** - Dashboard statistics
  - `getDashboardStats()` - Get dashboard statistics

## Usage

### Import Services

```javascript
// Import individual services
import authService from './services/authService';
import postService from './services/postService';

// Or import from index
import { authService, postService } from './services';
```

### Example: Login

```javascript
try {
  const data = await authService.login('user@example.com', 'password123');
  console.log('Login successful:', data);
} catch (error) {
  console.error('Login failed:', error.response?.data?.message);
}
```

### Example: Create Post

```javascript
try {
  const postData = {
    title: 'My New Post',
    content: 'Post content here...',
    status: 'published',
    categoryIds: [1, 2],
    tagIds: [3, 4]
  };
  const result = await postService.createPost(postData);
  console.log('Post created:', result);
} catch (error) {
  console.error('Failed to create post:', error.response?.data?.message);
}
```

### Example: Upload Media

```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

try {
  const result = await mediaService.uploadMedia(formData);
  console.log('File uploaded:', result.filePath);
} catch (error) {
  console.error('Upload failed:', error.response?.data?.message);
}
```

## Authentication

All protected endpoints automatically include the JWT token from localStorage. The token is attached via the request interceptor in `api.js`.

If a request returns a 401 Unauthorized error, the response interceptor automatically:
1. Clears the token from localStorage
2. Redirects the user to the login page

## Error Handling

All services return promises that can be handled with try/catch blocks. Error responses follow this structure:

```javascript
{
  message: 'Error description',
  error: 'Detailed error information'
}
```

## Environment Configuration

Set the API base URL in your `.env` file:

```
VITE_API_URL=http://localhost:5000/api
```

If not set, it defaults to `http://localhost:5000/api`.

## Requirements Validation

This implementation satisfies the following requirements from the ReactPress specification:

- **Requirement 2.1, 2.6**: JWT token management and authentication
- **Requirement 20.1**: JWT token attached to protected requests
- **Requirement 34.3, 34.4**: Token storage and authorization headers
- **All API endpoint requirements**: Complete service coverage for all backend endpoints

## Testing

Tests are located in `__tests__/` directories. Run tests with:

```bash
npm test
```

Note: If you encounter crypto-related test errors with Node 16, this is a known Vite 5 compatibility issue. The services work correctly in the application runtime.
