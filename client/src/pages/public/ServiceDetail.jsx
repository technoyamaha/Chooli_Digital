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
      // TODO: Replace with actual API endpoint when ready
      // const response = await api.get(`/service-detail/${slug}`);
      // setServiceData(response.data);
      
      // For now, using static data
      setServiceData({
        title: 'Web Development',
        metaDescription: 'Expert web development and website design services in Louisville',
        hero: {
          title: 'Web Development',
          image: getAssetPath('/images/chooli/main-banner-01.png')
        },
        intro: {
          heading: '<span class="orange">Web Development &</span> Website Design in Louisville | Custom Websites by <span class="orange">Chooli Digital Marketing</span>',
          subheading: 'Why Choose <span class="orange">Chooli Digital Marketing</span> for Website Design in Louisville?',
          description: 'Looking for expert web development and website design services in Louisville? At Chooli Digital Marketing, we specialize in creating custom websites that not only look stunning but are built to drive conversions and grow your business.',
          image: getAssetPath('/images/chooli/seo-service-img.png'),
          features: [
            {
              title: 'Custom Website Design',
              description: 'Your website is often the first impression potential customers have of your business. Our team of web designers creates custom websites tailored to your brand.'
            },
            {
              title: 'Transparent Web Development Process',
              description: 'We believe in full transparency throughout the web development process. You\'ll be involved at every step, from initial concept discussions to the final launch.'
            },
            {
              title: 'SEO-Friendly Web Development',
              description: 'At Chooli Digital Marketing, we build websites with SEO best practices from the ground up.',
              list: [
                { label: 'Fast Loading Times', text: 'Speed is crucial for both user experience and SEO.' },
                { label: 'Mobile Responsiveness', text: 'We design sites that are fully responsive and optimized for mobile.' },
                { label: 'Optimized Code & Structure', text: 'Clean code helps search engines crawl and index your site.' }
              ]
            }
          ]
        },
        services: {
          heading: '<span class="orange">Full-</span>Service Web <span class="orange">Development</span>',
          description: 'From concept to launch, our web development team handles every aspect of your project.',
          items: [
            { title: 'Responsive Design', description: 'Your website will adapt to any device, ensuring a seamless experience.' },
            { title: 'CMS Integration', description: 'We build websites using popular content management systems like WordPress.' },
            { title: 'eCommerce Solutions', description: 'We develop eCommerce websites that are secure, scalable, and optimized.' },
            { title: 'Custom Functionality', description: 'Need specific features? We can build tailored solutions.' }
          ]
        },
        benefits: {
          heading: '<span class="orange">How Our Web Design</span> & Development Services Benefit <span class="orange">Your Louisville Business</span>',
          items: [
            { title: 'Increase Conversions with User-Friendly Design', description: 'A well-designed, professional site builds trust and credibility with your audience.' },
            { title: 'Build Credibility with a Professional Website', description: 'We specialize in local SEO to ensure your website is optimized for searches within Louisville.' },
            { title: 'Improve Local Visibility', description: 'We offer ongoing website maintenance and support to ensure it remains secure and up-to-date.' },
            { title: 'Ongoing Website Support & Maintenance', description: 'Let\'s create a website that not only looks great but drives results.' }
          ]
        },
        cta: {
          heading: 'Ready for a Custom Website That Grows Your Business?',
          description: 'If you\'re ready to elevate your online presence with a custom website, contact Chooli Digital Marketing today.',
          buttonText: 'Get Started',
          buttonUrl: '/contact'
        }
      });
      
      if (setBannerTitle) {
        setBannerTitle('Web Development');
      }
    } catch (err) {
      console.error('Error fetching service data:', err);
      setError('Failed to load service details');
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
              <p className="disc">{serviceData.intro.description}</p>
            </div>
          </div>

          <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box web-development-box-wrapper">
            <div className="ppc-campaigns-offer-left">
              {serviceData.intro.features.slice(0, 2).map((feature, index) => (
                <div key={index} className="why-choose-ppc-box white-box">
                  <h4>{feature.title}</h4>
                  <p className="disc">{feature.description}</p>
                </div>
              ))}
            </div>
            <div className="ppc-campaigns-offer-right">
              {serviceData.intro.features.slice(2).map((feature, index) => (
                <div key={index} className="why-choose-ppc-box white-box">
                  <h4>{feature.title}</h4>
                  <p className="disc">{feature.description}</p>
                  {feature.list && (
                    <ul className="seo-benefits-list">
                      {feature.list.map((item, idx) => (
                        <li key={idx}>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>{item.label}:</strong> {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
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
            <p className="disc">{serviceData.services.description}</p>
          </div>
          <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper">
            {serviceData.services.items.map((item, index) => (
              <div key={index} className="why-choose-ppc-box white-box">
                <h4>{item.title}</h4>
                <p className="disc">{item.description}</p>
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
                <h4>{item.title}</h4>
                <p className="disc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bussiness-block define_float rank-higher-section">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              <div className="rank-higher-heading-blk rank-block">
                <h2 className="sub-h2">{serviceData.cta.heading}</h2>
              </div>
              <div className="rank-higher-content rank-block">
                <p className="disc">{serviceData.cta.description}</p>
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
