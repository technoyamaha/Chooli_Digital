import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ScrollToTop from './components/common/ScrollToTop';
import { Login, Register } from './pages/auth';
import { Home, BlogList, SinglePost, SinglePage, CategoryPosts } from './pages/public';
import Services from './pages/public/Services';
import ServiceDetail from './pages/public/ServiceDetail';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import PPCPage from './pages/public/PPCPage';
import GivingBack from './pages/public/GivingBack';
import {
  Dashboard,
  // sourav 
  Homepage,
  PostList,
  PageList,
  CategoryList,
  TagList,
  CommentList,
  UserList,
  MediaManager,
  Settings,
  SocialSettings,
} from './pages/admin';
import ServicesBuilder from './pages/admin/Services';
import AboutUsBuilder from './pages/admin/AboutUs';

import PayPerClick from "./pages/admin/PayPerClick";

// 09-03-2026
import ContactUsBuilder from './pages/admin/ContactUs';

import ServiceBuilder from "./pages/admin/ServiceBuilder";
import PostForm from './pages/admin/PostForm';
import PageForm from './pages/admin/PageForm';
import CategoryForm from './pages/admin/CategoryForm';
import TagForm from './pages/admin/TagForm';
import UserForm from './pages/admin/UserForm';
import AdminLayout from './layouts/AdminLayout';
import PublicLayout from './layouts/PublicLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import { loadTheme } from './utils/themeLoader';
import settingService from './services/settingService';

function App() {
  useEffect(() => {
    const initializeTheme = async () => {
      try {       
        const response = await settingService.getSettings();
        const activeTheme = response.settings?.activeTheme || 'default';
        await loadTheme(activeTheme);
      } catch (error) {
        // If settings fetch fails, fall back to default theme
        console.error('Failed to fetch settings, using default theme:', error);
        await loadTheme('default');
      }
    };

    initializeTheme();
  }, []);

  return (
    <Router basename="/">
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          {/* Public routes with PublicLayout */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/post/:slug" element={<SinglePost />} />
            <Route path="/giving-back" element={<GivingBack />} />
            <Route path="/page/:slug" element={<SinglePage />} />
            <Route path="/category/:slug" element={<CategoryPosts />} />
            {/* <Route path="/services" element={<Services />} /> */}
            <Route path="/seo" element={<Services />} />
            {/* <Route path="/services/ppc-advertising" element={<PPCPage />} /> */}
            <Route path="/pay-per-click" element={<PPCPage />} />
            <Route path="/web-dev" element={<ServiceDetail />} />
            {/* <Route path="/services/:slug" element={<ServiceDetail />} /> */}
            <Route path="/about-us" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pay-per-click" element={<PPCPage />} />
            <Route path="/ppc-advertising" element={<PPCPage />} />
            <Route path="/giving-back" element={<GivingBack />} />
          </Route>

          {/* Authentication routes (no layout) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin routes - Admin only */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="posts" element={<PostList />} />
            <Route path="posts/new" element={<PostForm />} />
            <Route path="posts/edit/:id" element={<PostForm />} />
            <Route path="pages" element={<PageList />} />
            <Route path="pages/new" element={<PageForm />} />
            <Route path="pages/edit/:id" element={<PageForm />} />
            <Route path="categories" element={<CategoryList />} />
            <Route path="categories/new" element={<CategoryForm />} />
            <Route path="categories/edit/:id" element={<CategoryForm />} />
            <Route path="tags" element={<TagList />} />
            <Route path="tags/new" element={<TagForm />} />
            <Route path="tags/edit/:id" element={<TagForm />} />
            <Route path="comments" element={<CommentList />} />
            <Route path="media" element={<MediaManager />} />
            <Route path="settings" element={<Settings />} />
            {/* sourav 02-03-2026 */}
            <Route path="/admin/settings/social" element={<SocialSettings />} />
            <Route path="users" element={<UserList />} />
            <Route path="users/new" element={<UserForm />} />
            <Route path="users/edit/:id" element={<UserForm />} />
            {/* sourav 27-02-2026 */}
            <Route path="home" element={<Homepage />} />

            <Route path="services" element={<ServicesBuilder />} />
            <Route path="about-us" element={<AboutUsBuilder />} /> 
           
            <Route path="services/:slug" element={<ServiceBuilder />} />
            <Route path="contact-us" element={<ContactUsBuilder />} />

            <Route path="pay-per-click" element={<PayPerClick />} />          

          </Route>

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
