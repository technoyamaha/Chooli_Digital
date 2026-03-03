import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getAssetPath } from '../../utils/assetPath'
import styles from './Header.module.css'

const Header = ({ 
  logo = '/images/site-logo.svg',
  navigationItems = [],
  contactPhone = '812-987-7007',
  stickyOnScroll = true,
  bannerTitle,
  bannerDescription,
  bannerCtaText,
  bannerCtaLink,
  bannerImage
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const location = useLocation()

  // Handle scroll for sticky header
  useEffect(() => {
    if (!stickyOnScroll) return

    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsSticky(scrollPosition > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [stickyOnScroll])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev)
  }

  const isActiveRoute = (href) => {
    if (href === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(href)
  }

  return (
    <>
      <header 
        className={`${styles.mainSiteHeader} ${isSticky ? styles.sticky : ''}`}
        role="banner"
      >
        <div className={styles.container}>
          <div className={styles.headerInnerGrid}>
            {/* Logo */}
            <div className={styles.mainLogo}>
              <Link to="/" aria-label="Home">
                <img src={logo} alt="Site Logo" />
              </Link>
            </div>

            {/* Navigation and Contact */}
            <div className={styles.headerNavCol}>
              {/* Navigation */}
              <nav className={styles.navbar} role="navigation" aria-label="Main navigation">
                {/* Mobile Menu Toggle */}
                <button
                  className={styles.navbarToggler}
                  type="button"
                  onClick={toggleMobileMenu}
                  aria-expanded={isMobileMenuOpen}
                  aria-label="Toggle navigation menu"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    height="12" 
                    viewBox="0 0 16 12" 
                    fill="none"
                    aria-hidden="true"
                  >
                    <path 
                      d="M1.3335 1H14.6668M1.3335 6H14.6668M1.3335 11H14.6668" 
                      stroke="#081335" 
                      strokeWidth="1.66667" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Navigation Menu */}
                <div 
                  className={`${styles.navbarCollapse} ${isMobileMenuOpen ? styles.show : ''}`}
                  id="navbarNav"
                >
                  <ul className={styles.navbarNav}>
                    {navigationItems.map((item, index) => (
                      <li 
                        key={index} 
                        className={`${styles.navItem} ${isActiveRoute(item.href) ? styles.active : ''}`}
                      >
                        <Link 
                          to={item.href} 
                          className={styles.navLink}
                          aria-current={isActiveRoute(item.href) ? 'page' : undefined}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>

              {/* Contact Button */}
              <div className={styles.contactBtn}>
                <a href={`tel:${contactPhone}`} aria-label={`Call us at ${contactPhone}`}>
                  <span className={styles.btnIcon} aria-hidden="true">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M2.14205 6.83317C3.13173 23.4749 15.8894 36.743 31.8911 37.7722C33.553 37.7553 34.8951 36.349 34.8951 34.6167V26.8317L26.1519 23.1945L23.5422 27.718C23.2554 28.2151 22.65 28.4003 22.1501 28.1439C17.4813 25.7492 13.7026 21.8194 11.4001 16.9638C11.1535 16.444 11.3316 15.8143 11.8096 15.5161L16.1591 12.802L12.6618 3.70902H5.17626C3.51056 3.70902 2.15834 5.10486 2.14205 6.83317ZM0 6.86476C0 3.89164 2.31749 1.48145 5.17626 1.48145H13.3869C13.8248 1.48145 14.2186 1.75872 14.3812 2.18158L18.4865 12.8554C18.6818 13.363 18.4939 13.9428 18.0432 14.2241L13.7767 16.8864C15.7382 20.5857 18.6675 23.6323 22.2246 25.6722L24.7845 21.235C25.0549 20.7663 25.6125 20.5709 26.1005 20.774L36.3638 25.0435C36.7704 25.2126 37.037 25.6222 37.037 26.0776V34.6167C37.037 37.5898 34.7195 40 31.8608 40C31.8391 40 31.8174 39.9993 31.7958 39.9979C14.6857 38.9165 1.04176 24.7268 0.00197208 6.93232C0.000657678 6.90982 0 6.88729 0 6.86476Z" fill="#F07027"/>
                      <path fillRule="evenodd" clipRule="evenodd" d="M25.1836 8.67725C25.1836 7.97594 25.6384 7.40741 26.1995 7.40741C28.9112 7.40741 31.1095 10.1553 31.1095 13.545C31.1095 14.2463 30.6547 14.8148 30.0936 14.8148C29.5326 14.8148 29.0778 14.2463 29.0778 13.545C29.0778 11.5579 27.7891 9.94709 26.1995 9.94709C25.6384 9.94709 25.1836 9.37856 25.1836 8.67725Z" fill="#F07027"/>
                      <path fillRule="evenodd" clipRule="evenodd" d="M25.1836 1.09739C25.1836 0.49132 25.6749 0 26.281 0C33.8569 0 39.9984 6.1415 39.9984 13.7174C39.9984 14.3235 39.5071 14.8148 38.901 14.8148C38.2949 14.8148 37.8036 14.3235 37.8036 13.7174C37.8036 7.35364 32.6448 2.19479 26.281 2.19479C25.6749 2.19479 25.1836 1.70347 25.1836 1.09739Z" fill="#F07027"/>
                    </svg>
                  </span>
                  <span className={styles.btnText}>
                    <span>Call Us Now!</span>
                    <span className={styles.callText}>{contactPhone}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Optional Banner Section */}
      {bannerTitle && (
        <section className={styles.siteMainBanner}>
          <div className={styles.bannerMainImg}>
            <img src={bannerImage || getAssetPath('/images/chooli/main-banner.png')} alt="banner" />
          </div>
          <div className={styles.container}>
            <div className={styles.bannerContent}>
              <h1>{bannerTitle}</h1>
              <div className={styles.mainBtn}>
                <Link to={bannerCtaLink || '#'} className={styles.awesomeBtn}>
                  <span className={styles.btnText}>{bannerCtaText || "Let's Get Started!"}</span>
                  <span className={styles.btnIcon} aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </Link>
              </div>
              {bannerDescription && (
                <div className={styles.bannerDis}>
                  <p>{bannerDescription}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export default Header
