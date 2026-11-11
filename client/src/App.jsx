import { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { InitialDataProvider } from './context/InitialDataContext';
import ScrollToTop from './components/common/ScrollToTop';
import api from './services/api';
import Loading from './components/common/Loading';
import AdminLayout from './layouts/AdminLayout';
import PublicLayout from './layouts/PublicLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import { loadTheme } from './utils/themeLoader';
import settingService from './services/settingService';
import { useInitialData } from './context/InitialDataContext';
import NestedPageRoute from './pages/public/NestedPageRoute';
import ThankYou from './pages/public/ThankYou';

// Public pages - eager loaded so server rendering can output real page HTML.
import {
  Home,
  BlogList,
  SinglePost,
  SinglePage,
  CategoryPosts,
  Services,
  ServiceDetail,
  About,
  Contact,
  PPCPage,
  GivingBack,
} from './pages/public';
import { Login, Register } from './pages/auth';

const LocalSEO = lazy(() => import('./pages/public/LocalSEO'));

// Admin pages - all lazy loaded
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const Homepage = lazy(() => import('./pages/admin/Homepage'));
const PostList = lazy(() => import('./pages/admin/PostList'));
const PostForm = lazy(() => import('./pages/admin/PostForm'));
const PageList = lazy(() => import('./pages/admin/PageList'));
const PageForm = lazy(() => import('./pages/admin/PageForm'));
const FlexiblePageBuilder = lazy(() => import('./pages/admin/FlexiblePageBuilder'));
const FormManager = lazy(() => import('./pages/admin/FormManager'));
const CategoryList = lazy(() => import('./pages/admin/CategoryList'));
const CategoryForm = lazy(() => import('./pages/admin/CategoryForm'));
const TagList = lazy(() => import('./pages/admin/TagList'));
const TagForm = lazy(() => import('./pages/admin/TagForm'));
const CommentList = lazy(() => import('./pages/admin/CommentList'));
const UserList = lazy(() => import('./pages/admin/UserList'));
const UserForm = lazy(() => import('./pages/admin/UserForm'));
const MediaManager = lazy(() => import('./pages/admin/MediaManager'));
const Settings = lazy(() => import('./pages/admin/Settings'));
const SocialSettings = lazy(() => import('./pages/admin/SocialSettings'));
const ServicesBuilder = lazy(() => import('./pages/admin/Services'));
const AboutUsBuilder = lazy(() => import('./pages/admin/AboutUs'));
const PayPerClick = lazy(() => import('./pages/admin/PayPerClick'));
const ContactUsBuilder = lazy(() => import('./pages/admin/ContactUs'));
const ServiceBuilder = lazy(() => import('./pages/admin/ServiceBuilder'));
// Sourav
const GivingBackBuilder = lazy(() => import('./pages/admin/GivingBack'));

const SlugRouter = () => {
  const { slug } = useParams();
  const initialData = useInitialData();
  const initialRoute = initialData.route?.slug === slug ? initialData.route : null;
  // A root-level blog URL stays clean (for example /google-ads-vs-seo).
  // Check the post endpoint first; only look for a page when that post does
  // not exist. This means a successful post response never calls pages/slug.
  const [type, setType] = useState(initialRoute?.type || null);
  const [resolvedPost, setResolvedPost] = useState(initialRoute?.type === 'post' ? initialRoute.post : null);
  const [resolvedPage, setResolvedPage] = useState(initialRoute?.type === 'page' ? initialRoute.page : null);

  useEffect(() => {
    if (initialRoute) {
      setType(initialRoute.type);
      setResolvedPost(initialRoute.type === 'post' ? initialRoute.post : null);
      setResolvedPage(initialRoute.type === 'page' ? initialRoute.page : null);
      return;
    }
    setType(null);
    setResolvedPost(null);
    setResolvedPage(null);
    api.get(`/public/posts/slug/${slug}`)
      .then((response) => {
        setResolvedPost(response.data.post);
        setType('post');
      })
      .catch(() =>
        api.get('/public/pages/slug', { params: { slug } })
          .then((response) => {
            setResolvedPage(response.data.page);
            setType('page');
          })
          .catch(() => setType('notfound'))
      );
  }, [slug, initialRoute]);

  if (type === null) return <Loading />;
  if (type === 'post') return <SinglePost key={slug} initialPost={resolvedPost} />;
  if (type === 'page') return <SinglePage key={slug} resolvedPage={resolvedPage} />;
  if (type === 'services') return <Services />;
  return (
    <section className="bussiness-block define_float">
      <div className="container">
        <div className="heading-wrapper text-center">
          <h2 className="sub-h2">Page not found</h2>
        </div>
      </div>
    </section>
  );
};

function App({ router: RouterComponent = Router, location, initialData = {} }) {
  const isSsrRender = RouterComponent !== Router;
  useEffect(() => {
    const initializeTheme = async () => {
      try {
        const response = await settingService.getSettings();
        const activeTheme = response.settings?.activeTheme || 'default';
        await loadTheme(activeTheme);
      } catch (error) {
        console.error('Failed to fetch settings, using default theme:', error);
        await loadTheme('default');
      }
    };
    initializeTheme();
  }, []);

  return (
    <RouterComponent basename="/" location={location}>
      <InitialDataProvider data={initialData}>
        <AuthProvider>
        <ScrollToTop />
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/thank-you" element={<ThankYou />} />
              <Route path="/" element={<Home />} />
              <Route path="/homepage" element={isSsrRender ? <Home /> : <Navigate to="/" replace />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:slug" element={<SinglePost />} />
              <Route path="/post/:slug" element={<SinglePost />} />
              <Route path="/page/:slug" element={<SinglePage />} />
              <Route path="/category/:slug" element={<CategoryPosts />} />
              <Route path="/:slug" element={<SlugRouter />} />
              {/* <Route path="/seo" element={<Services />} /> */}
              <Route path="/paid-ads" element={<PPCPage />} />
              <Route path="/pay-per-click" element={<PPCPage />} />
              <Route path="/ppc-advertising" element={<PPCPage />} />
              {/* <Route path="/local-seo" element={<LocalSEO />} /> */}
              <Route path="/web-dev" element={<ServiceDetail />} />
              <Route path="/about-us" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/giving-back" element={<GivingBack />} />
              <Route path="*" element={<NestedPageRoute />} />
            </Route>

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
                <Route index element={isSsrRender ? <Dashboard /> : <Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="posts" element={<PostList />} />
              <Route path="posts/new" element={<PostForm />} />
              <Route path="posts/edit/:id" element={<PostForm />} />
              <Route path="pages" element={<PageList />} />
              <Route path="pages/new" element={<PageForm />} />
              <Route path="pages/edit/:id" element={<PageForm />} />
              <Route path="pages/builder/:id" element={<FlexiblePageBuilder />} />
              <Route path="forms" element={<FormManager />} />
              <Route path="forms/new" element={<FormManager edit />} />
              <Route path="forms/edit/:id" element={<FormManager edit />} />
              <Route path="categories" element={<CategoryList />} />
              <Route path="categories/new" element={<CategoryForm />} />
              <Route path="categories/edit/:id" element={<CategoryForm />} />
              <Route path="tags" element={<TagList />} />
              <Route path="tags/new" element={<TagForm />} />
              <Route path="tags/edit/:id" element={<TagForm />} />
              <Route path="comments" element={<CommentList />} />
              <Route path="media" element={<MediaManager />} />
              <Route path="settings" element={<Settings />} />
              <Route path="/admin/settings/social" element={<SocialSettings />} />
              <Route path="users" element={<UserList />} />
              <Route path="users/new" element={<UserForm />} />
              <Route path="users/edit/:id" element={<UserForm />} />
              <Route path="home" element={<Homepage />} />
              {/* <Route path="seo" element={<ServicesBuilder />} /> */}
              <Route path="about-us" element={<AboutUsBuilder />} />
              {/* <Route path="seo/:slug" element={<ServiceBuilder />} /> */}
              <Route path="contact" element={<ContactUsBuilder />} />
              <Route path="pay-per-click" element={<PayPerClick />} />
              <Route path="giving-back" element={<GivingBackBuilder />} />
            </Route>

            <Route path="*" element={isSsrRender ? <Home /> : <Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        </AuthProvider>
      </InitialDataProvider>
    </RouterComponent>
  );
}

export default App;
