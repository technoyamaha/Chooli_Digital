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
            {/* <div className="disc" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(heroSection, 'about_description') || '<p>Chooli is a Native American word for Mountain.</p>' 
            }} /> */}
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

      {/* Why Chooli Exists Section */}

    <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists">
      <div className="container">
        <div class="heading-wrapper text-center heading-container-sm">
          <div className="sub-h2">
            <h2>The Nerds Behind <span style={{ color: "rgb(240, 112, 39)" }}> the Legend</span></h2>
          </div>
          <div className="disp-blk disc">
            <p>Even a legend needs a good team.</p>
            <p>While I handle the big picture, Chooli runs on a crew of highly analytical marketing nerds who spend their days deep in data, algorithms, and performance metrics.</p>
          </div>
        </div>
        <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="ryt-content-td">
                <div className="disp-blk">
                    <div className="white-box">
                      <p className="disc">
                       They’re the people who:   </p>
                        <ul className="seo-benefits-list">
                            <li>
                                <span
                                    className="list-text">Analyze search trends and keyword data.</span>
                            </li>
                            <li>
                                <span
                                    className="list-text">Build high-performing ad campaigns.</span>
                            </li>
                            <li>
                                <span
                                    className="list-text">Track conversion rates and user behavior.</span>
                            </li>
                            <li>
                                <span
                                    className="list-text">Optimize websites for search and usability.</span>
                            </li>
                            <li>
                                <span
                                    className="list-text">Continuously test and improve marketing strategies.</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="disp-blk disc">
                    <p>
                       They’re the reason our clients see real progress instead of confusing reports.
                    </p>
                    <p>Think of me as the one pointing the way through the forest.</p> 
                    <p>They’re the ones making sure every step gets you closer to your goal.</p>
                </div>
            </div>
            <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(founderSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
                </div>
            </div>

        </div>
    </div>
</section>      



{/* The Nerds Behind the Legend Section */}

<section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section nerds-behind-the-legend">
      <div className="container">
        <div class="heading-wrapper text-center heading-container-sm">
               <div className="sub-h2">
              <h2>Why Chooli <span style={{ color: "rgb(240, 112, 39)" }}> Exists</span></h2>
          </div>
          <div className="disp-blk disc">
          <p>The marketing industry has a serious problem. </p>
          <p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach… but when you ask about leads, traffic, or real revenue, things suddenly get vague.</p>
          <p>At Chooli, we believe marketing should be measurable, transparent, and accountable.</p>
          </div>
        </div>
        <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid nerds-behide-the-inner">
            <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(founderSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
                </div>
            </div>
            <div className="ryt-content-td">
                <div className="disp-blk disc">
                    
                    <p>If something isn’t driving traffic, generating leads, or growing your business, then it’s not working.</p>
                    <p>It’s that simple.</p>
                </div>
                <div className="disp-blk">
                    <div className="white-box">
                      <p className="disc">
                       That’s why we focus on strategies that can actually be tracked and improved over time:    </p>
                        <ul className="seo-benefits-list">
                            <li>
                                <span
                                    className="list-text">Search engine optimization that gets businesses found.</span>
                            </li>
                            <li>
                                <span
                                    className="list-text">Paid advertising that targets real customers.</span>
                            </li>
                            <li>
                                <span
                                    className="list-text">Websites designed to convert visitors into leads.</span>
                            </li>
                            <li>
                                <span
                                    className="list-text">Data-driven marketing strategies that eliminate guesswork.</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="disp-blk disc">
                    <p>
                        No fluff. No vanity metrics. No pretending results will magically appear.
                    </p>
                    <p>Just real work that produces real outcomes.</p>
                </div>
            </div>
        </div>
    </div>
</section>      


{/* What We Actually Do */}

<section class="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey what-we-do-actully-section">
    <div class="container">
        <div class="heading-wrapper text-center heading-container-sm">
            <div class="sub-h2">
                <h2>What We <span style={{ color: "rgb(240, 112, 39)" }}> Actually Do</span></h2>
            </div>
            <div class="disc">
                <p>Chooli specializes in the parts of marketing that directly impact business growth.</p>
            </div>
        </div>
        <div class="why-choose-ppc-box-wrapper web-development-services-box-wrapper what-we-do-inner">
            <div class="why-choose-ppc-box white-box">
                <h4>
                    Search Engine Optimization (SEO)
                </h4>
                <div class="disc">
                    <p>Helping businesses appear where customers are actually searching. From technical optimization to keyword strategy and content development, we focus on ranking where it matters.</p>
                </div>
            </div>
            <div class="why-choose-ppc-box white-box">
                <h4>
                    Paid Advertising (Google & Social Ads)
                </h4>
                <div class="disc">
                    <p>Running targeted ad campaigns designed to bring in leads, not just clicks. Every campaign is built around performance data and ongoing optimization.</p>
                </div>
            </div>
            <div class="why-choose-ppc-box white-box">
                <h4>
                    Website Development
                </h4>
                <div class="disc">
                    <p>Designing and building websites that are fast, search-friendly, and built to convert visitors into customers.</p>
                </div>
            </div>
            <div class="why-choose-ppc-box white-box">
                <h4>
                    Local Search Optimization
                </h4>
                <div class="disc">
                    <p>Helping local businesses dominate search results in their communities through Google Business Profile optimization, local SEO strategy, and reputation management.</p>
                </div>
            </div>
        </div>
        <div className="disp-blk disc buttom-what-we-do-content">
            <p>Everything we do starts with a strategy, so our clients know exactly what we’re working toward and how success will be measured.</p>
        </div>
    </div>
</section>

{/* Why Businesses Work With Chooli */}

<section className="bussiness-block define_float ppc-campaigns-section why-work-with-chooli-section">
  <div className="container">
        <div className="business-inner-grid ppc-campaigns-grid reverse-grid inner-chooli-with-work">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(founderSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div className="ryt-content-td">
                 <div className="sub-h2">
                    <h2>Why Businesses <span style={{ color: "rgb(240, 112, 39)" }}> Work With Chooli</span></h2>
                </div>
                <div className="disp-blk disc">
                    <p>There are thousands of marketing agencies out there.</p>
                     <p>Most of them promise the same thing.</p>
                      <p>We do things differently.</p>
                </div>
                <div className="disp-blk disc">
                  <div className="white-box">
                    <p className="disc">Businesses choose Chooli because they want:</p>
                    <ul className="seo-benefits-list">
                      <li className="benefit-item">
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path
                              d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                              stroke="white"
                              strokeWidth="1.2"
                            />
                          </svg>
                        </span>
                        <span className="list-text">
                          Clear strategies instead of vague promises.
                        </span>
                      </li>

                      <li className="benefit-item">
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path
                              d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                              stroke="white"
                              strokeWidth="1.2"
                            />
                          </svg>
                        </span>
                        <span className="list-text">
                        Real data instead of vanity metrics.
                        </span>
                      </li>

                      <li className="benefit-item">
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path
                              d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                              stroke="white"
                              strokeWidth="1.2"
                            />
                          </svg>
                        </span>
                        <span className="list-text">
                          Marketing that drives leads instead of just traffic.
                        </span>
                      </li>

                      <li className="benefit-item">
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path
                              d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                              stroke="white"
                              strokeWidth="1.2"
                            />
                          </svg>
                        </span>
                        <span className="list-text">
                          A team that explains what’s happening and why.
                        </span>
                      </li>

                    </ul>
                    </div>
                </div>
                <div class="disp-blk disc">
                  <p>We believe business owners deserve to understand their marketing, not be confused by it.</p></div>
            </div>
        </div>
    </div>
</section>


{/* A Different Kind of Agency */}

      
  <section class="bussiness-block define_float commitment-section bg-grey what-be-belive-section diffrent-kind-agency-section ">
    <div class="container">
        <div class="heading-wrapper">
            <div class="sub-h2">
                <h2>A Different Kind of <span style={{ color: "rgb(240, 112, 39)" }}> Agency </span></h2>
            </div>
        </div>
        <div class="bottom-content-td">
            <div class="disp-blk disc">
                <p>Chooli was built around a simple idea.</p>
                <p>Marketing should help businesses grow, not drain their budget.</p>
                <p>That’s why we focus on transparency, measurable results, and strategies that can be improved over time.</p>
                <p>And it’s why every client we bring on helps support something bigger.</p>
                <p>For every monthly client we work with, a portion of that relationship goes back into the community through donations to nonprofit organizations chosen by our clients.</p>
                <p>Because success should be shared.</p>
            </div>
        </div>
    </div>
</section>

{/* Ready to Work With a Legend? */}

<section class="bussiness-block define_float ppc-digital-section giving-back-section ">
    <div class="container">
        <div class="business-inner-grid ppc-inner-grid giving-bck-inner-grid">
            <div class="left-img-col-td image-wrapper">
              <img src={getImageUrl(getFieldValue(founderSection, 'section_image'), '/images/ppc-marketing-img.png')} alt="img" />
            </div>
            <div class="ryt-content-td">
                <div class="sub-h2">
                    <h2> Ready to Work  <span style={{ color: "rgb(240, 112, 39)" }}> With a Legend?</span></h2>
                </div>
                <div class="disp-blk disc">
                    <p>If your marketing feels confusing, expensive, or ineffective… you’re not alone.</p>
                    <p>But it doesn’t have to stay that way.</p>
                    <p>Chooli was built to help businesses cut through the noise and focus on what actually works.</p>
                    <p>If you’re ready to bring clarity, strategy, and real results to your marketing, let’s talk.</p>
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
