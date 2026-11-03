import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';
import BusinessSection from '../../components/home/BusinessSection';
import ContactStrip from '../../components/home/ContactStrip';
import WhyChooseSection from '../../components/home/WhyChooseSection';
import ServicesCircle from '../../components/home/ServicesCircle';
import BlogSection from '../../components/home/BlogSection';
import ClimbingSection from '../../components/home/ClimbingSection';
import ContactForm from '../../components/home/ContactForm';
import contactService from '../../services/contactService';
import { useInitialData } from '../../context/InitialDataContext';

import styles from './Home.module.css';

// Reusable FAQ accordion for homepage
const HomeFaqSection = ({ faqItems }) => {
  const [openFaq, setOpenFaq] = useState(null)
  return (
    <section className="bussiness-block define_float faq-section-home">
      <div className="container">
                <div class="bottom-blog-form faq-section">
        <div className="faq-outer-wrapper" style={{ marginTop: '40px', marginBottom: '40px' }}>
          <h3 style={{ marginBottom: '20px' }}>Frequently Asked Questions</h3>
          <div className="accordion faq-inner">
            {faqItems.map((item, index) => (
              <div key={item.id || index} className="card faq-card-box">
                <div className="card-header faq-head">
                  <h2 className="mb-0">
                    <button
                      className="btn btn-link btn-block faq-btn"
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                    >
                      {item.question}
                      <span className="faq-arrow-icon">
                        <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M17.5 2.08685e-07C22.1413 2.64032e-07 26.5925 1.84374 29.8744 5.12563C33.1563 8.40752 35 12.8587 35 17.5C35 22.1413 33.1563 26.5925 29.8744 29.8744C26.5925 33.1563 22.1413 35 17.5 35C12.8587 35 8.40752 33.1563 5.12563 29.8744C1.84375 26.5925 1.53339e-07 22.1413 2.08685e-07 17.5C2.64032e-07 12.8587 1.84375 8.40752 5.12563 5.12563C8.40752 1.84374 12.8587 1.53339e-07 17.5 2.08685e-07ZM9.84375 16.4063C9.55367 16.4063 9.27547 16.5215 9.07035 16.7266C8.86523 16.9317 8.75 17.2099 8.75 17.5C8.75 17.7901 8.86523 18.0683 9.07035 18.2734C9.27547 18.4785 9.55367 18.5938 9.84375 18.5938L22.5159 18.5938L17.8194 23.2881C17.614 23.4935 17.4986 23.7721 17.4986 24.0625C17.4986 24.3529 17.614 24.6315 17.8194 24.8369C18.0248 25.0423 18.3033 25.1576 18.5938 25.1576C18.8842 25.1576 19.1627 25.0423 19.3681 24.8369L25.9306 18.2744C26.0325 18.1728 26.1133 18.0521 26.1684 17.9192C26.2236 17.7863 26.252 17.6439 26.252 17.5C26.252 17.3561 26.2236 17.2137 26.1684 17.0808C26.1133 16.9479 26.0325 16.8272 25.9306 16.7256L19.3681 10.1631C19.1627 9.95775 18.8842 9.84237 18.5938 9.84237C18.3033 9.84237 18.0248 9.95775 17.8194 10.1631C17.614 10.3685 17.4986 10.6471 17.4986 10.9375C17.4986 11.2279 17.614 11.5065 17.8194 11.7119L22.5159 16.4063L9.84375 16.4063Z" fill="#F07027" />
                        </svg>
                      </span>
                    </button>
                  </h2>
                </div>
                {openFaq === index && (
                  <div className="collapse show">
                    <div className="card-body">{item.answer}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
</div>
      </div>
    </section>
  )
}

const Home = () => {
  const initialData = useInitialData();
  const initialHome = initialData.route?.type === 'home' ? initialData.route : null;
  const { settings, homepageData, homepageMeta } = useOutletContext() || {};
  const [posts, setPosts] = useState(initialHome?.posts || []);
  const [loading, setLoading] = useState(!initialHome);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialHome) return;
    fetchPosts();
  }, [initialHome]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/public/posts/recent');
      setPosts(response.data.posts || []);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getExcerpt = (content, maxLength = 150) => {
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };
  const handleContactSubmit = async (formData) => {
    try {
      await contactService.submitContactForm(formData);
    } catch (err) {
      console.error('Error submitting contact form:', err);
      throw err;
    }
  };

  const calculateReadTime = (content) => {
    const words = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return `${Math.ceil(words / 200)} Minutes`;
  };

  // Helper function to get field value from section
  const getFieldValue = (section, fieldKey) => {
    const field = section?.fields?.find(f => f.field_key === fieldKey);
    return field?.field_value || '';
  };

  // Helper function to get section by key
  const getSection = (sectionKey) => {
    if (!homepageData || homepageData.length === 0) return null;
    return homepageData.find(section => section.section_key === sectionKey);
  };

  if (loading) return <Loading />;

  const siteTitle = homepageMeta?.metaTitle || settings?.siteTitle || 'Chooli Digital';
  const siteDescription = homepageMeta?.metaDescription || settings?.siteDescription || 'A modern content management system built with React and Node.js';
  
  // Get dynamic sections data
  const bannerSection = getSection('banner');
  const aboutSection = getSection('about_section');
  const whyusSection = getSection('whyus_section');
  const servicesSection = getSection('services_section');
  const startusSection = getSection('startus_section');
  const contactSection = getSection('contact_section');
  
  // Helper to build services array from API data
  const buildServicesArray = () => {
    const servicesData = [];
    const defaultIcons = [
      `<svg width="120" height="102" viewBox="0 0 120 102" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M54.7548 83.1414H41.2002V100.853H54.7548V83.1414Z" fill="#F07027"/>
        <path d="M95.2143 18.5945H0.660156V83.989H95.2143V18.5945Z" fill="white"/>
        <path d="M95.2143 78.1462H0.660156V86.775H95.2143V78.1462Z" fill="#F07027"/>
        <path d="M71.6773 0.657471C55.8087 0.657471 42.9443 13.5089 42.9443 29.3616C42.9443 45.2143 55.8087 58.0658 71.6773 58.0658C87.5459 58.0658 100.41 45.2143 100.41 29.3616C100.41 13.5089 87.5459 0.657471 71.6773 0.657471Z" fill="white"/>
      </svg>`,
      `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="50" fill="#F07027"/>
        <path d="M60 20L70 50H90L74 62L80 90L60 75L40 90L46 62L30 50H50L60 20Z" fill="white"/>
      </svg>`,
      `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="20" width="100" height="80" rx="5" fill="white" stroke="#F07027" stroke-width="3"/>
        <rect x="10" y="20" width="100" height="15" fill="#F07027"/>
        <path d="M35 55L45 65L35 75" stroke="#F07027" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="55" y1="75" x2="75" y2="55" stroke="#F07027" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
      `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="80" height="80" rx="5" fill="white" stroke="#F07027" stroke-width="3"/>
        <line x1="35" y1="40" x2="85" y2="40" stroke="#F07027" stroke-width="3" stroke-linecap="round"/>
        <line x1="35" y1="55" x2="85" y2="55" stroke="#F07027" stroke-width="3" stroke-linecap="round"/>
        <line x1="35" y1="70" x2="70" y2="70" stroke="#F07027" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
      `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="40" fill="white" stroke="#F07027" stroke-width="3"/>
        <path d="M60 30V60L75 75" stroke="#F07027" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
      `<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="30" width="80" height="60" rx="5" fill="white" stroke="#F07027" stroke-width="3"/>
        <circle cx="60" cy="50" r="15" fill="#F07027"/>
        <path d="M35 75L50 60L70 80L85 65" stroke="#F07027" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    ];

    // Helper to get image URL
    const getImageUrl = (imagePath) => {
      if (!imagePath || imagePath.trim() === '') return null;
      if (imagePath.startsWith('blob:')) return imagePath;
      if (imagePath.startsWith('/uploads/')) {
        const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
        return `${baseUrl}${imagePath}`;
      }
      return imagePath;
    };

    for (let i = 1; i <= 6; i++) {
      const title = getFieldValue(servicesSection, `service_${i}_title`);
      const description = getFieldValue(servicesSection, `service_${i}_description`);
      const keywords = getFieldValue(servicesSection, `service_${i}_keywords`);
      const imageField = getFieldValue(servicesSection, `service_${i}_image`);
      const readMoreUrl = getFieldValue(servicesSection, `service_${i}_read_more_url`);
      
      // Only add service if title exists
      if (title && title.trim()) {
        const imageUrl = getImageUrl(imageField);
        // Strip HTML tags from title for slug generation
        const plainTitle = title.replace(/<[^>]*>/g, '');
        
        servicesData.push({
          id: i,
          title: title,
          description: description || '',
          icon: imageUrl ? `<img src="${imageUrl}" alt="${plainTitle}" style="width: 120px; height: 120px; object-fit: contain;" />` : (defaultIcons[i - 1] || defaultIcons[0]),
          tags: keywords ? keywords.split(',').map(k => k.trim()) : [],
          slug: readMoreUrl || plainTitle.toLowerCase().replace(/\s+/g, '-')
        });
      }
    }

    return servicesData;
  };

  const seoBlockSection = getSection('seo_block_section');
  const seoBlockTitle = getFieldValue(seoBlockSection, 'seo_block_title');
  const seoBlockDescription = getFieldValue(seoBlockSection, 'seo_block_description');

  const services = buildServicesArray();

  const postsWithReadTime = posts.map(post => ({
    ...post,
    readTime: post.readTime || calculateReadTime(post.content)
  }));

  return (
    <div className={styles.home}>
      <SEO 
        title={siteTitle}
        description={siteDescription}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />

      {error && (
        <Alert 
          type="error" 
          message={error} 
          onClose={() => setError(null)} 
        />
      )}

      {/* Test - Simple div to verify rendering */}
      {/* <div style={{ padding: '40px', background: '#f0f0f0', margin: '20px' }}>
        <h2>Test Section - If you see this, React is working</h2>
        <p>This is a test to verify the page is rendering</p>
      </div> */}

      {/* Business Section - Dynamic */}
      <BusinessSection 
        title={getFieldValue(aboutSection, 'about_title') || '<span class="orange">SEO</span>, <span class="orange">PPC</span> and <span class="orange">Web Development</span> for Louisville Businesses'}
        paragraphs={
          getFieldValue(aboutSection, 'about_description')
            ? getFieldValue(aboutSection, 'about_description').split('\n\n').filter(p => p.trim())
            : [
                'At Chooli Digital Marketing, we are dedicated to helping businesses in Louisville grow through transparent, results-driven digital marketing solutions.',
                'From SEO to Pay-Per-Click (PPC) advertising and Web Development, we focus on delivering real value—not just inflated numbers.',
                '<span class="black">Our goal is simple:</span> to increase leads and conversions for your business, all while maintaining the integrity and transparency you deserve.'
              ]
        }
        image={
          getFieldValue(aboutSection, 'about_image') 
            ? `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'}${getFieldValue(aboutSection, 'about_image')}`
            : getAssetPath('/images/chooli/business-img.png')
        }
        ctaText={getFieldValue(aboutSection, 'about_button_text') || "Get Started"}
        ctaLink={getFieldValue(aboutSection, 'about_button_url') || "/contact"}
      />

      {/* SEO Text Block — Dynamic */}
      {(seoBlockTitle || seoBlockDescription) && (
        <section className="bussiness-block define_float local-business-sec bg-grey">
          <div className="container">
            {seoBlockTitle && (
              <div className="heading-wrapper">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: seoBlockTitle }} />
              </div>
            )}
            {seoBlockDescription && (
              <div className="bottom-content-td">
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: seoBlockDescription }} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Contact Strip */}
      <ContactStrip 
        heading="We'd Love to Hear from You"
        phone={settings?.contactPhone || "812-987-7007"}
        email={settings?.contactEmail || "support@choolidigitalmarketing.com"}
      />

      {/* Why Choose Section */}
      <WhyChooseSection 
        title={getFieldValue(whyusSection, 'whyus_title') || '<span class="orange">Why</span> Chooli Digital Marketing?'}
        description={getFieldValue(whyusSection, 'whyus_description') || "Local, transparent and results-driven—Chooli Digital Marketing helps your business grow while giving back, donating 10% of every retainer to a local nonprofit."}
        cards={[
          { 
            number: '01', 
            title: getFieldValue(whyusSection, 'whyus_strip1') || 'Local Expertise ,<br>Community Impact' 
          },
          { 
            number: '02', 
            title: getFieldValue(whyusSection, 'whyus_strip2') || 'Affordable ,<br>Transparent Pricing' 
          },
          { 
            number: '03', 
            title: getFieldValue(whyusSection, 'whyus_strip3') || 'Fast Turnaround<br>Times' 
          },
          { 
            number: '04', 
            title: getFieldValue(whyusSection, 'whyus_strip4') || 'Results That Matter' 
          }
        ]}
        backgroundImage={getAssetPath('/images/why-choose-bg.webp')}
      />

    {/* Services Circle */}
    <ServicesCircle services={services} />
    {/* Climbing Section */}
    <ClimbingSection 
      title={getFieldValue(startusSection, 'startus_title') || "Let's Start Climbing That Mountain Together"}
      description={getFieldValue(startusSection, 'startus_description') || `
        <p class="disc">
          Ready to take your business to the next level? At Chooli Digital Marketing, we're committed to helping small businesses in Louisville thrive with transparent, effective digital marketing solutions. Whether you need SEO, PPC or Web Development, our team is here to deliver real results that make a difference.
        </p>
        <p class="disc">
          With our affordable pricing, fast turnaround times and dedication to your success, you can trust us to be the partner you need.
        </p>
        <p class="disc">
          <span class="bold">Contact us today</span> to schedule a free consultation or submit the form below. Let's start driving more leads and growing your business—together!
        </p>
      `}
      ctaText={getFieldValue(startusSection, 'startus_button_text') || "Get Started"}
      ctaLink={getFieldValue(startusSection, 'startus_button_url') || "/contact"}
      backgroundImage="/images/everst-img.webp"
    />

    {/* Blog Section */}
    <BlogSection 
      title='<span class="orange">Latest</span> News'
      posts={postsWithReadTime}
      ctaText="View all blogs"
      ctaLink="/blog"
    />


    {/* Contact Form */}
    <ContactForm 
      title={getFieldValue(contactSection, 'contact_title') || '<span class="orange">Get in Touch</span> with Us'}
      description={
        getFieldValue(contactSection, 'contact_description') || 
        `<p class="disc">Have a question or ready to start your digital marketing journey? We're here to help!</p>
         <p class="disc">Fill out the form below and our team will get back to you within 24 hours.</p>`
      }
      phone={settings?.contactPhone || "812-987-7007"}
      onSubmit={handleContactSubmit}
    />

    {/* Homepage FAQ */}
    {(() => {
      const homeFaqSection = getSection('homepage_faq_section')
      const faqField = homeFaqSection?.fields?.find(f => f.field_key === 'faq_items')
      let faqItems = []
      if (faqField?.field_value) {
        try { faqItems = typeof faqField.field_value === 'string' ? JSON.parse(faqField.field_value) : faqField.field_value } catch { faqItems = [] }
      }
      if (!Array.isArray(faqItems) || faqItems.length === 0) return null
      return <HomeFaqSection faqItems={faqItems} />
    })()}

    </div>
  );
};

export default Home;
