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
  const introSection = getSection('about_message_bigfoot_section');
  const about_why_chooli_exists_section = getSection('about_why_chooli_exists_section');
  const about_nerds_behind_legend_section = getSection('about_nerds_behind_legend_section');
  const founderSection = getSection('about_founder_section');
  const about_what_we_actually_do_section = getSection('about_what_we_actually_do_section');
  const about_why_businesses_work_with_chooli_section = getSection('about_why_businesses_work_with_chooli_section');
  const about_different_kind_of_agency_section = getSection('about_different_kind_of_agency_section');
  const about_ready_to_work_with_legend_section = getSection('about_ready_to_work_with_legend_section');
  return (
    <>
      {/* We Really Are Section */}
      <section className="bussiness-block define_float about-really-section">
        <div className="container">
          <div className="heading-wrapper">
            <div className="sub-h2" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(heroSection, 'about_title') || '<span class="orange"> We</span> Really <span class="orange">Are</span>' 
            }} />
            {/* <div className="disc" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(heroSection, 'about_description') || '<p>Chooli is a Native American word for Mountain.</p>' 
            }} /> */}
          </div>
        </div>
        <div className="botm-aset-col">
          <img src="images/graphic-ast-ryt.webp" alt="img" />
        </div>
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(introSection, 'section_image'), '/images/bigfootimg.jpg')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(introSection, 'section_title') || ' A Message From <span class="orange">Bigfoot</span>' 
              }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(introSection, 'description_1') || '<p>At Chooli Digital Marketing, we\'re more than just a Louisville digital marketing agency.</p>' 
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* Why Chooli Exists Section */}

    <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists">
        <div className="container">
        <div class="heading-wrapper text-center heading-container-sm">
               <div className="sub-h2" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'section_title') || ' <h2>Why Chooli <span style={{ color: "rgb(240, 112, 39)" }}> Exists</span></h2>' 
              }} />
          {/* <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'section_subtitle') || '<p>The marketing industry has a serious problem. </p><p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach… but when you ask about leads, traffic, or real revenue, things suddenly get vague.</p><p>At Chooli, we believe marketing should be measurable, transparent, and accountable.</p>' 
              }} /> */}
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'intro_description_1') || '<p>The marketing industry has a serious problem. </p><p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach… but when you ask about leads, traffic, or real revenue, things suddenly get vague.</p><p>At Chooli, we believe marketing should be measurable, transparent, and accountable.</p>' 
              }} />
              {/* <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'intro_description_2') || '<p>The marketing industry has a serious problem. </p><p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach… but when you ask about leads, traffic, or real revenue, things suddenly get vague.</p><p>At Chooli, we believe marketing should be measurable, transparent, and accountable.</p>' 
              }} /> */}
        </div>
        <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid nerds-behide-the-inner">
            <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(about_why_chooli_exists_section, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
                </div>
            </div>
            <div className="ryt-content-td">
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'right_description_1') || '<p>If something isn’t driving traffic, generating leads, or growing your business, then it’s not working.</p>' 
              }} />
                  {/* <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'right_description_2') || '<p>It’s that simple.</p>' 
              }} /> */}
                <div className="disp-blk">
                    <div className="white-box">
                      <div class="disc"  >
                <p dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'bullet_box_title') || '<p className="disc">That’s why we focus on strategies that can actually be tracked and improved over time:    </p>' 
              }}></p>
              </div>
                    <div class="disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'bullet_points') 
              }}/>
                      
                        
                    </div>
                </div>
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_chooli_exists_section, 'bottom_description_1') 
              }}/>
            </div>
        </div>
    </div>
     
</section>      



{/* The Nerds Behind the Legend Section */}

<section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section nerds-behind-the-legend">
     <div className="container">
        <div class="heading-wrapper text-center heading-container-sm">
          <div className="sub-h2" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_nerds_behind_legend_section, 'section_title') 
              }}/>
          <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_nerds_behind_legend_section, 'section_subtitle') 
              }}/>
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_nerds_behind_legend_section, 'intro_description') 
              }}/>
        </div>
        <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="ryt-content-td">
                <div className="disp-blk">
                    <div className="white-box">
                      <div className="disc">
                        <p dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_nerds_behind_legend_section, 'bullet_box_title') || '<p className="disc">That’s why we focus on strategies that can actually be tracked and improved over time:    </p>' 
              }}></p>
                        </div>
                     <div className="disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_nerds_behind_legend_section, 'bullet_points') 
                      }}/>
                    </div>
                </div>
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_nerds_behind_legend_section, 'bottom_description_1') 
                      }}/> 
            </div>
            <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(about_nerds_behind_legend_section, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
                </div>
            </div>

        </div>
    </div>
</section>      


{/* What We Actually Do */}

<section class="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey what-we-do-actully-section">
    <div class="container">
        <div class="heading-wrapper text-center heading-container-sm">
            <div class="sub-h2" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'section_title') 
                      }}/>
            <div class="disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'section_subtitle') 
                      }}/>
        </div>
        <div class="why-choose-ppc-box-wrapper web-development-services-box-wrapper what-we-do-inner">
            <div class="why-choose-ppc-box white-box">
              <div dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_1_title') 
                      }}/>
                <div class="disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_1_description') 
                      }}/>
            </div>
            <div class="why-choose-ppc-box white-box">
                <div dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_2_title') 
                      }}/>
                <div class="disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_2_description') 
                      }}/>
            </div>
            <div class="why-choose-ppc-box white-box">
                <div dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_3_title') 
                      }}/>
                <div class="disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_3_description') 
                      }}/>
            </div>
            <div class="why-choose-ppc-box white-box">
                <div dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_4_title') 
                      }}/>
                <div class="disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'card_4_description') 
                      }}/>
            </div>
        </div>
        <div className="disp-blk disc buttom-what-we-do-content" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_what_we_actually_do_section, 'bottom_description') 
                      }}/>
    </div>
    
</section>

{/* Why Businesses Work With Chooli */}

<section className="bussiness-block define_float ppc-campaigns-section why-work-with-chooli-section">
  <div className="container">
        <div className="business-inner-grid ppc-campaigns-grid reverse-grid inner-chooli-with-work">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(about_why_businesses_work_with_chooli_section, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
                 <div className="sub-h2" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_why_businesses_work_with_chooli_section, 'section_title') 
                      }}/>
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_why_businesses_work_with_chooli_section, 'description_1') 
                      }}/>
                <div className="disp-blk disc">
                  <div className="white-box">
                    <div className="disc" >
                         <p dangerouslySetInnerHTML={{ 
                __html: getFieldValue(about_why_businesses_work_with_chooli_section, 'bullet_box_title') || '<p className="disc">That’s why we focus on strategies that can actually be tracked and improved over time:    </p>' 
              }}></p>
                        </div>
                       <div className="disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_why_businesses_work_with_chooli_section, 'bullet_points') 
                      }}/>
                  
                    </div>
                </div>
                <div class="disp-blk disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_why_businesses_work_with_chooli_section, 'bottom_description') 
                      }}/>
                      </div>
        </div>
    </div>
</section>


{/* A Different Kind of Agency */}

      
  <section class="bussiness-block define_float commitment-section bg-grey what-be-belive-section diffrent-kind-agency-section ">
    <div class="container">
        <div class="heading-wrapper">
            <div class="sub-h2"dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_different_kind_of_agency_section, 'section_title') 
                      }}/>
        </div>
        <div class="bottom-content-td">
            <div class="disp-blk disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_different_kind_of_agency_section, 'description_1') 
                      }}/>
                
        </div>
    </div>
</section>

{/* Ready to Work With a Legend? */}

<section class="bussiness-block define_float ppc-digital-section giving-back-section ready-to-work-section ">
    <div class="container">
        <div class="business-inner-grid ppc-inner-grid giving-bck-inner-grid inner-ready-to-work-grid">
            <div class="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(about_ready_to_work_with_legend_section, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div class="ryt-content-td">
                <div class="sub-h2" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_ready_to_work_with_legend_section, 'section_title') 
                      }}/>

                <div class="disp-blk disc" dangerouslySetInnerHTML={{ 
                        __html: getFieldValue(about_ready_to_work_with_legend_section, 'description_1') 
                      }}/>
            </div>
        </div>
    </div>
</section>


      
    </>
  );
}

export default About;