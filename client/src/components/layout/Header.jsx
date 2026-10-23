import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PropTypes from 'prop-types'
import api from '../../services/api'

const Header = ({ 
  logo = '/images/site-logo.svg',
  navigationItems = [],
  contactPhone = '812-987-7007',
  contactEmail = 'support@choolidigitalmarketing.com',
  whatsappTooltip = 'Chat with Chooli on WhatsApp',
  phoneTooltip,
  emailTooltip,
  socialLinks = [],
  stickyOnScroll = true
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null)
  const [services, setServices] = useState([])
  const location = useLocation()

  // Get logo URL - handle uploaded images
  const getLogoUrl = () => {
    if (!logo) return '/images/site-logo.svg'
    if (logo.startsWith('/uploads/')) {
      return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'}${logo}`
    }
    return logo
  }

  // Handle scroll for sticky header
  useEffect(() => {
    if (!stickyOnScroll) return

    const handleScroll = () => {
      setIsSticky(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [stickyOnScroll])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setOpenDropdownIndex(null)
  }, [location])

  // Fetch services for dropdown
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get('/services')
        setServices(response.data.services || [])
      } catch (err) {
        console.error('Error fetching services:', err)
      }
    }
    fetchServices()
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev)
  }

  const toggleServicesDropdown = (e, index) => {
    e.preventDefault()
    setOpenDropdownIndex(prev => prev === index ? null : index)
  }

  const isActiveRoute = (href) => {
    if (href === '/') return location.pathname === '/'
    return location.pathname === href
  }

  return (
    <header className={`main-site-header ${isSticky ? 'sticky' : ''}`}>
      <div className="container">
        <div className="header-inner-grid">
          {/* Logo */}
          <div className="main-logo">
            <Link to="/">
              <img src={getLogoUrl()} alt="logo" />
            </Link>
          </div>

          {/* Navigation and Contact */}
          <div className="header-nav-col">
            {/* Navigation */}
            <nav className="navbar navbar-expand-lg custom-navbar">
              {/* Mobile Toggle */}
              <button
                className="navbar-toggler text-white"
                type="button"
                onClick={toggleMobileMenu}
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle navigation"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path d="M1.3335 1H14.6668M1.3335 6H14.6668M1.3335 11H14.6668" stroke="#081335" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Navigation Menu */}
              <div className={`collapse navbar-collapse justify-content-center ${isMobileMenuOpen ? 'show' : ''}`} id="navbarNav">
                <ul className="navbar-nav">
                  {navigationItems.map((item, index) => {
                    // If item has children — show as dropdown
                    if (item.children && item.children.length > 0) {
                      return (
                        <li key={index} className={`nav-item dropdown ${openDropdownIndex === index ? 'open' : ''}`}>
                          <a
                            className="nav-link service-toggle"
                            href="#"
                            onClick={(e) => toggleServicesDropdown(e, index)}
                            style={{ cursor: 'default', userSelect: 'none' }}
                          >
                            {item.label}
                            <span className="menu-arrow"></span>
                          </a>
                          <ul className="submenu" style={{ display: openDropdownIndex === index ? 'block' : 'none' }}>
                            {item.children.map((child, ci) => (
                              <li key={ci} className={isActiveRoute(child.href) ? 'active' : ''}>
                                <Link to={child.href}>{child.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                      )
                    }

                    // Regular menu item
                    return (
                      <li key={index} className={`nav-item ${isActiveRoute(item.href) ? 'active' : ''}`}>
                        <Link to={item.href} className="nav-link">
                          {item.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </nav>

            {/* Contact Button */}
            <div className="contact-btn">
              <a href={`tel:${contactPhone}`}>
                <span className="btn-icon">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M2.14205 6.83317C3.13173 23.4749 15.8894 36.743 31.8911 37.7722C33.553 37.7553 34.8951 36.349 34.8951 34.6167V26.8317L26.1519 23.1945L23.5422 27.718C23.2554 28.2151 22.65 28.4003 22.1501 28.1439C17.4813 25.7492 13.7026 21.8194 11.4001 16.9638C11.1535 16.444 11.3316 15.8143 11.8096 15.5161L16.1591 12.802L12.6618 3.70902H5.17626C3.51056 3.70902 2.15834 5.10486 2.14205 6.83317ZM0 6.86476C0 3.89164 2.31749 1.48145 5.17626 1.48145H13.3869C13.8248 1.48145 14.2186 1.75872 14.3812 2.18158L18.4865 12.8554C18.6818 13.363 18.4939 13.9428 18.0432 14.2241L13.7767 16.8864C15.7382 20.5857 18.6675 23.6323 22.2246 25.6722L24.7845 21.235C25.0549 20.7663 25.6125 20.5709 26.1005 20.774L36.3638 25.0435C36.7704 25.2126 37.037 25.6222 37.037 26.0776V34.6167C37.037 37.5898 34.7195 40 31.8608 40C31.8391 40 31.8174 39.9993 31.7958 39.9979C14.6857 38.9165 1.04176 24.7268 0.00197208 6.93232C0.000657678 6.90982 0 6.88729 0 6.86476Z" fill="#F07027"/>
                    <path fillRule="evenodd" clipRule="evenodd" d="M25.1836 8.67725C25.1836 7.97594 25.6384 7.40741 26.1995 7.40741C28.9112 7.40741 31.1095 10.1553 31.1095 13.545C31.1095 14.2463 30.6547 14.8148 30.0936 14.8148C29.5326 14.8148 29.0778 14.2463 29.0778 13.545C29.0778 11.5579 27.7891 9.94709 26.1995 9.94709C25.6384 9.94709 25.1836 9.37856 25.1836 8.67725Z" fill="#F07027"/>
                    <path fillRule="evenodd" clipRule="evenodd" d="M25.1836 1.09739C25.1836 0.49132 25.6749 0 26.281 0C33.8569 0 39.9984 6.1415 39.9984 13.7174C39.9984 14.3235 39.5071 14.8148 38.901 14.8148C38.2949 14.8148 37.8036 14.3235 37.8036 13.7174C37.8036 7.35364 32.6448 2.19479 26.281 2.19479C25.6749 2.19479 25.1836 1.70347 25.1836 1.09739Z" fill="#F07027"/>
                  </svg>
                </span>
                <span className="btn-text">
                  <span>Call Us Now!</span>
                  <span className="call-text">{contactPhone}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Buttons */}
      {/* <div className="float-btn">
        {socialLinks && socialLinks.length > 0 ? (
          // Dynamic social links from API
          socialLinks.map((link) => (
            <div key={link.id} className="contact-btn">
              <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                <span className="icon">
                  {link.icon ? (
                    <img 
                      src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'}${link.icon}`} 
                      alt={link.name}
                      style={{ width: '25px', height: '25px' }}
                    />
                  ) : (
                    // Fallback SVG icon
                    <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12.5" cy="12.5" r="12" stroke="white" strokeWidth="1"/>
                    </svg>
                  )}
                </span>
              </a>
            </div>
          ))
        ) : (
          // Fallback static buttons
          <>
            <div className="contact-btn">
              <a href={`https://wa.me/${contactPhone.replace(/[^0-9]/g, '')}`}>
                <span className="icon">
                  <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.5498 0.5H12.5518C14.1228 0.494821 15.6791 0.80115 17.1299 1.40039C18.5806 1.99961 19.8969 2.88001 21.002 3.99023L21.0039 3.99219C23.2589 6.23588 24.5 9.22099 24.5 12.4004C24.4998 18.9467 19.1352 24.2871 12.5498 24.2871C10.5484 24.287 8.58286 23.783 6.83398 22.835L6.66016 22.7412L6.46875 22.791L0.709961 24.2969L2.24121 18.707L2.2959 18.5059L2.19238 18.3252C1.15526 16.5253 0.600614 14.4865 0.600586 12.3877C0.600586 5.84136 5.96449 0.50024 12.5498 0.5ZM12.5381 1.58789C6.56079 1.58789 1.68555 6.43421 1.68555 12.3877L1.69238 12.7686C1.75607 14.54 2.25654 16.2687 3.14844 17.8027L3.3457 18.1289L3.34961 18.1348L3.47852 18.334L2.49512 21.918L2.26562 22.7529L3.10352 22.5342L6.82031 21.5615L7.01758 21.6797L7.02051 21.6807C8.69214 22.6629 10.601 23.1874 12.5498 23.1875C18.339 23.1875 23.0974 18.6518 23.3652 12.9531L23.377 12.3975C23.3819 10.979 23.1041 9.57353 22.5596 8.2627C22.0825 7.1144 21.4087 6.05844 20.5703 5.1416L20.2012 4.75684C18.16 2.71394 15.4329 1.58799 12.5381 1.58789ZM8.14062 7.16211H8.73633C8.76712 7.16346 8.79536 7.16484 8.81152 7.16504C8.83317 7.16531 8.84579 7.16449 8.85547 7.16504C8.86701 7.17664 8.88921 7.20169 8.91797 7.25195L8.98633 7.39355C9.23398 8.00932 9.86788 9.55107 9.95508 9.72461C9.9788 9.77181 9.98277 9.79208 9.9834 9.79785C9.98359 9.79962 9.98359 9.80063 9.9834 9.80176C9.98312 9.80331 9.98173 9.80864 9.97754 9.81836C9.87372 10.0251 9.8369 10.1046 9.73438 10.2236C9.55536 10.4314 9.41686 10.613 9.2959 10.7334C9.22607 10.8029 9.06154 10.9589 8.98145 11.1807C8.88513 11.4478 8.93266 11.7192 9.07422 11.9707L9.07812 11.9766L9.08203 11.9834C9.27408 12.3019 9.92173 13.3697 10.9111 14.248V14.249C11.8468 15.081 12.6939 15.4979 13.1768 15.7109L13.5283 15.8633C13.716 15.9587 13.944 16.0413 14.1924 16.0127C14.464 15.9813 14.6585 15.8304 14.7969 15.667L14.7979 15.668C14.9713 15.4708 15.5719 14.7579 15.8086 14.4141L15.8096 14.415C15.8113 14.4126 15.8129 14.4104 15.8145 14.4082C15.8414 14.4153 15.8759 14.425 15.9238 14.4414C16.2009 14.5563 17.6783 15.2788 18.0127 15.4385C18.0952 15.4779 18.1714 15.5124 18.2314 15.54C18.2916 15.5678 18.335 15.5886 18.3691 15.6064C18.3716 15.6572 18.3725 15.7263 18.3652 15.8125C18.347 16.0286 18.2909 16.32 18.1738 16.6416H18.1729L18.1709 16.6484C18.1027 16.8453 17.8519 17.1156 17.457 17.3682C17.1705 17.5514 16.8772 17.6816 16.6611 17.748L16.4766 17.792C15.9707 17.8622 15.3775 17.8913 14.7383 17.6865L14.7305 17.6846L14.377 17.5732C14.0002 17.451 13.5521 17.2903 13.0146 17.0547L13.0117 17.0527L12.7363 16.9287C9.92372 15.5949 8.06731 12.7721 7.9082 12.5479L7.90332 12.542L7.89941 12.5361L7.65527 12.1914C7.53759 12.0138 7.39315 11.7795 7.25391 11.5068C6.97191 10.9544 6.73148 10.2868 6.73145 9.6377C6.73145 8.33234 7.39311 7.71028 7.67871 7.38965C7.85791 7.19584 8.0426 7.16213 8.14062 7.16211Z" fill="white" stroke="white"/>
                  </svg>
                </span>
              </a>
            </div>
            <div className="contact-btn">
              <a href={`tel:${contactPhone}`}>
                <span className="icon">
                  <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.29317 1.25C7.98381 1.25 10.7464 7.46583 10.7464 8.15648C10.7464 9.53777 8.67446 10.9191 7.98381 12.3004C7.29317 13.6817 8.67446 15.0629 10.0558 16.4442C10.5945 16.9829 12.8183 19.2068 14.1996 18.5162C15.5809 17.8255 16.9622 15.7536 18.3435 15.7536C19.0342 15.7536 25.25 18.5162 25.25 19.2068C25.25 21.9694 23.1781 24.0414 21.1061 24.732C19.0342 25.4227 17.6529 25.4227 14.8903 24.732C12.1277 24.0414 10.0558 23.3507 6.60252 19.8975C3.14928 16.4442 2.45863 14.3723 1.76799 11.6097C1.07734 8.84712 1.07734 7.46583 1.76799 5.39388C2.45863 3.32194 4.53058 1.25 7.29317 1.25Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M15.5801 6.83057C16.4917 7.25877 17.3205 7.83891 18.0112 8.54337C18.688 9.22021 19.2543 10.0352 19.6687 10.9192" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16.9629 1.5957C18.9105 2.10678 20.6509 3.11513 22.0322 4.49642C23.3997 5.87772 24.4081 7.60434 24.9053 9.53815" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
            </div>
            <div className="contact-btn">
              <a href={`mailto:${contactEmail}`}>
                <span className="icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.99937 7.5L3.47688 8.51625C2.38438 9.24375 1.83813 9.60749 1.54188 10.1625C1.24563 10.7187 1.24813 11.3712 1.25313 12.675C1.25813 14.2475 1.27313 15.8475 1.31313 17.4675C1.40938 21.3112 1.45688 23.2325 2.87063 24.645C4.28313 26.0575 6.23062 26.1075 10.1256 26.205C12.5415 26.2654 14.9585 26.2654 17.3743 26.205C21.2693 26.1075 23.2168 26.0587 24.6293 24.645C26.0418 23.2325 26.0906 21.3112 26.1868 17.4675C26.2268 15.8475 26.2418 14.2475 26.2468 12.6762C26.2506 11.3712 26.2531 10.7187 25.9568 10.1637C25.6618 9.60749 25.1156 9.24375 24.0231 8.51625L22.4993 7.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M1.25 11.25L9.89123 16.435C11.7712 17.5625 12.7112 18.125 13.75 18.125C14.7887 18.125 15.7287 17.5625 17.6087 16.4337L26.2499 11.25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M5 13.75V6.24999C5 3.89249 5 2.715 5.7325 1.9825C6.465 1.25 7.64249 1.25 9.99999 1.25H17.5C19.8575 1.25 21.035 1.25 21.7675 1.9825C22.5 2.715 22.5 3.89249 22.5 6.24999V13.75M11.25 11.25H16.25M11.25 6.24999H16.25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
            </div>
          </>
        )}
      </div> */}
      <div className="float-btn">
        <div className="contact-btn">
          <a href={`https://wa.me/${contactPhone.replace(/[^0-9]/g, '')}`} aria-label={whatsappTooltip || 'Chat with Chooli on WhatsApp'}>
            <span className="floating-contact-tooltip" role="tooltip">{whatsappTooltip || 'Chat with Chooli on WhatsApp'}</span>
            <span className="icon">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.5498 0.5H12.5518C14.1228 0.494821 15.6791 0.80115 17.1299 1.40039C18.5806 1.99961 19.8969 2.88001 21.002 3.99023L21.0039 3.99219C23.2589 6.23588 24.5 9.22099 24.5 12.4004C24.4998 18.9467 19.1352 24.2871 12.5498 24.2871C10.5484 24.287 8.58286 23.783 6.83398 22.835L6.66016 22.7412L6.46875 22.791L0.709961 24.2969L2.24121 18.707L2.2959 18.5059L2.19238 18.3252C1.15526 16.5253 0.600614 14.4865 0.600586 12.3877C0.600586 5.84136 5.96449 0.50024 12.5498 0.5ZM12.5381 1.58789C6.56079 1.58789 1.68555 6.43421 1.68555 12.3877L1.69238 12.7686C1.75607 14.54 2.25654 16.2687 3.14844 17.8027L3.3457 18.1289L3.34961 18.1348L3.47852 18.334L2.49512 21.918L2.26562 22.7529L3.10352 22.5342L6.82031 21.5615L7.01758 21.6797L7.02051 21.6807C8.69214 22.6629 10.601 23.1874 12.5498 23.1875C18.339 23.1875 23.0974 18.6518 23.3652 12.9531L23.377 12.3975C23.3819 10.979 23.1041 9.57353 22.5596 8.2627C22.0825 7.1144 21.4087 6.05844 20.5703 5.1416L20.2012 4.75684C18.16 2.71394 15.4329 1.58799 12.5381 1.58789ZM8.14062 7.16211H8.73633C8.76712 7.16346 8.79536 7.16484 8.81152 7.16504C8.83317 7.16531 8.84579 7.16449 8.85547 7.16504C8.86701 7.17664 8.88921 7.20169 8.91797 7.25195L8.98633 7.39355C9.23398 8.00932 9.86788 9.55107 9.95508 9.72461C9.9788 9.77181 9.98277 9.79208 9.9834 9.79785C9.98359 9.79962 9.98359 9.80063 9.9834 9.80176C9.98312 9.80331 9.98173 9.80864 9.97754 9.81836C9.87372 10.0251 9.8369 10.1046 9.73438 10.2236C9.55536 10.4314 9.41686 10.613 9.2959 10.7334C9.22607 10.8029 9.06154 10.9589 8.98145 11.1807C8.88513 11.4478 8.93266 11.7192 9.07422 11.9707L9.07812 11.9766L9.08203 11.9834C9.27408 12.3019 9.92173 13.3697 10.9111 14.248V14.249C11.8468 15.081 12.6939 15.4979 13.1768 15.7109L13.5283 15.8633C13.716 15.9587 13.944 16.0413 14.1924 16.0127C14.464 15.9813 14.6585 15.8304 14.7969 15.667L14.7979 15.668C14.9713 15.4708 15.5719 14.7579 15.8086 14.4141L15.8096 14.415C15.8113 14.4126 15.8129 14.4104 15.8145 14.4082C15.8414 14.4153 15.8759 14.425 15.9238 14.4414C16.2009 14.5563 17.6783 15.2788 18.0127 15.4385C18.0952 15.4779 18.1714 15.5124 18.2314 15.54C18.2916 15.5678 18.335 15.5886 18.3691 15.6064C18.3716 15.6572 18.3725 15.7263 18.3652 15.8125C18.347 16.0286 18.2909 16.32 18.1738 16.6416H18.1729L18.1709 16.6484C18.1027 16.8453 17.8519 17.1156 17.457 17.3682C17.1705 17.5514 16.8772 17.6816 16.6611 17.748L16.4766 17.792C15.9707 17.8622 15.3775 17.8913 14.7383 17.6865L14.7305 17.6846L14.377 17.5732C14.0002 17.451 13.5521 17.2903 13.0146 17.0547L13.0117 17.0527L12.7363 16.9287C9.92372 15.5949 8.06731 12.7721 7.9082 12.5479L7.90332 12.542L7.89941 12.5361L7.65527 12.1914C7.53759 12.0138 7.39315 11.7795 7.25391 11.5068C6.97191 10.9544 6.73148 10.2868 6.73145 9.6377C6.73145 8.33234 7.39311 7.71028 7.67871 7.38965C7.85791 7.19584 8.0426 7.16213 8.14062 7.16211Z" fill="white" stroke="white"/>
              </svg>
            </span>
          </a>
        </div>
        <div className="contact-btn">
          <a href={`tel:${contactPhone}`} aria-label={phoneTooltip || `Call Chooli at ${contactPhone}`}>
            <span className="floating-contact-tooltip" role="tooltip">{phoneTooltip || `Call Chooli at ${contactPhone}`}</span>
            <span className="icon">
              <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.29317 1.25C7.98381 1.25 10.7464 7.46583 10.7464 8.15648C10.7464 9.53777 8.67446 10.9191 7.98381 12.3004C7.29317 13.6817 8.67446 15.0629 10.0558 16.4442C10.5945 16.9829 12.8183 19.2068 14.1996 18.5162C15.5809 17.8255 16.9622 15.7536 18.3435 15.7536C19.0342 15.7536 25.25 18.5162 25.25 19.2068C25.25 21.9694 23.1781 24.0414 21.1061 24.732C19.0342 25.4227 17.6529 25.4227 14.8903 24.732C12.1277 24.0414 10.0558 23.3507 6.60252 19.8975C3.14928 16.4442 2.45863 14.3723 1.76799 11.6097C1.07734 8.84712 1.07734 7.46583 1.76799 5.39388C2.45863 3.32194 4.53058 1.25 7.29317 1.25Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M15.5801 6.83057C16.4917 7.25877 17.3205 7.83891 18.0112 8.54337C18.688 9.22021 19.2543 10.0352 19.6687 10.9192" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.9629 1.5957C18.9105 2.10678 20.6509 3.11513 22.0322 4.49642C23.3997 5.87772 24.4081 7.60434 24.9053 9.53815" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </div>
        <div className="contact-btn">
          <a href={`mailto:${contactEmail}`} aria-label={emailTooltip || `Email Chooli at ${contactEmail}`}>
            <span className="floating-contact-tooltip" role="tooltip">{emailTooltip || `Email Chooli at ${contactEmail}`}</span>
            <span className="icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.99937 7.5L3.47688 8.51625C2.38438 9.24375 1.83813 9.60749 1.54188 10.1625C1.24563 10.7187 1.24813 11.3712 1.25313 12.675C1.25813 14.2475 1.27313 15.8475 1.31313 17.4675C1.40938 21.3112 1.45688 23.2325 2.87063 24.645C4.28313 26.0575 6.23062 26.1075 10.1256 26.205C12.5415 26.2654 14.9585 26.2654 17.3743 26.205C21.2693 26.1075 23.2168 26.0587 24.6293 24.645C26.0418 23.2325 26.0906 21.3112 26.1868 17.4675C26.2268 15.8475 26.2418 14.2475 26.2468 12.6762C26.2506 11.3712 26.2531 10.7187 25.9568 10.1637C25.6618 9.60749 25.1156 9.24375 24.0231 8.51625L22.4993 7.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M1.25 11.25L9.89123 16.435C11.7712 17.5625 12.7112 18.125 13.75 18.125C14.7887 18.125 15.7287 17.5625 17.6087 16.4337L26.2499 11.25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5 13.75V6.24999C5 3.89249 5 2.715 5.7325 1.9825C6.465 1.25 7.64249 1.25 9.99999 1.25H17.5C19.8575 1.25 21.035 1.25 21.7675 1.9825C22.5 2.715 22.5 3.89249 22.5 6.24999V13.75M11.25 11.25H16.25M11.25 6.24999H16.25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </header>
  )
}

Header.propTypes = {
  logo: PropTypes.string,
  navigationItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired
    })
  ),
  contactPhone: PropTypes.string,
  contactEmail: PropTypes.string,
  whatsappTooltip: PropTypes.string,
  phoneTooltip: PropTypes.string,
  emailTooltip: PropTypes.string,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      icon: PropTypes.string,
      url: PropTypes.string.isRequired
    })
  ),
  stickyOnScroll: PropTypes.bool
}

export default Header
