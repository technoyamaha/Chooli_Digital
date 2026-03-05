import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import api from '../services/api'
import socialService from '../services/socialService'
import Header from '../components/layout/Header'
import Banner from '../components/layout/Banner'
import Footer from '../components/layout/Footer'
// import { getAssetPath } from '../../utils/assetPath'
import { getAssetPath } from '../utils/assetPath'

const PublicLayout = () => {
  const [headerPages, setHeaderPages] = useState([])
  const [footerPages, setFooterPages] = useState([])
  const [settings, setSettings] = useState(null)
  const [socialLinks, setSocialLinks] = useState([])
  const [homepageData, setHomepageData] = useState(null)
  const location = useLocation()

  useEffect(() => {
    fetchPages()
    fetchSettings()
    fetchSocialLinks()
    fetchHomepageData()
  }, [])

  const fetchPages = async () => {
    try {
      const response = await api.get('/public/pages')
      const allPages = response.data.pages || []
      
      setHeaderPages(allPages.filter(page => page.menuLocation === 'header'))
      setFooterPages(allPages.filter(page => page.menuLocation === 'footer'))
    } catch (err) {
      console.error('Error fetching pages:', err)
    }
  }

  const fetchSettings = async () => {
    try {
      const response = await api.get('/settings')
      setSettings(response.data.settings)
    } catch (err) {
      console.error('Error fetching settings:', err)
    }
  }

  const fetchSocialLinks = async () => {
    try {
      const response = await socialService.getLinks()
      setSocialLinks(response.socialLinks || [])
    } catch (err) {
      console.error('Error fetching social links:', err)
    }
  }

  const fetchHomepageData = async () => {
    try {
      const response = await api.get('/homepage')
      setHomepageData(response.data.data || [])
    } catch (err) {
      console.error('Error fetching homepage data:', err)
    }
  }

  // Helper to get field value from homepage data
  const getFieldValue = (sectionKey, fieldKey) => {
    const section = homepageData?.find(s => s.section_key === sectionKey)
    const field = section?.fields?.find(f => f.field_key === fieldKey)
    return field?.field_value || ''
  }

  // Transform data for Header component
  const navigationItems = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    ...headerPages.map(page => ({
      label: page.title,
      href: `/page/${page.slug}`
    }))
  ]

  // Transform data for Footer component
  const footerNavigation = footerPages.map(page => ({
    label: page.title,
    href: `/page/${page.slug}`
  }))

  const contactInfo = {
    address: settings?.address || '',
    phone: settings?.phone || '812-987-7007',
    email: settings?.email || 'support@choolidigitalmarketing.com'
  }

  const transformedSocialLinks = socialLinks.map(link => ({
    platform: link.platform,
    url: link.url
  }))

  // Banner content based on route
  const getBannerContent = () => {
    // Get banner data from homepage API
    const bannerTitle = getFieldValue('banner', 'banner_title') || settings?.siteTitle || 'Chooli Digital Marketing'
    const bannerSubheading = getFieldValue('banner', 'banner_subheading') || settings?.siteDescription || 'Traversing the ups and downs of digital marketing to reach the mountain top together'
    const bannerButtonText = getFieldValue('banner', 'banner_button_text') || "Let's Get Started!"
    const bannerImage = getFieldValue('banner', 'banner_image') || '/images/chooli/main-banner.png'

    if (location.pathname === '/') {
      return {
        title: bannerTitle,
        description: bannerSubheading,
        ctaText: bannerButtonText,
        ctaLink: '/contact',
        backgroundImage: bannerImage.startsWith('/uploads') 
          ? `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'}${bannerImage}`
          : getAssetPath(bannerImage),
        showCta: true
      }
    } else if (location.pathname === '/blog') {
      return {
        title: 'Our Blog',
        description: 'Latest insights and updates from Chooli Digital Marketing',
        backgroundImage: getAssetPath('/images/chooli/main-banner.png'),
        showCta: false
      }
    } else if (location.pathname.startsWith('/post/')) {
      return {
        title: 'Blog Post',
        description: '',
        backgroundImage: getAssetPath('/images/chooli/main-banner.png'),
        showCta: false
      }
    } else {
      return {
        title: bannerTitle,
        description: '',
        backgroundImage: getAssetPath('/images/chooli/main-banner.png'),
        showCta: false
      }
    }
  }

  const bannerContent = getBannerContent()

  return (
    <div id="smooth-wrapper" className="define_float">
      <div id="smooth-content" className="define_float">
        <div className="page-wraper define_float">
          <Header
            logo={settings?.logo || getAssetPath('/images/chooli/site-logo.svg')}
            navigationItems={navigationItems}
            contactPhone={contactInfo.phone}
            stickyOnScroll={true}
          />

          <Banner {...bannerContent} />

          <main>
            <Outlet />
          </main>

          <Footer
            logo={settings?.logo || getAssetPath('/images/chooli/site-logo.svg')}
            contactInfo={contactInfo}
            socialLinks={transformedSocialLinks}
            footerNavigation={footerNavigation}
            copyrightText={settings?.copyrightText || 'Designed by Chooli Digital Marketing'}
          />
        </div>
      </div>
    </div>
  )
}

export default PublicLayout
