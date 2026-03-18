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

import styles from './Home.module.css';

const Home = () => {
  const { settings, homepageData } = useOutletContext() || {};
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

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

  const siteTitle = settings?.siteTitle || 'Chooli Digital CMS';
  const siteDescription = settings?.siteDescription || 'A modern content management system built with React and Node.js';
  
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
        url={window.location.href}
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
        backgroundImage={getAssetPath('/images/chooli/why-choose-bg.png')}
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
      backgroundImage="/images/chooli/everst-img.png"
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

    </div>
  );
};

export default Home;
