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

  const getImageUrl = (val, fallback) => {
    if (!val || val.startsWith('blob:')) return fallback;
    if (val.startsWith('/uploads/')) {
      return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'}${val}`;
    }
    return val;
  };

  if (loading) return <Loading />;

  const heroSection = getSection('about_hero_section');
  const bigfootSection = getSection('about_message_bigfoot_section');
  const nerdsSection = getSection('about_nerds_behind_legend_section');

  // Collect description fields (description_1 to description_7) that have values
  const bigfootDescriptions = [1,2,3,4,5,6,7]
    .map(n => getField(bigfootSection, `description_${n}`))
    .filter(v => v.trim());

  const nerdsBottomDescriptions = [1,2,3]
    .map(n => getField(nerdsSection, `bottom_description_${n}`))
    .filter(v => v.trim());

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

      {/* A Message From Bigfoot Section */}
      {bigfootSection && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists">
          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img
                    src={getImageUrl(getField(bigfootSection, 'section_image'), '/images/really-sec-img.png')}
                    alt="bigfoot"
                  />
                </div>
              </div>
              <div className="ryt-content-td">
                {getField(bigfootSection, 'section_title') && (
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(bigfootSection, 'section_title') }} />
                )}
                {bigfootDescriptions.map((desc, i) => (
                  <div key={i} className="disp-blk disc" dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* The Nerds Behind the Legend Section */}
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
                {nerdsBottomDescriptions.map((desc, i) => (
                  <div key={i} className="disp-blk disc" dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
              </div>
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img
                    src={getImageUrl(getField(nerdsSection, 'section_image'), '/images/founder-img.png')}
                    alt="nerds"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why Chooli Exists - hardcoded (no API section yet) */}
      <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <div className="sub-h2"><h2>Why Chooli <span style={{ color: 'rgb(240, 112, 39)' }}>Exists</span></h2></div>
            <div className="disp-blk disc">
              <p>The marketing industry has a serious problem.</p>
              <p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach… but when you ask about leads, traffic, or real revenue, things suddenly get vague.</p>
              <p>At Chooli, we believe marketing should be measurable, transparent, and accountable.</p>
            </div>
          </div>
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid nerds-behide-the-inner">
            <div className="left-content-td">
              <div className="image-wrapper">
                <img src={getImageUrl(getField(nerdsSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
              </div>
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk disc">
                <p>If something isn't driving traffic, generating leads, or growing your business, then it's not working. It's that simple.</p>
              </div>
              <div className="disp-blk">
                <div className="white-box">
                  <p className="disc">That's why we focus on strategies that can actually be tracked and improved over time:</p>
                  <ul className="seo-benefits-list">
                    {['Search engine optimization that gets businesses found.','Paid advertising that targets real customers.','Websites designed to convert visitors into leads.','Data-driven marketing strategies that eliminate guesswork.'].map((item, i) => (
                      <li key={i}><span className="list-text">{item}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="disp-blk disc">
                <p>No fluff. No vanity metrics. No pretending results will magically appear.</p>
                <p>Just real work that produces real outcomes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Actually Do */}
      <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey what-we-do-actully-section">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <div className="sub-h2"><h2>What We <span style={{ color: 'rgb(240, 112, 39)' }}>Actually Do</span></h2></div>
            <div className="disc"><p>Chooli specializes in the parts of marketing that directly impact business growth.</p></div>
          </div>
          <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper what-we-do-inner">
            {[
              { title: 'Search Engine Optimization (SEO)', desc: 'Helping businesses appear where customers are actually searching. From technical optimization to keyword strategy and content development, we focus on ranking where it matters.' },
              { title: 'Paid Advertising (Google & Social Ads)', desc: 'Running targeted ad campaigns designed to bring in leads, not just clicks. Every campaign is built around performance data and ongoing optimization.' },
              { title: 'Website Development', desc: 'Designing and building websites that are fast, search-friendly, and built to convert visitors into customers.' },
              { title: 'Local Search Optimization', desc: 'Helping local businesses dominate search results in their communities through Google Business Profile optimization, local SEO strategy, and reputation management.' },
            ].map((item, i) => (
              <div key={i} className="why-choose-ppc-box white-box">
                <h4>{item.title}</h4>
                <div className="disc"><p>{item.desc}</p></div>
              </div>
            ))}
          </div>
          <div className="disp-blk disc buttom-what-we-do-content">
            <p>Everything we do starts with a strategy, so our clients know exactly what we're working toward and how success will be measured.</p>
          </div>
        </div>
      </section>

      {/* Why Businesses Work With Chooli */}
      <section className="bussiness-block define_float ppc-campaigns-section why-work-with-chooli-section">
        <div className="container">
          <div className="business-inner-grid ppc-campaigns-grid reverse-grid inner-chooli-with-work">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getField(nerdsSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2"><h2>Why Businesses <span style={{ color: 'rgb(240, 112, 39)' }}>Work With Chooli</span></h2></div>
              <div className="disp-blk disc">
                <p>There are thousands of marketing agencies out there. Most of them promise the same thing. We do things differently.</p>
              </div>
              <div className="disp-blk disc">
                <div className="white-box">
                  <p className="disc">Businesses choose Chooli because they want:</p>
                  <ul className="seo-benefits-list">
                    {['Clear strategies instead of vague promises.','Real data instead of vanity metrics.','Marketing that drives leads instead of just traffic.','A team that explains what\'s happening and why.'].map((item, i) => (
                      <li key={i} className="benefit-item">
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="12" fill="#31A347"/><path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2"/></svg>
                        </span>
                        <span className="list-text">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="disp-blk disc"><p>We believe business owners deserve to understand their marketing, not be confused by it.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* A Different Kind of Agency */}
      <section className="bussiness-block define_float commitment-section bg-grey diffrent-kind-agency-section">
        <div className="container">
          <div className="heading-wrapper">
            <div className="sub-h2"><h2>A Different Kind of <span style={{ color: 'rgb(240, 112, 39)' }}>Agency</span></h2></div>
          </div>
          <div className="bottom-content-td">
            <div className="disp-blk disc">
              <p>Chooli was built around a simple idea.</p>
              <p>Marketing should help businesses grow, not drain their budget.</p>
              <p>That's why we focus on transparency, measurable results, and strategies that can be improved over time.</p>
              <p>And it's why every client we bring on helps support something bigger.</p>
              <p>For every monthly client we work with, a portion of that relationship goes back into the community through donations to nonprofit organizations chosen by our clients.</p>
              <p>Because success should be shared.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Work With a Legend? */}
      <section className="bussiness-block define_float ppc-digital-section giving-back-section">
        <div className="container">
          <div className="business-inner-grid ppc-inner-grid giving-bck-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getField(nerdsSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2"><h2>Ready to Work <span style={{ color: 'rgb(240, 112, 39)' }}>With a Legend?</span></h2></div>
              <div className="disp-blk disc">
                <p>If your marketing feels confusing, expensive, or ineffective… you're not alone.</p>
                <p>But it doesn't have to stay that way.</p>
                <p>Chooli was built to help businesses cut through the noise and focus on what actually works.</p>
                <p>If you're ready to bring clarity, strategy, and real results to your marketing, let's talk.</p>
                <p>Just follow the footprints.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
