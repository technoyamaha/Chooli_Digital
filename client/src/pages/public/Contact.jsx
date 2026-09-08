import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import { useInitialData } from '../../context/InitialDataContext';

function Contact() {
  const initialData = useInitialData();
  const initialContact = initialData.route?.type === 'contact' ? initialData.route : null;
  const { setBannerTitle } = useOutletContext();
  const [contactPageData, setContactPageData] = useState(initialContact?.contactPageData || null);
  const [loading, setLoading] = useState(!initialContact);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    if (initialContact) return;
    fetchContactPageData();
  }, [initialContact]);

  const fetchContactPageData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/contact-page');
      setContactPageData(response.data.data);
      
      // Set banner title from API
      const bannerSection = response.data.data?.find(s => s.section_key === 'contact_page_banner');
      const pageTitle = bannerSection?.fields?.find(f => f.field_key === 'page_title')?.field_value;
      if (setBannerTitle && pageTitle) {
        setBannerTitle(pageTitle);
      }
    } catch (err) {
      console.error('Error fetching contact page data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Helper to get section by key
  const getSection = (sectionKey) => {
    return contactPageData?.find(section => section.section_key === sectionKey);
  };

  // Helper to get field value
  const getFieldValue = (section, fieldKey) => {
    const field = section?.fields?.find(f => f.field_key === fieldKey);
    return field?.field_value || '';
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await api.post('/contact', formData);
      
      if (response.data.success) {
        setSubmitMessage('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitMessage(''), 4000);
      } else {
        setSubmitMessage('Sorry, there was an error submitting your message. Please try again.');
        setTimeout(() => setSubmitMessage(''), 4000);
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitMessage('Sorry, there was an error submitting your message. Please try again.');
      setTimeout(() => setSubmitMessage(''), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  // Get sections - using actual API section keys
  const messageSection = getSection('contact_message_section');
  const infoSection = getSection('contact_info_section');

  const contactTitle = getFieldValue(messageSection, 'section_title') || '<span class="orange">Send</span> Us a <span class="orange">Message</span>';
  const contactDescription = getFieldValue(messageSection, 'section_description') || '<p>Have a question or ready to start your digital marketing journey? We\'re here to help!</p>';
  const contactPhone = getFieldValue(infoSection, 'phone_number') || '812-987-7007';
  const contactEmail = getFieldValue(infoSection, 'email_address') || 'support@choolidigitalmarketing.com';
  const contactHours = getFieldValue(infoSection, 'working_hours') || '9.00am – 5.00pm';

  return (
      <>

    <section id="contact-form" className="bussiness-block define_float contact-section main-contact-page-sec">
      <div className="container">
        <div className="heading-wrapper">
          <div className="sub-h2" dangerouslySetInnerHTML={{ __html: contactTitle }} />
          <div className="disc" dangerouslySetInnerHTML={{ __html: contactDescription }} />
        </div>
        <div className="contact-wrapper cal-to-action-blk-inner define_float">
          <div className="contact-block">
            <ul>
              <li>
                <span className="icon-wrap">
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.04317 1C7.73382 1 10.4964 7.21583 10.4964 7.90648C10.4964 9.28778 8.42447 10.6691 7.73382 12.0504C7.04317 13.4317 8.42447 14.813 9.80577 16.1943C10.3445 16.733 12.5684 18.9569 13.9497 18.2662C15.331 17.5756 16.7122 15.5036 18.0935 15.5036C18.7842 15.5036 25 18.2662 25 18.9569C25 21.7194 22.9281 23.7914 20.8561 24.482C18.7842 25.1727 17.4029 25.1727 14.6403 24.482C11.8777 23.7914 9.80577 23.1007 6.35252 19.6475C2.89928 16.1943 2.20863 14.1223 1.51799 11.3597C0.827338 8.59713 0.827338 7.21583 1.51799 5.14389C2.20863 3.07194 4.28058 1 7.04317 1Z" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15.3311 6.58167C16.2427 7.00987 17.0715 7.59001 17.7621 8.29447C18.439 8.97131 19.0053 9.78627 19.4197 10.6703" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16.7119 1.34595C18.6595 1.85703 20.4 2.86537 21.7813 4.24667C23.1488 5.62797 24.1571 7.35459 24.6544 9.2884" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <a href={`tel:${contactPhone}`}>{contactPhone}</a>
              </li>
              <li>
                <span className="icon-wrap">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.4998 8.5L3.67282 9.71949C2.36183 10.5925 1.70634 11.029 1.35084 11.695C0.995346 12.3625 0.998346 13.1454 1.00435 14.7099C1.01035 16.5969 1.02835 18.5169 1.07635 20.4609C1.19184 25.0733 1.24884 27.3788 2.94532 29.0738C4.64031 30.7687 6.97728 30.8287 11.6512 30.9457C14.5502 31.0182 17.4506 31.0182 20.3496 30.9457C25.0236 30.8287 27.3605 30.7702 29.0555 29.0738C30.7505 27.3788 30.809 25.0733 30.9245 20.4609C30.9725 18.5169 30.9905 16.5969 30.9965 14.7114C31.001 13.1454 31.004 12.3625 30.6485 11.6965C30.2945 11.029 29.639 10.5925 28.328 9.71949L26.4996 8.5" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M1 13.0001L11.3694 19.222C13.6254 20.575 14.7533 21.25 15.9998 21.25C17.2463 21.25 18.3743 20.575 20.6303 19.2205L30.9997 13.0001" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5.5 15.9998V6.99993C5.5 4.17096 5.5 2.75798 6.37899 1.87899C7.25798 1 8.67096 1 11.4999 1H20.4998C23.3288 1 24.7418 1 25.6208 1.87899C26.4998 2.75798 26.4998 4.17096 26.4998 6.99993V15.9998M12.9999 12.9999H18.9998M12.9999 6.99993H18.9998" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </li>
              <li>
                <span className="icon-wrap">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 16C1 17.9698 1.38799 19.9204 2.14181 21.7403C2.89563 23.5601 4.00052 25.2137 5.3934 26.6066C6.78628 27.9995 8.43986 29.1044 10.2597 29.8582C12.0796 30.612 14.0302 31 16 31C17.9698 31 19.9204 30.612 21.7403 29.8582C23.5601 29.1044 25.2137 27.9995 26.6066 26.6066C27.9995 25.2137 29.1044 23.5601 29.8582 21.7403C30.612 19.9204 31 17.9698 31 16C31 12.0218 29.4196 8.20644 26.6066 5.3934C23.7936 2.58035 19.9782 1 16 1C12.0218 1 8.20644 2.58035 5.3934 5.3934C2.58035 8.20644 1 12.0218 1 16Z" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 7.66663V16L21 21" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {contactHours}
              </li>
            </ul>
          </div>
          <div className="form-main-ryt">
            <form className="contact-from-main" onSubmit={handleSubmit}>
              <div className="form-group">
                <img src="/images/user.svg" alt="icon" />
                <input 
                  type="text" 
                  name="name"
                  placeholder="Name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <img src="/images/email.svg" alt="icon" />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email address" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <img src="/images/edit.svg" alt="icon" />
                <textarea 
                  name="message"
                  placeholder="How can we help you?" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              {submitMessage && (
                <div style={{
                  padding: '10px 14px',
                  borderRadius: '6px',
                  marginBottom: '12px',
                  fontSize: '14px',
                  fontWeight: '500',
                  background: submitMessage.includes('error') ? '#fef2f2' : '#ecfdf5',
                  color: submitMessage.includes('error') ? '#7f1d1d' : '#065f46',
                  borderLeft: `4px solid ${submitMessage.includes('error') ? '#ef4444' : '#22c55e'}`
                }}>
                  {submitMessage}
                </div>
              )}

              <div className="form-group-btn">
                <button type="submit" className="awesome-btn" disabled={isSubmitting}>
                  <span className="btn-text">{isSubmitting ? 'Submitting...' : 'Submit'}</span>
                  <span className="btn-icon">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.74932 11.6217L11.3559 1.0151M11.3559 1.0151L3.13581 0.749937M11.3559 1.0151L11.6211 9.23522" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
    <section className="site-map-col define_float">
      <div className="map-col">
    
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106934.33699765484!2d-85.7821470093425!3d38.244377329082674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88690b1ab35bd511%3A0xd4d3b4282071fd32!2sLouisville%2C%20KY%2C%20USA!5e0!3m2!1sen!2sin!4v1773668915737!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>      </div>
    </section>
      </>

  );
}

export default Contact;
