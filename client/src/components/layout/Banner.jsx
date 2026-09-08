import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import { getAssetPath } from "../../utils/assetPath";
import { useState, useEffect } from "react";

const Banner = ({
  title = "Chooli Digital Marketing",
  description = "Traversing the ups and downs of digital marketing to reach the mountain top together",
  ctaText = "Let's Get Started!",
  ctaLink = "/contact",
  backgroundImage = "images/main-banner.png",
  mobileInnerBanner = "",
  showCta = true,
}) => {
  const location = useLocation();
  

  
  // `window` is unavailable during server rendering. Start with the desktop
  // layout and let the browser update this after hydration.
  // Keep the first render identical on the server and browser so hydration
  // can reuse the SSR markup. The browser-specific value is applied below.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 767);
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 650);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Check if it's homepage (only /chooli or /chooli/ or /)
  const isHomepage =
    location.pathname === "/chooli" ||
    location.pathname === "/chooli/" ||
    location.pathname === "/";

  // Helper function to strip HTML tags
  const stripHtmlTags = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "");
  };

  return (
    <section
      className={`site-main-banner define_float${!isHomepage ? " inner-page-banner-title" : ""}`}
    >
      <div className="banner-mina-img">
        {/* sourav */}
        <img
          src={isMobile && mobileInnerBanner ? mobileInnerBanner : backgroundImage}
          alt="banner"
          fetchpriority="high"
        />
        {/* end sourav */}

        {/* <img src={backgroundImage} alt="banner" fetchpriority="high" /> */}
        {/* <img src="https://purposeful-yellow-python.147-79-68-79.cpanel.site/backend/uploads/home-banner-1773671072306-489486409.png" alt="banner" /> */}
      </div>
      {/* <div className="big-foot-logo">
        <img src={getAssetPath('/images/Bigfoot.png')} alt="banner" />
      </div> */}
      <div className="container">
        <div
          className={`banner-content ${!isHomepage ? "about-banner-content" : ""}`}
        >
          {title && <h1>{stripHtmlTags(title)}</h1>}
          {showCta && (
            <div className="main-btn">
              <Link to={ctaLink} className="awesome-btn">
                <span className="btn-text">{ctaText}</span>
                <span className="btn-icon">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          )}
          {description && (
            <div className="banner-dis">
              <div dangerouslySetInnerHTML={{ __html: description }} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

Banner.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  ctaText: PropTypes.string,
  ctaLink: PropTypes.string,
  backgroundImage: PropTypes.string,
  mobileInnerBanner: PropTypes.string,
  showCta: PropTypes.bool,
};

export default Banner;
