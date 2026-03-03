import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import api from '../services/api';
import socialService from '../services/socialService';
import { getAssetPath } from '../utils/assetPath';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import styles from './PublicLayout.module.css';

const PublicLayout = () => {
  const [headerPages, setHeaderPages] = useState([]);
  const [footerPages, setFooterPages] = useState([]);
  const [settings, setSettings] = useState(null);
  const [socialLinks, setSocialLinks] = useState([]);

  useEffect(() => {
    fetchPages();
    fetchSettings();
    fetchSocialLinks();
  }, []);

  const fetchPages = async () => {
    try {
      const response = await api.get('/public/pages');
      const allPages = response.data.pages || [];
      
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

  const fetchSocialLinks = async () => {
    try {
      const response = await socialService.getLinks();
      setSocialLinks(response.socialLinks || []);
    } catch (err) {
      console.error('Error fetching social links:', err);
    }
  };

  // Transform data for Header component
  const navigationItems = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    ...headerPages.map(page => ({
      label: page.title,
      href: `/page/${page.slug}`
    }))
  ];

  // Transform data for Footer component
  const footerNavigation = footerPages.map(page => ({
    label: page.title,
    href: `/page/${page.slug}`
  }));

  const contactInfo = {
    address: settings?.address || '',
    phone: settings?.phone || '812-987-7007',
    email: settings?.email || 'support@choolidigitalmarketing.com'
  };

  const transformedSocialLinks = socialLinks.map(link => ({
    platform: link.platform,
    url: link.url
  }));

  return (
    <div className={styles.layout}>
      <Header
        logo={settings?.logo || getAssetPath('/images/chooli/site-logo.svg')}
        navigationItems={navigationItems}
        contactPhone={contactInfo.phone}
        stickyOnScroll={true}
        bannerTitle="Chooli Digital Marketing"
  bannerDescription="Traversing the ups and downs of digital marketing to reach the mountain top together"
  bannerCtaText="Let's Get Started!"
  bannerCtaLink="/contact"
  bannerImage={getAssetPath('/images/chooli/main-banner.png')}
      />

      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>

      <Footer
        logo={settings?.footerLogo || getAssetPath('/images/chooli/footer-logo.svg')}
        contactInfo={contactInfo}
        socialLinks={transformedSocialLinks}
        footerNavigation={footerNavigation}
        copyrightText={settings?.copyrightText || 'Designed by Chooli Digital Marketing'}
      />
    </div>
  );
};

export default PublicLayout;
