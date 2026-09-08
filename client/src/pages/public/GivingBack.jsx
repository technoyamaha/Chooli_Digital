import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';
import { useInitialData } from '../../context/InitialDataContext';

const GivingBack = () => {
  const initialData = useInitialData();
  const initialGivingBack = initialData.route?.type === 'giving-back' ? initialData.route : null;
  const { setBannerTitle } = useOutletContext();
  const [pageData, setPageData] = useState(initialGivingBack?.pageData || null);
  const [loading, setLoading] = useState(!initialGivingBack);

  useEffect(() => {
    if (initialGivingBack) return;
    fetchPageData();
  }, [initialGivingBack]);

  useEffect(() => {
    if (pageData) {
      const heroSection = pageData.find(s => s.section_key === 'giving_back_hero_section');
      const pageTitle = getFieldValue(heroSection, 'page_title') || 'Giving Back';
      if (setBannerTitle) setBannerTitle(pageTitle);
    }
  }, [pageData, setBannerTitle]);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/giving-back-page');
      setPageData(response.data.data);
    } catch (err) {
      console.error('Error fetching giving back page data:', err);
      setPageData([]);
    } finally {
      setLoading(false);
    }
  };

  const getFieldValue = (section, fieldKey) => {
    if (!section || !section.fields) return '';
    const field = section.fields.find(f => f.field_key === fieldKey);
    return field ? field.field_value : '';
  };

  const hasValue = (value) => {
    if (!value) return false;
    return String(value)
      .replace(/<p><br><\/p>/g, '')
      .replace(/<br\s*\/?>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/<[^>]*>/g, '')
      .trim().length > 0;
  };

  const getImageUrl = (imageValue) => {
    if (!imageValue || imageValue.trim() === '') return getAssetPath('/images/about_banner.png');
    if (imageValue.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${baseUrl}${imageValue}`;
    }
    return imageValue;
  };

  if (loading) return <Loading />;

  const heroSection = pageData?.find(s => s.section_key === 'giving_back_hero_section');
  const whySection = pageData?.find(s => s.section_key === 'giving_back_why_section');
  const believeSection = pageData?.find(s => s.section_key === 'giving_back_believe_section');
  const howItWorksSection = pageData?.find(s => s.section_key === 'giving_back_how_it_works_section');
  const ctaSection = pageData?.find(s => s.section_key === 'giving_back_cta_section');

  const pageTitle = getFieldValue(heroSection, 'page_title');
  const sectionImage = getImageUrl(getFieldValue(whySection, 'section_image'));
  const whyTitle = getFieldValue(whySection, 'section_title');
  const whyDesc = getFieldValue(whySection, 'section_description');
  const believeTitle = getFieldValue(believeSection, 'section_title');
  const believeDesc = getFieldValue(believeSection, 'section_description');
  const howTitle = getFieldValue(howItWorksSection, 'section_title');
  const card1Title = getFieldValue(howItWorksSection, 'card_1_title');
  const card1Desc = getFieldValue(howItWorksSection, 'card_1_description');
  const card2Title = getFieldValue(howItWorksSection, 'card_2_title');
  const card2Desc = getFieldValue(howItWorksSection, 'card_2_description');
  const card3Title = getFieldValue(howItWorksSection, 'card_3_title');
  const card3Desc = getFieldValue(howItWorksSection, 'card_3_description');
  const ctaTitle = getFieldValue(ctaSection, 'section_title');
  const ctaDesc = getFieldValue(ctaSection, 'section_description');
  const ctaBtnText = getFieldValue(ctaSection, 'button_text') || 'Get Started';
  const ctaBtnUrl = getFieldValue(ctaSection, 'button_url') || '/contact';

  return (
    <>
      <SEO title="Giving Back | Chooli Digital Marketing" description="Chooli Digital Marketing gives back to the community" />

      {/* Section 1 & 2 */}
      <section className="bussiness-block define_float ppc-digital-section giving-back-section">
        <div className="container">
          {hasValue(pageTitle) && (
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: pageTitle }} />
            </div>
          )}
        </div>
        <div className="botm-aset-col">
          <img src="/images/graphic-ast-ryt.webp" alt="img" />
        </div>
        <div className="container">
          <div className="business-inner-grid ppc-inner-grid giving-bck-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={sectionImage} alt="icon" />
            </div>
            <div className="ryt-content-td">
              {hasValue(whyTitle) && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: whyTitle }} />
              )}
              {hasValue(whyDesc) && (
                <div className="disp-blk">
                  <div className="disc" dangerouslySetInnerHTML={{ __html: whyDesc }} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 - What We Believe */}
      <section className="bussiness-block define_float commitment-section bg-grey what-be-belive-section">
        <div className="container">
          {hasValue(believeTitle) && (
            <div className="heading-wrapper">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: believeTitle }} />
            </div>
          )}
          {hasValue(believeDesc) && (
            <div className="bottom-content-td">
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: believeDesc }} />
            </div>
          )}
        </div>
      </section>

      {/* Section 4 - How It Works */}
      <section className="bussiness-block define_float ppc-strategy-section ppc-campaigns-offer-section how-itworks-section">
        <div className="container">
          {hasValue(howTitle) && (
            <div className="heading-wrapper text-center heading-container-sm test">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: howTitle }} />
            </div>
          )}
          <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box how-itworks-box">
            <div className="ppc-campaigns-offer-left">
              <div className="why-choose-ppc-box white-box">
                {hasValue(card1Title) && <div dangerouslySetInnerHTML={{ __html: card1Title }} />}
                {hasValue(card1Desc) && <div className="disc" dangerouslySetInnerHTML={{ __html: card1Desc }} />}
              </div>
            </div>
            <div className="ppc-campaigns-offer-right">
              <div className="why-choose-ppc-box white-box">
                {hasValue(card2Title) && <div dangerouslySetInnerHTML={{ __html: card2Title }} />}
                {hasValue(card2Desc) && <div className="disc" dangerouslySetInnerHTML={{ __html: card2Desc }} />}
              </div>
              <div className="why-choose-ppc-box white-box">
                {hasValue(card3Title) && <div dangerouslySetInnerHTML={{ __html: card3Title }} />}
                {hasValue(card3Desc) && <div className="disc" dangerouslySetInnerHTML={{ __html: card3Desc }} />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 - CTA */}
      <section className="bussiness-block define_float rank-higher-section ready-to-work-sec giving-back-bottom-joinus-sec">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              {hasValue(ctaTitle) && (
                <div className="rank-higher-heading-blk rank-block">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: ctaTitle }} />
                </div>
              )}
              {hasValue(ctaDesc) && (
                <div className="rank-higher-content rank-block">
                  <div className="disc" dangerouslySetInnerHTML={{ __html: ctaDesc }} />
                </div>
              )}
            </div>
            <div className="main-btn-all more-news-btn">
              <a className="awesome-btn grey-border" href={ctaBtnUrl}>
                <span className="btn-text">{ctaBtnText}</span>
                <span className="btn-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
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

export default GivingBack;
