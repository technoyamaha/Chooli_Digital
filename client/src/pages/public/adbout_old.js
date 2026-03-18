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

  const getSection = (sectionKey) => aboutData?.find(s => s.section_key === sectionKey);

  const getFieldValue = (section, fieldKey) => {
    const field = section?.fields?.find(f => f.field_key === fieldKey);
    return field?.field_value || '';
  };

  const getImageUrl = (imageValue, fallback) => {
    if (!imageValue || imageValue.startsWith('blob:')) return fallback;
    if (imageValue.startsWith('/uploads/')) {
      return `${import.meta.env.VITE_API_URL.replace('/api', '')}${imageValue}`;
    }
    return imageValue;
  };

  if (loading) return <Loading />;

  const heroSection = getSection('about_hero_section');
  const introSection = getSection('about_message_bigfoot_section');
  const nerdsSection = getSection('about_nerds_behind_legend_section');
  const whyChooliSection = getSection('about_why_chooli_exists_section');
  const whatWeDoSection = getSection('about_what_we_actually_do_section');
  const whyBusinessesSection = getSection('about_why_businesses_work_with_chooli_section');
  const differentKindSection = getSection('about_different_kind_of_agency_section');
  const readyToWorkSection = getSection('about_ready_to_work_with_legend_section');

  return (
    <>
      {/* 1) When Marketing Got This Bad... */}
      <section className="bussiness-block define_float about-really-section">
        <div className="container">
          <div className="heading-wrapper">
            <div className="sub-h2" dangerouslySetInnerHTML={{
              __html: getFieldValue(heroSection, 'about_title') || '<span class="orange"> We</span> Really <span class="orange">Are</span>'
            }} />
          </div>
        </div>
        <div className="botm-aset-col">
          <img src="images/chooli/graphic-ast-ryt.png" alt="img" />
        </div>

        {/* 2) A Message From Bigfoot */}
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(introSection, 'section_image'), '/images/chooli/really-sec-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2" dangerouslySetInnerHTML={{
                __html: getFieldValue(introSection, 'section_title') || '<h2>A Message From <span class="orange">Bigfoot</span></h2>'
              }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{
                __html: getFieldValue(introSection, 'description_1') || ''
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* 3) Why Chooli Exists */}
      <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <div className="sub-h2" dangerouslySetInnerHTML={{
              __html: getFieldValue(whyChooliSection, 'section_title') || '<h2>Why Chooli <span style="color: rgb(240, 112, 39)"> Exists</span></h2>'
            }} />
            <div className="disp-blk disc" dangerouslySetInnerHTML={{
              __html: getFieldValue(whyChooliSection, 'intro_description') || ''
            }} />
          </div>
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid nerds-behide-the-inner">
            <div className="left-content-td">
              <div className="image-wrapper">
                <img src={getImageUrl(getFieldValue(whyChooliSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
              </div>
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk disc" dangerouslySetInnerHTML={{
                __html: getFieldValue(whyChooliSection, 'bottom_description_1') || ''
              }} />
              <div className="disp-blk">
                <div className="white-box">
                  <p className="disc">{getFieldValue(whyChooliSection, 'bullet_box_title') || ''}</p>
                  <div dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooliSection, 'bullet_points') || '' }} />
                </div>
              </div>
              <div className="disp-blk disc" dangerouslySetInnerHTML={{
                __html: getFieldValue(whyChooliSection, 'bottom_description_2') || ''
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* 4) The Nerds Behind the Legend */}
      <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section nerds-behind-the-legend">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <div className="sub-h2" dangerouslySetInnerHTML={{
              __html: getFieldValue(nerdsSection, 'section_title') || '<h2>The Nerds Behind <span style="color: rgb(240, 112, 39)"> the Legend</span></h2>'
            }} />
            <div className="disp-blk disc">
              <p>{getFieldValue(nerdsSection, 'section_subtitle') || ''}</p>
              <div dangerouslySetInnerHTML={{ __html: getFieldValue(nerdsSection, 'intro_description') || '' }} />
            </div>
          </div>
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
            <div className="ryt-content-td">
              <div className="disp-blk">
                <div className="white-box">
                  <p className="disc">{getFieldValue(nerdsSection, 'bullet_box_title') || ''}</p>
                  <div dangerouslySetInnerHTML={{ __html: getFieldValue(nerdsSection, 'bullet_points') || '' }} />
                </div>
              </div>
              <div className="disp-blk disc" dangerouslySetInnerHTML={{
                __html: getFieldValue(nerdsSection, 'bottom_description_1') || ''
              }} />
            </div>
            <div className="left-content-td">
              <div className="image-wrapper">
                <img src={getImageUrl(getFieldValue(nerdsSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5) What We Actually Do */}
      <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey what-we-do-actully-section">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <div className="sub-h2" dangerouslySetInnerHTML={{
              __html: getFieldValue(whatWeDoSection, 'section_title') || '<h2>What We <span style="color: rgb(240, 112, 39)"> Actually Do</span></h2>'
            }} />
            <div className="disc" dangerouslySetInnerHTML={{
              __html: getFieldValue(whatWeDoSection, 'section_description') || ''
            }} />
          </div>
          <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper what-we-do-inner">
            <div className="why-choose-ppc-box white-box disc">
              <div dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_1_title') || '<h4>Search Engine Optimization (SEO)</h4>' }} />
              <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_1_description') || '' }} />
            </div>
            <div className="why-choose-ppc-box white-box disc">
              <div dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_2_title') || '<h4>Paid Advertising (Google &amp; Social Ads)</h4>' }} />
              <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_2_description') || '' }} />
            </div>
            <div className="why-choose-ppc-box white-box disc">
              <div dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_3_title') || '<h4>Website Development</h4>' }} />
              <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_3_description') || '' }} />
            </div>
            <div className="why-choose-ppc-box white-box disc">
              <div dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_4_title') || '<h4>Local Search Optimization</h4>' }} />
              <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whatWeDoSection, 'card_4_description') || '' }} />
            </div>
          </div>
          <div className="disp-blk disc buttom-what-we-do-content" dangerouslySetInnerHTML={{
            __html: getFieldValue(whatWeDoSection, 'bottom_description') || ''
          }} />
        </div>
      </section>

      {/* 6) Why Businesses Work With Chooli */}
      <section className="bussiness-block define_float ppc-campaigns-section why-work-with-chooli-section">
        <div className="container">
          <div className="business-inner-grid ppc-campaigns-grid reverse-grid inner-chooli-with-work">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(whyBusinessesSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2" dangerouslySetInnerHTML={{
                __html: getFieldValue(whyBusinessesSection, 'section_title') || '<h2>Why Businesses <span style="color: rgb(240, 112, 39)"> Work With Chooli</span></h2>'
              }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{
                __html: getFieldValue(whyBusinessesSection, 'description_1') || ''
              }} />
              <div className="disp-blk disc">
                <div className="white-box disc">
                  <p className="disc">{getFieldValue(whyBusinessesSection, 'bullet_box_title') || ''}</p>
                  <div class="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whyBusinessesSection, 'bullet_points') || '' }} />
                </div>
              </div>
              <div className="disp-blk disc" dangerouslySetInnerHTML={{
                __html: getFieldValue(whyBusinessesSection, 'bottom_description') || ''
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* 7) A Different Kind of Agency */}
      <section className="bussiness-block define_float commitment-section bg-grey what-be-belive-section diffrent-kind-agency-section">
        <div className="container">
          <div className="heading-wrapper">
            <div className="sub-h2" dangerouslySetInnerHTML={{
              __html: getFieldValue(differentKindSection, 'section_title') || '<h2>A Different Kind of <span style="color: rgb(240, 112, 39)"> Agency</span></h2>'
            }} />
          </div>
          <div className="bottom-content-td">
            <div className="disp-blk disc" dangerouslySetInnerHTML={{
              __html: getFieldValue(differentKindSection, 'description_1') || ''
            }} />
          </div>
        </div>
      </section>

      {/* 8) Ready to Work With a Legend? */}
      <section className="bussiness-block define_float ppc-digital-section giving-back-section">
        <div className="container">
          <div className="business-inner-grid ppc-inner-grid giving-bck-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(readyToWorkSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2" dangerouslySetInnerHTML={{
                __html: getFieldValue(readyToWorkSection, 'section_title') || '<h2>Ready to Work <span style="color: rgb(240, 112, 39)"> With a Legend?</span></h2>'
              }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{
                __html: getFieldValue(readyToWorkSection, 'description_1') || ''
              }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
