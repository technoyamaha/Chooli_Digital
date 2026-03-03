import { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import styles from './PublicLayout.module.css';

const PublicLayout = () => {
  const { user, logout } = useAuth();
  const [pages, setPages] = useState([]);
  const [headerPages, setHeaderPages] = useState([]);
  const [footerPages, setFooterPages] = useState([]);
  const [settings, setSettings] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchPages();
    fetchSettings();
  }, []);

  const fetchPages = async () => {
    try {
      const response = await api.get('/public/pages');
      const allPages = response.data.pages || [];
      setPages(allPages);
      
      // Filter pages by menu location
      setHeaderPages(allPages.filter(page => page.menuLocation === 'header'));
      setFooterPages(allPages.filter(page => page.menuLocation === 'footer'));
    } catch (err) {
      console.error('Error fetching pages:', err);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await api.get('/settings');
      setSettings(response.data.settings);
    } catch (err) {
      console.error('Error fetching settings:', err);
    }
  };

  return (
    <div className={styles.layout}>
      <header className={`${styles.header} theme-header`}>
        <div className={styles.container}>
          <Link to="/" className={styles.logo}>
            <h1>{settings?.siteTitle || 'ReactPress'}</h1>
          </Link>
          
          <button 
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
            <Link to="/" className={`${styles.navLink} theme-nav-link`} onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link to="/blog" className={`${styles.navLink} theme-nav-link`} onClick={() => setMobileMenuOpen(false)}>
              Blog
            </Link>
            {headerPages.map((page) => (
              <Link 
                key={page.id} 
                to={`/page/${page.slug}`} 
                className={`${styles.navLink} theme-nav-link`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {page.title}
              </Link>
            ))}
            {user ? (
              <>
                {user.role === 'Admin' && (
                  <Link to="/admin/dashboard" className={`${styles.navLink} theme-nav-link`} onClick={() => setMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                )}
                <button onClick={() => { logout(); setMobileMenuOpen(false); }} className={styles.logoutBtn}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className={`${styles.navLink} theme-nav-link`} onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>

      <footer className={`${styles.footer} theme-footer`}>
        <div className={styles.container}>
          <p>&copy; {new Date().getFullYear()} {settings?.siteTitle || 'ReactPress'}. All rights reserved.</p>
          {footerPages.length > 0 && (
            <div className={styles.footerLinks}>
              {footerPages.map((page) => (
                <Link 
                  key={page.id} 
                  to={`/page/${page.slug}`} 
                  className={styles.footerLink}
                >
                  {page.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
