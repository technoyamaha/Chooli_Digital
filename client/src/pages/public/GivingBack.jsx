import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

const GivingBack = () => {
  const { setBannerTitle } = useOutletContext();
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPageData();
  }, []);

  useEffect(() => {
    if (pageData) {
      const bannerSection = pageData.find(s => s.section_key === 'page_banner');
      const pageTitle = getFieldValue(bannerSection, 'page_title') || 'Giving Back';
      if (setBannerTitle) setBannerTitle(pageTitle);
    }
  }, [pageData, setBannerTitle]);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/services/giving-back');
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

  const getImageUrl = (imageValue) => {
    if (!imageValue || imageValue.trim() === '') return getAssetPath('/images/about_banner.png');
    if (imageValue.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${baseUrl}${imageValue}`;
    }
    return imageValue;
  };

  const stripOuterPTag = (html) => {
    if (!html) return '';
    return html.replace(/^<p>(.*)<\/p>$/s, '$1').trim();
  };

  if (loading) return <Loading />;

  // If no API data, show default content
  const section2 = pageData?.find(s => s.section_key === 'section_2');
  const section3 = pageData?.find(s => s.section_key === 'section_3');
  const section4 = pageData?.find(s => s.section_key === 'section_4');
  const section5 = pageData?.find(s => s.section_key === 'section_5');

  return (
    <>
      <SEO
        title="Giving Back | Chooli Digital Marketing"
        description="Chooli Digital Marketing gives back to the community"
      />

      {/* Section 2 - Page Title */}
      {/* {section2 ? ( */}
        {/* <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section2, 'page_title') }} />
            </div>
          </div>
        </section> */}
      {/* ) : ( */}
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <h2>Giving <span style={{ color: 'rgb(240, 112, 39)' }}>Back</span> to the Community</h2>
            </div>
          </div>
        </section>
      {/* )} */}

      {/* Section 3 - Content with Image */}
      
        <section className="bussiness-block define_float ppc-digital-section">
         
        </section>

      {/* Section 4 - Cards */}
        <section className="bussiness-block define_float ppc-strategy-section bg-grey">
         
        </section>

      {/* Section 5 - CTA */}
        <section className="bussiness-block define_float rank-higher-section">
         
        </section>
    </>
  );
};

export default GivingBack;
