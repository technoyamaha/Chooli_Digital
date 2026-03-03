# ReactPress Context Providers

This directory contains React Context providers for global state management.

## AuthContext

The `AuthContext` provides authentication state and methods throughout the application.

### Features

- **Global Authentication State**: Manages user, token, and authentication status
- **Persistent Sessions**: Automatically restores sessions from localStorage on app load
- **Automatic Token Management**: Stores and retrieves JWT tokens
- **Loading States**: Provides loading indicator during authentication checks

### Usage

#### 1. Wrap Your App with AuthProvider

```javascript
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      {/* Your app components */}
    </AuthProvider>
  );
}
```

#### 2. Use the useAuth Hook

```javascript
import { useAuth } from './context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### API

#### State Properties

- **user** (Object | null): Current user object with id, name, email, and role
- **token** (string | null): JWT authentication token
- **isAuthenticated** (boolean): Whether user is currently authenticated
- **loading** (boolean): Whether authentication check is in progress

#### Methods

##### login(email, password)

Authenticates a user and stores their session.

```javascript
const { login } = useAuth();

try {
  const result = await login('user@example.com', 'password123');
  console.log('Login successful:', result.user);
} catch (error) {
  console.error('Login failed:', error.response?.data?.message);
}
```

##### register(name, email, password)

Registers a new user and optionally logs them in automatically.

```javascript
const { register } = useAuth();

try {
  const result = await register('John Doe', 'john@example.com', 'password123');
  console.log('Registration successful:', result.user);
} catch (error) {
  console.error('Registration failed:', error.response?.data?.message);
}
```

##### logout()

Logs out the current user and clears their session.

```javascript
const { logout } = useAuth();

try {
  await logout();
  console.log('Logged out successfully');
} catch (error) {
  console.error('Logout failed:', error);
}
```

##### checkAuth()

Manually checks authentication status (automatically called on mount).

```javascript
const { checkAuth } = useAuth();

checkAuth(); // Restore session from localStorage
```

### Protected Routes Example

```javascript
import { Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Usage in routes
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
```

### Role-Based Access Example

```javascript
import { useAuth } from './context/AuthContext';

function AdminPanel() {
  const { user } = useAuth();

  if (user.role !== 'Admin') {
    return <div>Access denied. Admin only.</div>;
  }

  return <div>Admin Panel Content</div>;
}
```

### Session Persistence

The AuthContext automatically:
1. Saves token and user data to localStorage on login/register
2. Restores session from localStorage when the app loads
3. Clears localStorage on logout
4. Handles expired/invalid tokens via API interceptors

### Error Handling

All authentication methods throw errors that should be caught:

```javascript
const { login } = useAuth();

try {
  await login(email, password);
  // Success - redirect or update UI
} catch (error) {
  if (error.response?.status === 401) {
    setError('Invalid credentials');
  } else if (error.response?.status === 400) {
    setError('Please check your input');
  } else {
    setError('An error occurred. Please try again.');
  }
}
```

### Requirements Validation

This implementation satisfies the following requirements:

- **Requirement 2.1**: JWT token management
- **Requirement 2.6**: Token removal on logout
- **Requirement 34.3**: Secure token storage in localStorage
- **Authentication state management**: Global state for user authentication
- **Session restoration**: Automatic session recovery on app load

### Testing

The AuthContext includes comprehensive tests covering:
- Initial state
- Session restoration from localStorage
- Login/register/logout functionality
- Error handling
- Hook usage outside provider

Run tests with:

```bash
npm test
```

Note: If you encounter crypto-related test errors with Node 16, this is a known Vite 5 compatibility issue. The context works correctly in the application runtime.
