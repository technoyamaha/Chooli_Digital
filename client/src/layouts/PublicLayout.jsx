import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import api from "../services/api";
import { buildPageNavigation } from '../utils/headerMenu';
import socialService from "../services/socialService";
import Header from "../components/layout/Header";
import Banner from "../components/layout/Banner";
import Footer from "../components/layout/Footer";
import Loading from "../components/common/Loading";
import { getAssetPath } from "../utils/assetPath";
import { useInitialData } from "../context/InitialDataContext";
import { hasLeadingHero, hasOrangeCtaBanner, parseFlexiblePageContent } from "../utils/flexiblePage";
import '../pages/public/LocalMarketingLanding.css';
import LandingMobileBar from '../pages/public/LandingMobileBar';

const PublicLayout = () => {
  const initialData = useInitialData();
  const initialLayout = initialData.layout || {};
  const [headerPages, setHeaderPages] = useState(initialLayout.headerPages || []);
  const [footerPages, setFooterPages] = useState(initialLayout.footerPages || []);
  const [settings, setSettings] = useState(initialLayout.settings || null);
  const [socialLinks, setSocialLinks] = useState(initialLayout.socialLinks || []);
  const [homepageData, setHomepageData] = useState(initialLayout.homepageData || null);
  const [homepageMeta, setHomepageMeta] = useState(initialLayout.homepageMeta || null);
  const [dynamicBannerTitle, setDynamicBannerTitle] = useState(null);
  const [dynamicBannerImage, setDynamicBannerImage] = useState(null);
  const [heroBannerState, setHeroBannerState] = useState(null);
  const [footerCtaState, setFooterCtaState] = useState(null);
  const [pageLayoutState, setPageLayoutState] = useState(null);
  const [layoutReady, setLayoutReady] = useState(Boolean(initialData.layout));
  const location = useLocation();
  const isThankYouPage = location.pathname.replace(/\/+$/, '') === '/thank-you';

  // Links added through the CMS can contain target="_blank". Keep links to
  // this site in the current tab while leaving genuinely external links alone.
  useEffect(() => {
    const keepInternalLinksInCurrentTab = (event) => {
      const link = event.target.closest("a[href]");
      if (!link || link.target.toLowerCase() !== "_blank") return;

      let url;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      const currentHost = window.location.hostname.replace(/^www\./, "");
      const linkHost = url.hostname.replace(/^www\./, "");
      if (linkHost !== currentHost) return;

      event.preventDefault();
      window.location.assign(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener("click", keepInternalLinksInCurrentTab);
    return () => document.removeEventListener("click", keepInternalLinksInCurrentTab);
  }, []);

  useEffect(() => {
    if (initialData.layout) return;
    Promise.all([
      fetchPages(),
      fetchSettings(),
      fetchSocialLinks(),
      fetchHomepageData(),
    ]).finally(() => setLayoutReady(true));
  }, [initialData.layout]);

  // Inject banner image as preload for LCP improvement
  useEffect(() => {
    if (!settings?.bannerImage) return;
    const bannerUrl = settings.bannerImage.startsWith("/uploads/")
      ? `${import.meta.env.VITE_API_URL?.replace("/api", "") || ""}${settings.bannerImage}`
      : settings.bannerImage;
    const existing = document.querySelector("link[data-banner-preload]");
    if (existing) existing.remove();
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = bannerUrl;
    link.setAttribute("data-banner-preload", "true");
    document.head.appendChild(link);
  }, [settings?.bannerImage]);

  // Inject headerScripts into document head
  useEffect(() => {
    const headerScripts = Array.isArray(settings?.headerScripts)
      ? settings.headerScripts
      : typeof settings?.headerScripts === "string"
        ? [settings.headerScripts]
        : [];
    if (!headerScripts.length) return;
    const injected = [];
    headerScripts.forEach((scriptStr) => {
      const div = document.createElement("div");
      div.innerHTML = scriptStr;
      div.querySelectorAll("script").forEach((oldScript) => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach((attr) =>
          newScript.setAttribute(attr.name, attr.value),
        );
        newScript.textContent = oldScript.textContent;
        document.head.appendChild(newScript);
        injected.push(newScript);
      });
    });
    return () => injected.forEach((s) => s.remove());
  }, [settings?.headerScripts]);

  // Reset dynamic banner title and image when route changes
  useEffect(() => {
    setDynamicBannerTitle(null);
    setDynamicBannerImage(null);
  }, [location.pathname]);

  const fetchPages = async () => {
    try {
      const response = await api.get("/public/pages");
      const allPages = response.data.pages || [];
      const headerOnly = allPages.filter(
        (page) => page.menuLocation === "header",
      );
      setHeaderPages(headerOnly);
      const parentIds = new Set(
        headerOnly
          .filter((p) => !p.parentId)
          .flatMap((p) => {
            const hasChildren = headerOnly.some((c) => c.parentId === p.id);
            return hasChildren ? [p.id] : [];
          }),
      );
      setFooterPages(
        headerOnly.filter((page) => !page.parentId && !parentIds.has(page.id)),
      );
    } catch (err) {
      console.error("Error fetching pages:", err);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await api.get("/settings");
      setSettings(response.data.settings);
    } catch (err) {
      console.error("Error fetching settings:", err);
    }
  };

  const fetchSocialLinks = async () => {
    try {
      const response = await socialService.getLinks();
      console.log("Social Links Response:", response);
      setSocialLinks(response.links || response.socialLinks || []);
    } catch (err) {
      console.error("Error fetching social links:", err);
    }
  };

  const fetchHomepageData = async () => {
    try {
      const response = await api.get("/homepage");
      setHomepageData(response.data.data || []);
      setHomepageMeta(response.data.meta || null);
    } catch (err) {
      console.error("Error fetching homepage data:", err);
    }
  };

  // Helper to get field value from homepage data
  const getFieldValue = (sectionKey, fieldKey) => {
    const section = homepageData?.find((s) => s.section_key === sectionKey);
    const field = section?.fields?.find((f) => f.field_key === fieldKey);
    return field?.field_value || "";
  };

  // Transform data for Header component — fully dynamic from API
  const navigationItems = buildPageNavigation(headerPages);

  // Transform data for Footer component — fully dynamic from API
  const footerNavigation = footerPages.map((page) => ({
    label: page.title,
    href: `/${page.slug}`,
  }));

  const contactInfo = {
    address: settings?.address || "",
    phone: settings?.contactPhone || "812-987-7007",
    email: settings?.contactEmail || "support@choolidigitalmarketing.com",
  };

  const transformedSocialLinks = socialLinks.map((link) => ({
    platform:
      (link.name || link.platform).charAt(0).toUpperCase() +
      (link.name || link.platform).slice(1),
    url: link.url,
  }));

  // Banner content based on route
  const getBannerContent = () => {
    // Get banner data from homepage API for home page
    const bannerSection = homepageData?.find(
      (section) => section.section_key === "banner",
    );
    const bannerTitle =
      getFieldValue("banner", "banner_title") ||
      settings?.siteTitle ||
      "Chooli Digital Marketing";
    const bannerSubheading =
      getFieldValue("banner", "banner_subheading") ||
      settings?.siteDescription ||
      "Traversing the ups and downs of digital marketing to reach the mountain top together";
    const bannerButtonText =
      getFieldValue("banner", "banner_button_text") || "Let's Get Started!";
    const bannerButtonUrl =
      getFieldValue("banner", "banner_button_url") || "/contact";

    // Get banner image - homepage uses bannerImage, other pages use innerPagesBanner
    const isHomepage = location.pathname === "/";

    let bannerImage;

    if (isHomepage) {
      // Homepage: use bannerImage from homepage API or settings
      bannerImage =
        getFieldValue("banner", "banner_image") ||
        settings?.bannerImage ||
        getAssetPath("/images/chooli/main-banner.png");
    } else {
      // Other pages: use innerPagesBanner from settings
      bannerImage =
        settings?.innerPagesBanner ||
        settings?.bannerImage ||
        getAssetPath("/images/chooli/main-banner.png");
    }

    // If bannerImage is from uploads, prepend API URL
    if (bannerImage && bannerImage.startsWith("/uploads")) {
      bannerImage = `${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5001"}${bannerImage}`;
    }

    // Sourav
    let mobileBannerImage = settings?.mobileInnerBanner || "";
    if (mobileBannerImage && mobileBannerImage.startsWith("/uploads")) {
      mobileBannerImage = `${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5001"}${mobileBannerImage}`;
    }

    if (location.pathname === "/") {
      return {
        title: bannerTitle,
        description: bannerSubheading,
        ctaText: bannerButtonText,
        ctaLink: bannerButtonUrl,
        backgroundImage:
          bannerImage || getAssetPath("/images/main-banner.webp"),
        mobileInnerBanner: mobileBannerImage,
        showCta: true,
      };
    } else if (location.pathname === "/blog") {
      return {
        title: "Blog",
        description: "",
        backgroundImage: bannerImage,
        mobileInnerBanner: mobileBannerImage,
        showCta: false,
      };
    } else if (location.pathname.startsWith("/post/") || location.pathname.startsWith("/blog/")) {
      // Use dynamic title and image from child component if available
      return {
        title: dynamicBannerTitle !== null ? dynamicBannerTitle : "Blog Post",
        description: "",
        backgroundImage: dynamicBannerImage || bannerImage,
        mobileInnerBanner: mobileBannerImage,
        showCta: false,
      };
    } else if (location.pathname.startsWith("/page/")) {
      // Use dynamic title from child component if available
      return {
        title: dynamicBannerTitle || "Page",
        description: "",
        backgroundImage: bannerImage,
        mobileInnerBanner: mobileBannerImage,
        showCta: false,
      };
    } else if (location.pathname === "/services") {
      // Use dynamic title from child component if available
      return {
        title: dynamicBannerTitle || "Services",
        description: "",
        backgroundImage: bannerImage,
        mobileInnerBanner: mobileBannerImage,
        showCta: false,
      };
    } else if (location.pathname === "/about-us") {
      // Use dynamic title from child component if available
      return {
        title: dynamicBannerTitle || "About Us",
        description: "",
        backgroundImage: bannerImage,
         mobileInnerBanner: mobileBannerImage,
        showCta: false,
      };
    } else if (location.pathname === "/contact") {
      // Use dynamic title from child component if available
      return {
        title: dynamicBannerTitle || "Contact",
        description: "",
        backgroundImage: bannerImage,
         mobileInnerBanner: mobileBannerImage,
        showCta: false,
      };
    } else {
      return {
        title: dynamicBannerTitle || bannerTitle,
        description: "",
        backgroundImage: bannerImage,
         mobileInnerBanner: mobileBannerImage,
        showCta: false,
      };
    }
  };

  const bannerContent = getBannerContent();
  const initialPage = initialData.route?.type === "page" ? initialData.route.page : null;
  const initialPagePathMatches = initialPage?.slug && (
    location.pathname === `/page/${initialPage.slug}` ||
    location.pathname === `/${initialPage.slug}`
  );
  const hideBanner = isThankYouPage || (heroBannerState?.pathname === location.pathname
    ? heroBannerState.hidden
    : initialPagePathMatches && hasLeadingHero(parseFlexiblePageContent(initialPage.content)));
  const hideFooterCta = isThankYouPage || (footerCtaState?.pathname === location.pathname
    ? footerCtaState.hidden
    : initialPagePathMatches && hasOrangeCtaBanner(parseFlexiblePageContent(initialPage.content)));
  const pageLayout = pageLayoutState?.pathname === location.pathname
    ? pageLayoutState
    : initialPagePathMatches ? parseFlexiblePageContent(initialPage.content) : null;
  const showHeader = pageLayout?.showHeader !== false;
  const showFooter = pageLayout?.showFooter !== false;

  if (!layoutReady) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
        }}
      >
        <Loading />
      </div>
    );
  }

  return (
    <div id="smooth-wrapper" className="define_float">
      <div id="smooth-content" className="define_float">
        <div className={`page-wraper define_float${isThankYouPage ? ' local-landing-layout' : ''}`}>
          {showHeader && <Header
            logo={
              settings?.logoImage ||
              getAssetPath("/images/chooli/site-logo.svg")
            }
            navigationItems={navigationItems}
            contactPhone={contactInfo.phone}
            contactEmail={contactInfo.email}
            whatsappTooltip={settings?.whatsappTooltip}
            phoneTooltip={settings?.phoneTooltip}
            emailTooltip={settings?.emailTooltip}
            socialLinks={socialLinks}
            stickyOnScroll={true}
          />}

          {!hideBanner && <Banner {...bannerContent} />}

          <main key={location.pathname} className="page-transition">
            <Outlet
              context={{
                setBannerTitle: setDynamicBannerTitle,
                setBannerImage: setDynamicBannerImage,
                setHeroBannerHidden: setHeroBannerState,
                setFooterCtaHidden: setFooterCtaState,
                setPageLayout: setPageLayoutState,
                settings,
                homepageData,
                homepageMeta,
              }}
            />
          </main>

          {showFooter && <Footer
            variant={isThankYouPage ? 'landing' : 'default'}
            showPreFooterCta={!hideFooterCta}
            preFooterCtaText={settings?.preFooterCtaText}
            preFooterCtaButtonText={settings?.preFooterCtaButtonText}
            preFooterCtaButtonUrl={settings?.preFooterCtaButtonUrl}
            logo={
              settings?.footerLogo ||
              getAssetPath("/images/chooli/footer-logo.svg")
            }
            contactInfo={contactInfo}
            socialLinks={transformedSocialLinks}
            footerNavigation={footerNavigation}
            copyrightText={
              settings?.copyrightText || "Designed by Chooli Digital Marketing"
            }
          />}
          {isThankYouPage && <LandingMobileBar
            formUrl="/louisville-local-business-marketing#local-landing-form-grid"
            settings={settings || {}}
          />}
        </div>
      </div>
    </div>
  );
};

export default PublicLayout;
