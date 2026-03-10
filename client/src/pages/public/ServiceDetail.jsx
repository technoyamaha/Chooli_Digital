import { useState, useEffect } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

const ServiceDetail = () => {
  const { slug } = useParams();
  const { setBannerTitle } = useOutletContext() || {};
  const [serviceData, setServiceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchServiceData();
  }, [slug]);

  const fetchServiceData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch service detail from API
      const response = await api.get(`/services/${slug}`);
      const apiData = response.data.data;
      
      // Helper to get section by key
      const getSection = (sectionKey) => {
        return apiData?.find(section => section.section_key === sectionKey);
      };
      
      // Helper to get field value
      const getFieldValue = (section, fieldKey) => {
        const field = section?.fields?.find(f => f.field_key === fieldKey);
        return field?.field_value || '';
      };
      
      // Helper to get image URL
      const getImageUrl = (imageValue) => {
        if (!imageValue || imageValue.trim() === '') return null;
        if (imageValue.startsWith('blob:')) return imageValue;
        if (imageValue.startsWith('/uploads/')) {
          const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
          return `${baseUrl}${imageValue}`;
        }
        return imageValue;
      };
      
      // Get sections
      const bannerSection = getSection('web_development_page_banner');
      const heroSection = getSection('web_development_hero_section');
      const whyChooseSection = getSection('web_development_why_choose_section');
      const servicesGridSection = getSection('web_development_services_grid_section');
      const benefitsSection = getSection('web_development_benefits_section');
      const ctaSection = getSection('web_development_cta_section');
      
      // Build service data object
      const serviceData = {
        title: getFieldValue(bannerSection, 'page_title') || 'Web Development',
        metaDescription: getFieldValue(heroSection, 'section_title') || '',
        intro: {
          heading: getFieldValue(heroSection, 'section_title') || '',
          subheading: getFieldValue(whyChooseSection, 'section_title') || '',
          description: getFieldValue(whyChooseSection, 'section_description') || '',
          image: getImageUrl(getFieldValue(whyChooseSection, 'section_image')) || getAssetPath('/images/chooli/seo-service-img.png'),
          features: [
            {
              title: getFieldValue(whyChooseSection, 'card_1_title'),
              description: getFieldValue(whyChooseSection, 'card_1_description')
            },
            {
              title: getFieldValue(whyChooseSection, 'card_3_title'),
              description: getFieldValue(whyChooseSection, 'card_3_description')
            },
            {
              title: getFieldValue(whyChooseSection, 'card_2_title'),
              description: getFieldValue(whyChooseSection, 'card_2_description')
            }
          ].filter(f => f.title && f.title.trim())
        },
        services: {
          heading: getFieldValue(servicesGridSection, 'section_title') || '',
          description: getFieldValue(servicesGridSection, 'section_description') || '',
          items: [
            {
              title: getFieldValue(servicesGridSection, 'card_1_title'),
              description: getFieldValue(servicesGridSection, 'card_1_description')
            },
            {
              title: getFieldValue(servicesGridSection, 'card_2_title'),
              description: getFieldValue(servicesGridSection, 'card_2_description')
            },
            {
              title: getFieldValue(servicesGridSection, 'card_3_title'),
              description: getFieldValue(servicesGridSection, 'card_3_description')
            },
            {
              title: getFieldValue(servicesGridSection, 'card_4_title'),
              description: getFieldValue(servicesGridSection, 'card_4_description')
            }
          ].filter(item => item.title && item.title.trim())
        },
        benefits: {
          heading: getFieldValue(benefitsSection, 'section_title') || '',
          items: [
            {
              title: getFieldValue(benefitsSection, 'card_1_title'),
              description: getFieldValue(benefitsSection, 'card_1_description')
            },
            {
              title: getFieldValue(benefitsSection, 'card_2_title'),
              description: getFieldValue(benefitsSection, 'card_2_description')
            },
            {
              title: getFieldValue(benefitsSection, 'card_3_title'),
              description: getFieldValue(benefitsSection, 'card_3_description')
            },
            {
              title: getFieldValue(benefitsSection, 'card_4_title'),
              description: getFieldValue(benefitsSection, 'card_4_description')
            }
          ].filter(item => item.title && item.title.trim())
        },
        cta: {
          heading: getFieldValue(ctaSection, 'section_title') || '',
          description: getFieldValue(ctaSection, 'section_description') || '',
          buttonText: getFieldValue(ctaSection, 'button_text') || 'Get Started',
          buttonUrl: getFieldValue(ctaSection, 'button_url') || '/contact'
        }
      };
      
      setServiceData(serviceData);
      
      // Set banner title
      if (setBannerTitle && serviceData.title) {
        setBannerTitle(serviceData.title);
      }
    } catch (err) {
      console.error('Error fetching service data:', err);
      if (err.response?.status === 404) {
        setError('Service not found');
      } else {
        setError('Failed to load service details');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <div className="container"><p>{error}</p></div>;
  if (!serviceData) return <div className="container"><p>Service not found</p></div>;

  return (
    <>
      <SEO 
        title={serviceData.title}
        description={serviceData.metaDescription}
        url={window.location.href}
      />

      {/* Intro Section */}
      <section className="bussiness-block define_float ppc-digital-section web-developement-digital-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: serviceData.intro.heading }} />
          </div>
        </div>

        <div className="container">
          <div className="business-inner-grid ppc-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={serviceData.intro.image} alt="service" />
            </div>
            <div className="ryt-content-td">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: serviceData.intro.subheading }} />
              <div className="disc" dangerouslySetInnerHTML={{ __html: serviceData.intro.description }} />
            </div>
          </div>

          <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box web-development-box-wrapper">
            <div className="ppc-campaigns-offer-left">
              {serviceData.intro.features.slice(0, 2).map((feature, index) => (
                <div key={index} className="why-choose-ppc-box white-box">
                  <h4 dangerouslySetInnerHTML={{ __html: feature.title }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: feature.description }} />
                </div>
              ))}
            </div>
            <div className="ppc-campaigns-offer-right">
              {serviceData.intro.features.slice(2).map((feature, index) => (
                <div key={index} className="why-choose-ppc-box white-box">
                  <h4 dangerouslySetInnerHTML={{ __html: feature.title }} />
                  <div 
                    className="disc seo-benefits-wrapper" 
                    dangerouslySetInnerHTML={{ __html: feature.description }} 
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: serviceData.services.heading }} />
            <div className="disc" dangerouslySetInnerHTML={{ __html: serviceData.services.description }} />
          </div>
          <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper">
            {serviceData.services.items.map((item, index) => (
              <div key={index} className="why-choose-ppc-box white-box">
                <h4 dangerouslySetInnerHTML={{ __html: item.title }} />
                <div className="disc" dangerouslySetInnerHTML={{ __html: item.description }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bussiness-block define_float ppc-digital-section web-developement-digital-section web-developement-benefits-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: serviceData.benefits.heading }} />
          </div>
        </div>

        <div className="container">
          <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box web-development-box-wrapper web-development-benefits-box-wrapper">
            {serviceData.benefits.items.map((item, index) => (
              <div key={index} className="why-choose-ppc-box web-development-benefits-box white-box">
                <h4 dangerouslySetInnerHTML={{ __html: item.title }} />
                <div className="disc" dangerouslySetInnerHTML={{ __html: item.description }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bussiness-block define_float rank-higher-section ">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              <div className="rank-higher-heading-blk rank-block">
                <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: serviceData.cta.heading }} />
              </div>
              <div className="rank-higher-content rank-block disc">
                <div className="disc" dangerouslySetInnerHTML={{ __html: serviceData.cta.description }} />
              </div>
            </div>

            <div className="main-btn-all more-news-btn">
              <a className="awesome-btn grey-border" href={serviceData.cta.buttonUrl}>
                <span className="btn-text">{serviceData.cta.buttonText}</span>
                <span className="btn-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
