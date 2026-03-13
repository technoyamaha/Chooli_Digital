import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

const PPCPage = () => {
  const { setBannerTitle } = useOutletContext();
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPageData();
  }, []);

  useEffect(() => {
    if (pageData) {
      const bannerSection = pageData.find(s => s.section_key === 'page_banner');
      const bannerTitle = getFieldValue(bannerSection, 'page_title');
      
      if (setBannerTitle) setBannerTitle(bannerTitle);
    }
  }, [pageData, setBannerTitle]);


  useEffect(() => {
  document.body.classList.add('ppc-page');

  return () => {
    document.body.classList.remove('ppc-page');
  };
}, []);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/services/pay-per-click');
      setPageData(response.data.data);
    } catch (err) {
      console.error('Error fetching PPC page data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getFieldValue = (section, fieldKey) => {
    if (!section || !section.fields) return '';
    const field = section.fields.find(f => f.field_key === fieldKey);
    return field ? field.field_value : '';
  };

  // Helper to get image URL
  const getImageUrl = (imageValue) => {
    if (!imageValue || imageValue.trim() === '') return getAssetPath('/images/seo-service-img.png');
    if (imageValue.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${baseUrl}${imageValue}`;
    }
    return imageValue;
  };

  if (loading) return <Loading />;
  if (!pageData) return null;

  const section2 = pageData.find(s => s.section_key === 'section_2');
  const section3 = pageData.find(s => s.section_key === 'section_3');

  return (
    <>
      <SEO 
        title="Pay-Per-Click Services | Chooli Digital Marketing"
        description="Expert PPC campaign management that drives results"
      />

      {/* Section 2 - Page Title */}
      {section2 && (
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section2, 'page_title') }} />
            </div>
          </div>
          <div className="botm-aset-col">
            <img src={getAssetPath('/images/graphic-ast-ryt.png')} alt="img" />
          </div>
        </section>
      )}

      {/* Section 3 - Content with Image */}
      {section3 && (
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="business-inner-grid ppc-inner-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getImageUrl(getFieldValue(section3, 'section_image'))} alt="PPC Services" />
              </div>
              <div className="ryt-content-td">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section3, 'section_title') }} />
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section3, 'section_description') }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default PPCPage;
