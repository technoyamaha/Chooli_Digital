import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Loading from '../../components/common/Loading';
import api from '../../services/api';
import { useInitialData } from '../../context/InitialDataContext';

const DEFAULT_WHY_CHOOLI_STORY = {
  section_title: '<h2>Why Chooli Exists</h2>',
  section_description:
    '<p><span>Chooli</span> is a Native American word translated to mountain, or mountaintop.</p><p>That meaning matters to us because business growth is not usually a straight path. It takes strategy, patience, consistency, and a clear view of where you are trying to go.</p><p>The marketing industry has a serious problem.</p><p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach. However, when business owners ask about leads, traffic, phone calls, or real revenue, the answers often become vague.</p><p>At Chooli Digital Marketing, we believe marketing should be measurable, transparent, and accountable.</p><p>If something is not helping your business get found, generate leads, or grow with more clarity, then it needs to be improved.</p><p>It is that simple.</p><p>That is why we focus on marketing strategies that can be tracked, tested, and improved over time.</p>',
};

const DEFAULT_BUSINESSES_WORK_INTRO = {
  section_image: '/images/ppc-campaigns-img.png',
  section_title: '<h2>Why Businesses Work With Chooli</h2>',
  description_1:
    '<p>There are thousands of marketing agencies out there.</p><p>Most of them promise the same thing.</p><p>Chooli takes a different approach.</p>',
  bullet_box_title: '<h3>Businesses work with us because they want:</h3>',
  bullet_points:
    '<ul><li>Clear strategy instead of vague promises</li><li>Honest communication instead of confusing jargon</li><li>Real data instead of vanity metrics</li><li>Marketing that supports leads, calls, and growth</li><li>A team that explains what is happening and why</li><li>A website and marketing plan that work together</li></ul>',
  bottom_description:
    '<p>We believe business owners deserve to understand their marketing.</p><p>You should not have to guess what is being done, why it matters, or whether it is helping your business move forward.</p>',
};

const DEFAULT_LOCAL_BUSINESSES = {
  section_image: '/images/ppc-marketing-img.png',
  section_title: '<h2>Built for Louisville and Southern Indiana Businesses</h2>',
  description_1:
    '<p>Chooli Digital Marketing works with small businesses in Louisville and surrounding Southern Indiana communities.</p><p>We help businesses serving:</p>',
  bullet_points:
    '<ul><li>Louisville, KY</li><li>Jeffersonville, IN</li><li>New Albany, IN</li><li>Clarksville, IN</li><li>Sellersburg, IN</li></ul>',
  bottom_description:
    '<p>Whether you need help with search rankings, Google Maps visibility, paid advertising, or a better website, our goal is to help you create a marketing foundation that supports long-term growth.</p>',
};

const DEFAULT_READY_TO_WORK = {
  section_title: '<h2>Ready to Work With a Legend?</h2>',
  intro_description:
    '<p>If your marketing feels confusing, expensive, or ineffective, you are not alone.</p>',
  description_1:
    '<p>However, it does not have to stay that way.</p><p>Chooli was built to help businesses cut through the noise and focus on what actually works. That means clearer strategy, better visibility, stronger websites, and marketing that connects back to real business goals.</p><p>If you are ready to bring clarity, direction, and measurable progress to your marketing, let&apos;s talk.</p><p>Just follow the footprints.</p>',
  button_text: 'Contact Chooli Digital Marketing',
  button_url: '/contact',
};

const CheckIcon = () => (
  <span className="tick-icon">
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="24" height="24" rx="12" fill="#31A347" />
      <path
        d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
        stroke="white"
        strokeWidth="1.2"
      />
    </svg>
  </span>
);

const ArrowIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 13 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const stripOuterPTag = (html) =>
  html?.replace(/^<p>/i, '').replace(/<\/p>$/i, '') || '';

const getListItemsFromHtml = (html) => {
  if (!html || typeof DOMParser === 'undefined') return [];

  const document = new DOMParser().parseFromString(html, 'text/html');

  return Array.from(document.body.querySelectorAll('li'))
    .map((item) => item.innerHTML.trim())
    .filter(Boolean);
};

const CheckedList = ({ html, fallbackHtml }) => {
  const listItems = getListItemsFromHtml(html || fallbackHtml);

  if (!listItems.length) {
    return (
      <div
        className="disc"
        dangerouslySetInnerHTML={{ __html: html || fallbackHtml || '' }}
      />
    );
  }

  return (
    <ul className="seo-benefits-list">
      {listItems.map((item, index) => {
        const includesCustomMarkup =
          item.includes('tick-icon') || item.includes('list-text');

        if (includesCustomMarkup) {
          return (
            <li key={`${item}-${index}`} dangerouslySetInnerHTML={{ __html: item }} />
          );
        }

        return (
          <li key={`${item}-${index}`}>
            <CheckIcon />
            <span
              className="list-text"
              dangerouslySetInnerHTML={{ __html: stripOuterPTag(item) }}
            />
          </li>
        );
      })}
    </ul>
  );
};

function About() {
  const initialData = useInitialData();
  const initialAbout = initialData.route?.type === 'about' ? initialData.route : null;
  const { setBannerTitle } = useOutletContext();
  const [aboutData, setAboutData] = useState(initialAbout?.aboutData || null);
  const [loading, setLoading] = useState(!initialAbout);

  useEffect(() => {
    if (initialAbout) return;
    fetchAboutData();
  }, [initialAbout]);

  const fetchAboutData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/about-page');
      const sections = response.data.data || [];

      setAboutData(sections);

      const bannerSection = sections.find(
        (section) => section.section_key === 'about_page_banner',
      );
      const pageTitle = bannerSection?.fields?.find(
        (field) => field.field_key === 'page_title',
      )?.field_value;

      if (setBannerTitle && pageTitle) {
        setBannerTitle(pageTitle);
      }
    } catch (err) {
      console.error('Error fetching about data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getSection = (sectionKey) =>
    aboutData?.find((section) => section.section_key === sectionKey);

  const getFieldValue = (section, fieldKey, fallback = '') => {
    const field = section?.fields?.find((f) => f.field_key === fieldKey);
    return field?.field_value || fallback;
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

  const heroSection = getSection('about_hero_section');
  const introSection = getSection('about_message_bigfoot_section');
  const whyChooliStorySection = getSection('about_why_chooli_story_section');
  const whyChooliExistsSection = getSection('about_why_chooli_exists_section');
  const nerdsBehindLegendSection = getSection(
    'about_nerds_behind_legend_section',
  );
  const whatWeActuallyDoSection = getSection(
    'about_what_we_actually_do_section',
  );
  const businessesWorkIntroSection = getSection(
    'about_businesses_work_with_chooli_intro_section',
  );
  const whyBusinessesWorkWithChooliSection = getSection(
    'about_why_businesses_work_with_chooli_section',
  );
  const localBusinessesSection = getSection('about_local_businesses_section');
  const readyToWorkWithLegendSection = getSection(
    'about_ready_to_work_with_legend_section',
  );

  return (
    <>
      <section className="bussiness-block define_float about-really-section">
        <div className="container">
          <div className="heading-wrapper">
            {hasValue(getFieldValue(heroSection, 'about_title', '<span class="orange"> We</span> Really <span class="orange">Are</span>')) && (
            <div
              className="sub-h2"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  heroSection,
                  'about_title',
                  '<span class="orange"> We</span> Really <span class="orange">Are</span>',
                ),
              }}
            />
            )}
          </div>
        </div>
        <div className="botm-aset-col">
          <img src="images/graphic-ast-ryt.webp" alt="img" />
        </div>
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img
                src={getImageUrl(
                  getFieldValue(introSection, 'section_image'),
                  '/images/bigfootimg.jpg',
                )}
                alt="img"
              />
            </div>
            <div className="ryt-content-td">
              {hasValue(getFieldValue(introSection, 'section_title', ' A Message From <span class="orange">Bigfoot</span>')) && (
              <div
                className="sub-h2"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    introSection,
                    'section_title',
                    ' A Message From <span class="orange">Bigfoot</span>',
                  ),
                }}
              />
              )}
              {hasValue(getFieldValue(introSection, 'description_1', "<p>At Chooli Digital Marketing, we're more than just a Louisville digital marketing agency.</p>")) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    introSection,
                    'description_1',
                    "<p>At Chooli Digital Marketing, we're more than just a Louisville digital marketing agency.</p>",
                  ),
                }}
              />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float local-business-sec bg-grey m-b-zero">
        <div className="container">
          {hasValue(getFieldValue(whyChooliStorySection, 'section_title', DEFAULT_WHY_CHOOLI_STORY.section_title)) && (
          <div className="heading-wrapper">
            <div
              className="sub-h2"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  whyChooliStorySection,
                  'section_title',
                  DEFAULT_WHY_CHOOLI_STORY.section_title,
                ),
              }}
            />
          </div>
          )}
          {hasValue(getFieldValue(whyChooliStorySection, 'section_description', DEFAULT_WHY_CHOOLI_STORY.section_description)) && (
          <div className="bottom-content-td">
            <div
              className="disp-blk disc"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  whyChooliStorySection,
                  'section_description',
                  DEFAULT_WHY_CHOOLI_STORY.section_description,
                ),
              }}
            />
          </div>
          )}
        </div>
      </section>

      <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey why-chooli-exists neard-behide-the-main-sec">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm d-none">
            {hasValue(getFieldValue(whyChooliExistsSection, 'section_title', '<h2>Why Chooli <span style="color: rgb(240, 112, 39)"> Exists</span></h2>')) && (
            <div
              className="sub-h2"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  whyChooliExistsSection,
                  'section_title',
                  '<h2>Why Chooli <span style="color: rgb(240, 112, 39)"> Exists</span></h2>',
                ),
              }}
            />
            )}
            {hasValue(getFieldValue(whyChooliExistsSection, 'intro_description_1', '<p>The marketing industry has a serious problem.</p>')) && (
            <div
              className="disp-blk disc"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  whyChooliExistsSection,
                  'intro_description_1',
                  '<p>The marketing industry has a serious problem.</p><p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach... but when you ask about leads, traffic, or real revenue, things suddenly get vague.</p><p>At Chooli, we believe marketing should be measurable, transparent, and accountable.</p>',
                ),
              }}
            />
            )}
          </div>
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid nerds-behide-the-inner">
            <div className="left-content-td">
              <div className="image-wrapper">
                <img
                  src={getImageUrl(
                    getFieldValue(whyChooliExistsSection, 'section_image'),
                    '/images/ppc-marketing-img.png',
                  )}
                  alt="img"
                />
              </div>
            </div>
            <div className="ryt-content-td">
              {hasValue(getFieldValue(whyChooliExistsSection, 'right_description_1', "<p>If something isn't driving traffic, generating leads, or growing your business, then it's not working.</p>")) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    whyChooliExistsSection,
                    'right_description_1',
                    "<p>If something isn't driving traffic, generating leads, or growing your business, then it's not working.</p>",
                  ),
                }}
              />
              )}
              {(hasValue(getFieldValue(whyChooliExistsSection, 'bullet_box_title', '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>')) || hasValue(getFieldValue(whyChooliExistsSection, 'bullet_points'))) && (
              <div className="disp-blk">
                <div className="white-box">
                  {hasValue(getFieldValue(whyChooliExistsSection, 'bullet_box_title', '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>')) && (
                  <div className="disc">
                    <p
                      dangerouslySetInnerHTML={{
                        __html: getFieldValue(
                          whyChooliExistsSection,
                          'bullet_box_title',
                          '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>',
                        ),
                      }}
                    />
                  </div>
                  )}
                  {hasValue(getFieldValue(whyChooliExistsSection, 'bullet_points')) && (
                  <div
                    className="disc"
                    dangerouslySetInnerHTML={{
                      __html: getFieldValue(
                        whyChooliExistsSection,
                        'bullet_points',
                      ),
                    }}
                  />
                  )}
                </div>
              </div>
              )}
              {hasValue(getFieldValue(whyChooliExistsSection, 'bottom_description_1')) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    whyChooliExistsSection,
                    'bottom_description_1',
                  ),
                }}
              />
              )}
            </div>
          </div>
        </div>
      </section>
    

      <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section nerds-behind-the-legend">
        <div className="container">
          {(hasValue(getFieldValue(nerdsBehindLegendSection, 'section_title')) || hasValue(getFieldValue(nerdsBehindLegendSection, 'section_subtitle')) || hasValue(getFieldValue(nerdsBehindLegendSection, 'intro_description'))) && (
          <div className="heading-wrapper text-center heading-container-sm">
            {hasValue(getFieldValue(nerdsBehindLegendSection, 'section_title')) && (
            <div
              className="sub-h2"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  nerdsBehindLegendSection,
                  'section_title',
                ),
              }}
            />
            )}
            {hasValue(getFieldValue(nerdsBehindLegendSection, 'section_subtitle')) && (
            <div
              className="disp-blk disc"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  nerdsBehindLegendSection,
                  'section_subtitle',
                ),
              }}
            />
            )}
            {hasValue(getFieldValue(nerdsBehindLegendSection, 'intro_description')) && (
            <div
              className="disp-blk disc"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  nerdsBehindLegendSection,
                  'intro_description',
                ),
              }}
            />
            )}
          </div>
          )}
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
            <div className="ryt-content-td">
              {(hasValue(getFieldValue(nerdsBehindLegendSection, 'bullet_box_title', '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>')) || hasValue(getFieldValue(nerdsBehindLegendSection, 'bullet_points'))) && (
              <div className="disp-blk">
                <div className="white-box">
                  {hasValue(getFieldValue(nerdsBehindLegendSection, 'bullet_box_title', '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>')) && (
                  <div className="disc">
                    <p
                      dangerouslySetInnerHTML={{
                        __html: getFieldValue(
                          nerdsBehindLegendSection,
                          'bullet_box_title',
                          '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>',
                        ),
                      }}
                    />
                  </div>
                  )}
                  {hasValue(getFieldValue(nerdsBehindLegendSection, 'bullet_points')) && (
                  <div
                    className="disc"
                    dangerouslySetInnerHTML={{
                      __html: getFieldValue(
                        nerdsBehindLegendSection,
                        'bullet_points',
                      ),
                    }}
                  />
                  )}
                </div>
              </div>
              )}
              {hasValue(getFieldValue(nerdsBehindLegendSection, 'bottom_description_1')) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    nerdsBehindLegendSection,
                    'bottom_description_1',
                  ),
                }}
              />
              )}
            </div>
            <div className="left-content-td">
              <div className="image-wrapper">
                <img
                  src={getImageUrl(
                    getFieldValue(nerdsBehindLegendSection, 'section_image'),
                    '/images/ppc-marketing-img.png',
                  )}
                  alt="img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey what-we-do-actully-section">
        <div className="container">
          {(hasValue(getFieldValue(whatWeActuallyDoSection, 'section_title')) || hasValue(getFieldValue(whatWeActuallyDoSection, 'section_subtitle'))) && (
          <div className="heading-wrapper text-center heading-container-sm">
            {hasValue(getFieldValue(whatWeActuallyDoSection, 'section_title')) && (
            <div
              className="sub-h2"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(whatWeActuallyDoSection, 'section_title'),
              }}
            />
            )}
            {hasValue(getFieldValue(whatWeActuallyDoSection, 'section_subtitle')) && (
            <div
              className="disc"
              dangerouslySetInnerHTML={{
                __html: getFieldValue(
                  whatWeActuallyDoSection,
                  'section_subtitle',
                ),
              }}
            />
            )}
          </div>
          )}
          <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper what-we-do-inner">
            {[1, 2, 3, 4].map((cardNumber) => {
              const cardTitle = getFieldValue(whatWeActuallyDoSection, `card_${cardNumber}_title`);
              const cardDesc = getFieldValue(whatWeActuallyDoSection, `card_${cardNumber}_description`);
              if (!hasValue(cardTitle) && !hasValue(cardDesc)) return null;
              return (
                <div className="why-choose-ppc-box white-box" key={cardNumber}>
                  {hasValue(cardTitle) && (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: cardTitle,
                    }}
                  />
                  )}
                  {hasValue(cardDesc) && (
                  <div
                    className="disc"
                    dangerouslySetInnerHTML={{
                      __html: cardDesc,
                    }}
                  />
                  )}
                </div>
              );
            })}
          </div>
          {hasValue(getFieldValue(whatWeActuallyDoSection, 'bottom_description')) && (
          <div
            className="disp-blk disc buttom-what-we-do-content"
            dangerouslySetInnerHTML={{
              __html: getFieldValue(
                whatWeActuallyDoSection,
                'bottom_description',
              ),
            }}
          />
          )}
        </div>
      </section>

      <section className="bussiness-block define_float ppc-campaigns-section p-b-zero grey-bg business-work-with-us-sec">
        <div className="container">
          <div className="business-inner-grid ppc-campaigns-grid">
            <div className="left-img-col-td image-wrapper">
              <img
                src={getImageUrl(
                  getFieldValue(
                    businessesWorkIntroSection,
                    'section_image',
                    DEFAULT_BUSINESSES_WORK_INTRO.section_image,
                  ),
                  DEFAULT_BUSINESSES_WORK_INTRO.section_image,
                )}
                alt="PPC Campaigns"
              />
            </div>
            <div className="ryt-content-td">
              {hasValue(getFieldValue(businessesWorkIntroSection, 'section_title', DEFAULT_BUSINESSES_WORK_INTRO.section_title)) && (
              <div
                className="sub-h2"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    businessesWorkIntroSection,
                    'section_title',
                    DEFAULT_BUSINESSES_WORK_INTRO.section_title,
                  ),
                }}
              />
              )}
              {hasValue(getFieldValue(businessesWorkIntroSection, 'description_1', DEFAULT_BUSINESSES_WORK_INTRO.description_1)) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    businessesWorkIntroSection,
                    'description_1',
                    DEFAULT_BUSINESSES_WORK_INTRO.description_1,
                  ),
                }}
              />
              )}
              <div className="disp-blk">
                <div className="white-box">
                  {hasValue(getFieldValue(businessesWorkIntroSection, 'bullet_box_title', DEFAULT_BUSINESSES_WORK_INTRO.bullet_box_title)) && (
                  <div
                    className="disc"
                    dangerouslySetInnerHTML={{
                      __html: getFieldValue(
                        businessesWorkIntroSection,
                        'bullet_box_title',
                        DEFAULT_BUSINESSES_WORK_INTRO.bullet_box_title,
                      ),
                    }}
                  />
                  )}
                  <CheckedList
                    html={getFieldValue(
                      businessesWorkIntroSection,
                      'bullet_points',
                    )}
                    fallbackHtml={DEFAULT_BUSINESSES_WORK_INTRO.bullet_points}
                  />
                </div>
                {hasValue(getFieldValue(businessesWorkIntroSection, 'bottom_description', DEFAULT_BUSINESSES_WORK_INTRO.bottom_description)) && (
                <div
                  className="disp-blk disc"
                  dangerouslySetInnerHTML={{
                    __html: getFieldValue(
                      businessesWorkIntroSection,
                      'bottom_description',
                      DEFAULT_BUSINESSES_WORK_INTRO.bottom_description,
                    ),
                  }}
                />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float ppc-campaigns-section why-work-with-chooli-section growth-should-give-sec">
        <div className="container">
          <div className="business-inner-grid ppc-campaigns-grid reverse-grid inner-chooli-with-work">
            <div className="left-img-col-td image-wrapper">
              <img
                src={getImageUrl(
                  getFieldValue(
                    whyBusinessesWorkWithChooliSection,
                    'section_image',
                  ),
                  '/images/ppc-marketing-img.png',
                )}
                alt="img"
              />
            </div>
            <div className="ryt-content-td">
              {hasValue(getFieldValue(whyBusinessesWorkWithChooliSection, 'section_title')) && (
              <div
                className="sub-h2"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    whyBusinessesWorkWithChooliSection,
                    'section_title',
                  ),
                }}
              />
              )}
              {hasValue(getFieldValue(whyBusinessesWorkWithChooliSection, 'description_1')) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    whyBusinessesWorkWithChooliSection,
                    'description_1',
                  ),
                }}
              />
              )}
              {(hasValue(getFieldValue(whyBusinessesWorkWithChooliSection, 'bullet_box_title', '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>')) || hasValue(getFieldValue(whyBusinessesWorkWithChooliSection, 'bullet_points'))) && (
              <div className="disp-blk disc">
                <div className="white-box">
                  {hasValue(getFieldValue(whyBusinessesWorkWithChooliSection, 'bullet_box_title', '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>')) && (
                  <div className="disc">
                    <p
                      dangerouslySetInnerHTML={{
                        __html: getFieldValue(
                          whyBusinessesWorkWithChooliSection,
                          'bullet_box_title',
                          '<p className="disc">That is why we focus on strategies that can actually be tracked and improved over time:</p>',
                        ),
                      }}
                    />
                  </div>
                  )}
                  {hasValue(getFieldValue(whyBusinessesWorkWithChooliSection, 'bullet_points')) && (
                  <div
                    className="disc"
                    dangerouslySetInnerHTML={{
                      __html: getFieldValue(
                        whyBusinessesWorkWithChooliSection,
                        'bullet_points',
                      ),
                    }}
                  />
                  )}
                </div>
              </div>
              )}
              {hasValue(getFieldValue(whyBusinessesWorkWithChooliSection, 'bottom_description')) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    whyBusinessesWorkWithChooliSection,
                    'bottom_description',
                  ),
                }}
              />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey web-dev-icon built-for-louisville-sec">
        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
            <div className="left-content-td">
              <div className="image-wrapper">
                <img
                  src={getImageUrl(
                    getFieldValue(
                      localBusinessesSection,
                      'section_image',
                      DEFAULT_LOCAL_BUSINESSES.section_image,
                    ),
                    DEFAULT_LOCAL_BUSINESSES.section_image,
                  )}
                  alt="ppc-marketing-img"
                />
              </div>
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk">
                {hasValue(getFieldValue(localBusinessesSection, 'section_title', DEFAULT_LOCAL_BUSINESSES.section_title)) && (
                <div
                  className="sub-h2"
                  dangerouslySetInnerHTML={{
                    __html: getFieldValue(
                      localBusinessesSection,
                      'section_title',
                      DEFAULT_LOCAL_BUSINESSES.section_title,
                    ),
                  }}
                />
                )}
                {hasValue(getFieldValue(localBusinessesSection, 'description_1', DEFAULT_LOCAL_BUSINESSES.description_1)) && (
                <div
                  className="disc"
                  dangerouslySetInnerHTML={{
                    __html: getFieldValue(
                      localBusinessesSection,
                      'description_1',
                      DEFAULT_LOCAL_BUSINESSES.description_1,
                    ),
                  }}
                />
                )}
              </div>
              <div className="disp-blk">
                <div className="white-box">
                  <CheckedList
                    html={getFieldValue(localBusinessesSection, 'bullet_points')}
                    fallbackHtml={DEFAULT_LOCAL_BUSINESSES.bullet_points}
                  />
                </div>
              </div>
              {hasValue(getFieldValue(localBusinessesSection, 'bottom_description', DEFAULT_LOCAL_BUSINESSES.bottom_description)) && (
              <div
                className="disp-blk disc"
                dangerouslySetInnerHTML={{
                  __html: getFieldValue(
                    localBusinessesSection,
                    'bottom_description',
                    DEFAULT_LOCAL_BUSINESSES.bottom_description,
                  ),
                }}
              />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float rank-higher-section ready-to-work-sec">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              <div className="rank-higher-heading-blk rank-block">
                {hasValue(getFieldValue(readyToWorkWithLegendSection, 'section_title', DEFAULT_READY_TO_WORK.section_title)) && (
                <div
                  className="sub-h2"
                  dangerouslySetInnerHTML={{
                    __html: getFieldValue(
                      readyToWorkWithLegendSection,
                      'section_title',
                      DEFAULT_READY_TO_WORK.section_title,
                    ),
                  }}
                />
                )}
                {hasValue(getFieldValue(readyToWorkWithLegendSection, 'intro_description', DEFAULT_READY_TO_WORK.intro_description)) && (
                <div
                  className="disc"
                  dangerouslySetInnerHTML={{
                    __html: getFieldValue(
                      readyToWorkWithLegendSection,
                      'intro_description',
                      DEFAULT_READY_TO_WORK.intro_description,
                    ),
                  }}
                />
                )}
              </div>
              {hasValue(getFieldValue(readyToWorkWithLegendSection, 'description_1', DEFAULT_READY_TO_WORK.description_1)) && (
              <div className="rank-higher-content rank-block">
                <div
                  className="disc"
                  dangerouslySetInnerHTML={{
                    __html: getFieldValue(
                      readyToWorkWithLegendSection,
                      'description_1',
                      DEFAULT_READY_TO_WORK.description_1,
                    ),
                  }}
                />
              </div>
              )}
            </div>
            <div className="main-btn-all more-news-btn">
              <a
                className="awesome-btn grey-border"
                href={getFieldValue(
                  readyToWorkWithLegendSection,
                  'button_url',
                  DEFAULT_READY_TO_WORK.button_url,
                )}
              >
                <span className="btn-text">
                  {getFieldValue(
                    readyToWorkWithLegendSection,
                    'button_text',
                    DEFAULT_READY_TO_WORK.button_text,
                  )}
                </span>
                <span className="btn-icon">
                  <ArrowIcon />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
