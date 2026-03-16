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
<section className="bussiness-block define_float ppc-digital-section giving-back-section ">
    <div className="container">
        <div className="heading-wrapper text-center">
            <div className="sub-h2">
               <h2>
                <span style={{ color: "rgb(240, 112, 39)" }}>
                  Giving Back </span> To The Community
              </h2>
            </div>
        </div>
    </div>
    <div className="botm-aset-col">
      <img src="/chooli/images/graphic-ast-ryt.png" alt="img" /></div>
      <div className="container">
        <div className="business-inner-grid ppc-inner-grid giving-bck-inner-grid">
            <div className="left-img-col-td image-wrapper">
             <img src="https://purposeful-yellow-python.147-79-68-79.cpanel.site/backend/uploads/seo-service-img-1773413946302-531649044.png" alt="icon" />
              
            </div>
            <div className="ryt-content-td">
                <div className="sub-h2">
                  <h2> Why We Do  <span style={{ color: "rgb(240, 112, 39)" }}> What We Do
                    </span> 
                </h2>
                </div>
                <div className="disp-blk">
                    <p className="disc">
                       Doing Digital Marketing in Louisville Differently to Help Everyone Else To Help Create The Kind Of World We Want To Live In
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>
      {/* )} */}

      {/* Section 3 - Content with Image */}
      <section className="bussiness-block define_float commitment-section bg-grey what-be-belive-section ">
        <div className="container">
            <div className="heading-wrapper">
                <div className="sub-h2">
                  <h2>
                  <span style={{ color: "rgb(240, 112, 39)" }}>
                    What We </span> Believe
                </h2>
                </div>
            </div>
              <div className="bottom-content-td">
                <div className="disp-blk disc">
                    <p>At Chooli Digital Marketing, we believe success goes beyond business growth—it’s about making a meaningful impact on the community. That’s why we proudly give back to the causes that matter to you. Our mission isn’t just to help you reach your goals, but to extend support to those in need within your community.</p>
                    <p>By partnering with nonprofits nationwide, we aim to uplift local organizations, ensuring we contribute to the well-being of others alongside your success.</p>
                </div>
            </div>
        </div>
</section>


      {/* Section 4 - Cards */}

<section class="bussiness-block define_float ppc-strategy-section ppc-campaigns-offer-section how-itworks-section">
    <div class="container">
        <div class="heading-wrapper text-center heading-container-sm">
            <div class="sub-h2">
              <h2>How It 
                  <span style={{ color: "rgb(240, 112, 39)" }}> Works </span> 
                </h2>
            </div>
        </div>
        <div class="why-choose-ppc-box-wrapper ppc-campaigns-offer-box how-itworks-box">
            <div class="ppc-campaigns-offer-left">
                <div class="why-choose-ppc-box white-box">
                    <h4>What you should know before we start</h4>
                    <div class="disc">
                        <p>For every client we work with, we commit to donating 10% of your monthly retainer to a local non-profit of your choice. Whether it's supporting education, healthcare, environmental efforts, or any other cause close to your heart, we're here to help make a difference.</p>
                    </div>
                </div>
            </div>
            <div class="ppc-campaigns-offer-right">
                <div class="why-choose-ppc-box white-box">
                    <h4>Why we give back</h4>
                    <div class="disc">
                        <p>As a business grounded in values of transparency and community, we see giving back as an essential part of our mission. We strive not only to deliver outstanding SEO, PPC, and web development services but also to contribute to the greater good.</p>
                    </div>
                </div>
                <div class="why-choose-ppc-box white-box">
                    <h4>Your choice, your impact</h4>
                    <div class="disc">
                        <p>When you partner with Chooli Digital Marketing, you're not only investing in your business’s success—you're also investing in the future of your community. By selecting a non-profit that aligns with your values, you can help support vital programs and initiatives that create lasting change.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>


 {/* Section 5 - Rank */}
<section class="bussiness-block define_float rank-higher-section">
    <div class="container">
        <div class="rank-higher-wrapper">
            <div class="rank-higher-inner-content">
                <div class="rank-higher-heading-blk rank-block">
                    <div class="sub-h2">
                        <h2>Join Us in Making a Difference</h2>
                    </div>
                </div>
                <div class="rank-higher-content rank-block">
                    <p class="disc">
                       Together, we can grow your business and give back to the causes that matter. Let’s build something bigger—both for your brand and for the world around us.
                    </p>
                </div>
            </div>
            <div class="main-btn-all more-news-btn">
              <a class="awesome-btn grey-border" href="contact">
                <span class="btn-text">Get Started</span>
                <span class="btn-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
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
