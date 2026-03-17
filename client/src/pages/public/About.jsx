import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

function About() {
  const { setBannerTitle, settings } = useOutletContext() || {};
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
      if (setBannerTitle) setBannerTitle(pageTitle || 'About Us');
    } catch (err) {
      console.error('Error fetching about data:', err);
      if (setBannerTitle) setBannerTitle('About Us');
    } finally {
      setLoading(false);
    }
  };

  const getSection = (key) => aboutData?.find(s => s.section_key === key);

  const getField = (section, fieldKey) => {
    return section?.fields?.find(f => f.field_key === fieldKey)?.field_value || '';
  };

  const getImageUrl = (val, fallback = '') => {
    if (!val || val.startsWith('blob:')) return fallback;
    if (val.startsWith('/uploads/')) {
      return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'}${val}`;
    }
    return val;
  };

  // Collect numbered fields (e.g. description_1..N) that have values
  const getNumberedFields = (section, prefix, count) =>
    Array.from({ length: count }, (_, i) => getField(section, `${prefix}${i + 1}`)).filter(v => v.trim());

  if (loading) return <Loading />;

  const heroSection        = getSection('about_hero_section');
  const bigfootSection     = getSection('about_message_bigfoot_section');
  const nerdsSection       = getSection('about_nerds_behind_legend_section');
  const whyExistsSection   = getSection('about_why_chooli_exists_section');
  const whatWeDoSection    = getSection('about_what_we_actually_do_section');
  const whyBusinessSection = getSection('about_why_businesses_work_with_chooli_section');
  const differentSection   = getSection('about_different_kind_of_agency_section');
  const readySection       = getSection('about_ready_to_work_with_legend_section');

  const tickIcon = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="12" fill="#31A347"/>
      <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2"/>
    </svg>
  );

  return (
    <>
      <SEO
        title={settings?.siteTitle || 'About Us | Chooli Digital Marketing'}
        description=""
        url={window.location.href}
      />

      {/* Hero Section */}
      {heroSection && getField(heroSection, 'about_title') && (
        <section className="bussiness-block define_float about-really-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(heroSection, 'about_title') }} />
              {getField(heroSection, 'about_description') && (
                <div className="disc" dangerouslySetInnerHTML={{ __html: getField(heroSection, 'about_description') }} />
              )}
            </div>
          </div>
        </section>
      )}

      {/* A Message From Bigfoot */}
      {bigfootSection && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists">
          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getField(bigfootSection, 'section_image'), '/images/really-sec-img.png')} alt="bigfoot" />
                </div>
              </div>
              <div className="ryt-content-td">
                {getField(bigfootSection, 'section_title') && (
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(bigfootSection, 'section_title') }} />
                )}
                {getNumberedFields(bigfootSection, 'description_', 7).map((desc, i) => (
                  <div key={i} className="disp-blk disc" dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* The Nerds Behind the Legend */}
      {nerdsSection && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section nerds-behind-the-legend">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              {getField(nerdsSection, 'section_title') && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(nerdsSection, 'section_title') }} />
              )}
              {getField(nerdsSection, 'section_subtitle') && (
                <div className="disc"><p>{getField(nerdsSection, 'section_subtitle')}</p></div>
              )}
              {getField(nerdsSection, 'intro_description') && (
                <div className="disc" dangerouslySetInnerHTML={{ __html: getField(nerdsSection, 'intro_description') }} />
              )}
            </div>
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid nerds-behide-the-inner">
              <div className="ryt-content-td">
                {getField(nerdsSection, 'bullet_points') && (
                  <div className="disp-blk">
                    <div className="white-box">
                      {getField(nerdsSection, 'bullet_box_title') && (
                        <p className="disc">{getField(nerdsSection, 'bullet_box_title')}</p>
                      )}
                      <div dangerouslySetInnerHTML={{ __html: getField(nerdsSection, 'bullet_points') }} />
                    </div>
                  </div>
                )}
                {getNumberedFields(nerdsSection, 'bottom_description_', 3).map((desc, i) => (
                  <div key={i} className="disp-blk disc" dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
              </div>
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getField(nerdsSection, 'section_image'), '/images/founder-img.png')} alt="nerds" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why Chooli Exists */}
      {whyExistsSection && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              {getField(whyExistsSection, 'section_title') && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(whyExistsSection, 'section_title') }} />
              )}
              {getField(whyExistsSection, 'section_subtitle') && (
                <div className="disc"><p>{getField(whyExistsSection, 'section_subtitle')}</p></div>
              )}
              {getField(whyExistsSection, 'intro_description_1') && (
                <div className="disc" dangerouslySetInnerHTML={{ __html: getField(whyExistsSection, 'intro_description_1') }} />
              )}
              {getField(whyExistsSection, 'intro_description_2') && (
                <div className="disc" dangerouslySetInnerHTML={{ __html: getField(whyExistsSection, 'intro_description_2') }} />
              )}
            </div>
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid nerds-behide-the-inner">
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getField(whyExistsSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="why chooli" />
                </div>
              </div>
              <div className="ryt-content-td">
                {getField(whyExistsSection, 'right_description_1') && (
                  <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getField(whyExistsSection, 'right_description_1') }} />
                )}
                {getField(whyExistsSection, 'right_description_2') && (
                  <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getField(whyExistsSection, 'right_description_2') }} />
                )}
                {getField(whyExistsSection, 'bullet_points') && (
                  <div className="disp-blk">
                    <div className="white-box">
                      {getField(whyExistsSection, 'bullet_box_title') && (
                        <p className="disc">{getField(whyExistsSection, 'bullet_box_title')}</p>
                      )}
                      <div dangerouslySetInnerHTML={{ __html: getField(whyExistsSection, 'bullet_points') }} />
                    </div>
                  </div>
                )}
                {getField(whyExistsSection, 'bottom_description_1') && (
                  <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getField(whyExistsSection, 'bottom_description_1') }} />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* What We Actually Do */}
      {whatWeDoSection && (
        <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey what-we-do-actully-section">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              {getField(whatWeDoSection, 'section_title') && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(whatWeDoSection, 'section_title') }} />
              )}
              {getField(whatWeDoSection, 'section_subtitle') && (
                <div className="disc" dangerouslySetInnerHTML={{ __html: getField(whatWeDoSection, 'section_subtitle') }} />
              )}
            </div>
            <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper what-we-do-inner">
              {[1,2,3,4].map(n => {
                const title = getField(whatWeDoSection, `card_${n}_title`);
                const desc  = getField(whatWeDoSection, `card_${n}_description`);
                if (!title) return null;
                return (
                  <div key={n} className="why-choose-ppc-box white-box">
                    <div className="sub-h2" dangerouslySetInnerHTML={{ __html: title }} />
                    {desc && <div className="disc" dangerouslySetInnerHTML={{ __html: desc }} />}
                  </div>
                );
              })}
            </div>
            {getField(whatWeDoSection, 'bottom_description') && (
              <div className="disp-blk disc buttom-what-we-do-content" dangerouslySetInnerHTML={{ __html: getField(whatWeDoSection, 'bottom_description') }} />
            )}
          </div>
        </section>
      )}

      {/* Why Businesses Work With Chooli */}
      {whyBusinessSection && (
        <section className="bussiness-block define_float ppc-campaigns-section why-work-with-chooli-section">
          <div className="container">
            <div className="business-inner-grid ppc-campaigns-grid reverse-grid inner-chooli-with-work">
              <div className="left-img-col-td image-wrapper">
                <img src={getImageUrl(getField(whyBusinessSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="why businesses" />
              </div>
              <div className="ryt-content-td">
                {getField(whyBusinessSection, 'section_title') && (
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(whyBusinessSection, 'section_title') }} />
                )}
                {getNumberedFields(whyBusinessSection, 'description_', 3).map((desc, i) => (
                  <div key={i} className="disp-blk disc" dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
                {getField(whyBusinessSection, 'bullet_points') && (
                  <div className="disp-blk disc">
                    <div className="white-box">
                      {getField(whyBusinessSection, 'bullet_box_title') && (
                        <p className="disc">{getField(whyBusinessSection, 'bullet_box_title')}</p>
                      )}
                      <ul className="seo-benefits-list">
                        {/* Parse bullet_points HTML into li items with tick icons */}
                        {(() => {
                          const parser = new DOMParser();
                          const doc = parser.parseFromString(getField(whyBusinessSection, 'bullet_points'), 'text/html');
                          const items = Array.from(doc.querySelectorAll('li'));
                          return items.map((item, i) => (
                            <li key={i} className="benefit-item">
                              <span className="tick-icon">{tickIcon}</span>
                              <span className="list-text">{item.textContent}</span>
                            </li>
                          ));
                        })()}
                      </ul>
                    </div>
                  </div>
                )}
                {getField(whyBusinessSection, 'bottom_description') && (
                  <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getField(whyBusinessSection, 'bottom_description') }} />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* A Different Kind of Agency */}
      {differentSection && (
        <section className="bussiness-block define_float commitment-section bg-grey diffrent-kind-agency-section">
          <div className="container">
            <div className="heading-wrapper">
              {getField(differentSection, 'section_title') && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(differentSection, 'section_title') }} />
              )}
            </div>
            <div className="bottom-content-td">
              {getNumberedFields(differentSection, 'description_', 6).map((desc, i) => (
                <div key={i} className="disp-blk disc" dangerouslySetInnerHTML={{ __html: desc }} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ready to Work With a Legend? */}
      {readySection && (
        <section className="bussiness-block define_float ppc-digital-section giving-back-section">
          <div className="container">
            <div className="business-inner-grid ppc-inner-grid giving-bck-inner-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getImageUrl(getField(readySection, 'section_image'), '/images/ppc-marketing-img.png')} alt="ready" />
              </div>
              <div className="ryt-content-td">
                {getField(readySection, 'section_title') && (
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(readySection, 'section_title') }} />
                )}
                {getNumberedFields(readySection, 'description_', 5).map((desc, i) => (
                  <div key={i} className="disp-blk disc" dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default About;
