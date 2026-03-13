import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';

function About() {
  const { setBannerTitle } = useOutletContext();
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/about-page');
      setAboutData(response.data.data);
      
      // Set banner title from API
      const bannerSection = response.data.data?.find(s => s.section_key === 'about_page_banner');
      const pageTitle = bannerSection?.fields?.find(f => f.field_key === 'page_title')?.field_value;
      if (setBannerTitle && pageTitle) {
        setBannerTitle(pageTitle);
      }
    } catch (err) {
      console.error('Error fetching about data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Helper to get section by key
  const getSection = (sectionKey) => {
    return aboutData?.find(section => section.section_key === sectionKey);
  };

  // Helper to get field value
  const getFieldValue = (section, fieldKey) => {
    const field = section?.fields?.find(f => f.field_key === fieldKey);
    return field?.field_value || '';
  };

  // Helper to get image URL
  const getImageUrl = (imageValue, fallbackImage) => {
    if (!imageValue || imageValue.startsWith('blob:')) {
      return fallbackImage;
    }
    if (imageValue.startsWith('/uploads/')) {
      return `${import.meta.env.VITE_API_URL.replace('/api', '')}${imageValue}`;
    }
    return imageValue;
  };

  if (loading) {
    return <Loading />;
  }

  // Get all sections
  const heroSection = getSection('about_hero_section');
  const introSection = getSection('about_intro_section');
  const commitmentSection = getSection('about_commitment_section');
  const founderSection = getSection('about_founder_section');

  return (
    <>
      {/* We Really Are Section */}
      <section className="bussiness-block define_float about-really-section">
        <div className="container">
          <div className="heading-wrapper">
            <div className="sub-h2" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(heroSection, 'about_title') || '<span class="orange"> We</span> Really <span class="orange">Are</span>' 
            }} />
            <div className="disc" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(heroSection, 'about_description') || '<p>Chooli is a Native American word for Mountain.</p>' 
            }} />
          </div>
        </div>
        <div className="botm-aset-col">
          <img src="images/chooli/graphic-ast-ryt.png" alt="img" />
        </div>
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(introSection, 'section_image'), '/images/chooli/really-sec-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(introSection, 'section_title') || '<span class="orange"> Shout It</span> From The Mountain <span class="orange">Top</span>' 
              }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(introSection, 'section_description') || '<p>At Chooli Digital Marketing, we\'re more than just a Louisville digital marketing agency.</p>' 
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* Our Focus & Commitment Section */}
      <section className="bussiness-block define_float commitment-section bg-grey">
        <div className="container">
          <div className="heading-wrapper">
            <div className="sub-h2" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(commitmentSection, 'section_title') || '<span class="orange"> Our Focus</span> & Commitment to You' 
            }} />
          </div>
        </div>

        <div className="container">
          <div className="business-inner-grid commitment-inner-grid">
            <div className="left-content-td">
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(commitmentSection, 'left_description') || '<p>We specialize in the core digital marketing services.</p>' 
              }} />
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(commitmentSection, 'right_description') || '<p>Transparency is at the heart of everything we do.</p>' 
              }} />
            </div>
            <div className="bottom-content-td">
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(commitmentSection, 'bottom_description') || '<p class="text-center">And we don\'t just work for you—we work with you.</p>' 
              }} />
            </div>
          </div>
          <div className="commitment-box-wrapper">
            <div className="commitment-box">
              <h3 className="orange" dangerouslySetInnerHTML={{ __html: getFieldValue(commitmentSection, 'card_1_title') || 'Personalized Expertise' }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(commitmentSection, 'card_1_description') || '<p class="disc">We take the time to understand your unique business needs.</p>' 
              }} />
            </div>
            <div className="commitment-box">
              <h3 className="orange" dangerouslySetInnerHTML={{ __html: getFieldValue(commitmentSection, 'card_2_title') || 'Global Knowledge, Local Impact' }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(commitmentSection, 'card_2_description') || '<p class="disc">With every member of our team having global SEO experience.</p>' 
              }} />
            </div>
            <div className="commitment-box">
              <h3 className="orange" dangerouslySetInnerHTML={{ __html: getFieldValue(commitmentSection, 'card_3_title') || 'Giving Back' }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(commitmentSection, 'card_3_description') || '<p class="disc">10% of every monthly retainer is donated.</p>' 
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="bussiness-block define_float founder-section">
        <div className="container">
          <div className="business-inner-grid reverse-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(founderSection, 'section_image'), '/images/chooli/founder-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(founderSection, 'section_title') || 'A little about our <span class="orange">Founder, Kie</span>' 
              }} />
              <div className="disp-blk disc">
                <p className="disc"><span className="black bold-text">{getFieldValue(founderSection, 'section_subtitle') || 'The wizard behind the curtain'}</span></p>
                <div dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(founderSection, 'intro_description') || '<p class="disc">To keep things short and sweet, hi I\'m Kie (like pie but with a K).</p>' 
                }} />
              </div>
              <ul className="disp-list-blk">
                <li className="disc" dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(founderSection, 'point_left') || '<span class="black">1)</span> spending money on digital marketing without understanding what was actually being done, or' 
                }} />
                <li className="disc" dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(founderSection, 'point_right') || '<span class="black">2)</span> paying far too much for the quality, or amount of services, they were receiving.' 
                }} />
              </ul>
            </div>
          </div>
          <div className="business-inner-grid commitment-inner-grid">
            <div className="left-content-td">
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(founderSection, 'left_bottom_description') || '<p class="disc">This frustration, combined with my desire to make a real difference in local communities, led to the creation of Chooli.</p>' 
              }} />
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(founderSection, 'right_bottom_description') || '<p class="disc">While my time is largely dedicated to work, family, and coaching cross country for local youth.</p>' 
              }} />
            </div>
            <div className="bottom-content-td text-center">
              <div className="disp-blk disc">
                <div dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(founderSection, 'bottom_center_description') || '<p class="disc text-center">That\'s why at Chooli, our first priority is giving back and helping others.</p>' 
                }} />
                <div dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(founderSection, 'final_description') || '<p class="disc text-center">That already got more wordy than I wanted so let\'s connect!</p>' 
                }} />
                <div className="main-btn-all more-news-btn">
                  <a className="awesome-btn grey-border" href={getFieldValue(founderSection, 'button_url') || '/contact'}>
                    <span className="btn-text">{getFieldValue(founderSection, 'button_text') || "Let's Connect!"}</span>
                    <span className="btn-icon">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
