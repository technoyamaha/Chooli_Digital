import { createSectionId, createFlexibleSection, createFlexibleCard, createFlexibleFaq, createFlexibleTestimonial } from './flexiblePage';

export const LOCAL_MARKETING_LANDING_TEMPLATE = 'local_marketing_landing';

export const LOCAL_MARKETING_SERVICES = [
  { title: 'SEO Services', subtitle: 'Build longer-term visibility', deliverables: ['Keyword strategy', 'On-page SEO', 'Technical improvements'] },
  { title: 'Local SEO', subtitle: 'Help nearby customers find you', deliverables: ['Google Business Profile', 'Local relevance', 'Review & listing strategy'] },
  { title: 'Google Ads', subtitle: 'Reach active local demand', deliverables: ['Search intent', 'Geo-targeting', 'Campaign & conversion reviews'] },
  { title: 'Meta Ads', subtitle: 'Build awareness & generate interest', deliverables: ['Audience targeting', 'Lead campaigns', 'Retargeting where appropriate'] },
];

// Create fresh sections and item IDs on every insertion. This preset never edits
// page settings or existing sections; it is expanded by the section picker.
export const createLocalMarketingLandingSections = () => {
  const formAnchor = `strategy-call-${createSectionId()}`;
  const formUrl = `#${formAnchor}`;
  const section = (type, name, values) => ({
    ...createFlexibleSection(type),
    customClass: `local-landing-section local-landing-${name}`,
    ...values,
  });
  const cards = (items) => items.map(([title, body]) => ({
    ...createFlexibleCard(), title: `<h3>${title}</h3>`, body: `<p>${body}</p>`,
  }));
  const accent = (text) => `<span style="color: #f07027">${text}</span>`;
  const form = {
    leadFormTitle: 'Tell Us About Your Business',
    leadFormDescription: 'Share a little about your business and goals. We’ll follow up to discuss your next steps.',
    leadFormButtonText: 'Request My Strategy Call',
    leadFormNote: 'We use your details to respond to your enquiry.',
  };
  const banner = () => section('cta_banner', 'banner', {
    title: '<h2>Local Customers Are Searching. Let’s Help Them Find You.</h2>',
    image: '/images/foot.svg', imageAlt: 'Chooli mascot',
    buttonText: 'Request My Strategy Call', buttonUrl: formUrl,
  });

  return [
    section('hero', 'hero', {
      title: `<h1>DIGITAL MARKETING FOR ${accent('LOUISVILLE BUSINESSES')}</h1>`,
      body: '<p><strong>Help More Louisville Customers Find &amp; Choose Your Business</strong></p><p>Reach local customers with SEO, Google Maps optimization, Google Ads and targeted campaigns. Build a clearer path from online searches to real conversations with your business.</p>',
      heroLayout: 'lead_form', heroBackgroundImage: '/images/inner-banner-img-banner.webp',
      heroTrustPoints: ['Show up when nearby customers are ready to buy', 'Reach customers through Google and Meta advertising', 'Make it easier to turn website visits into enquiries'],
      buttonText: 'Request My Strategy Call', buttonUrl: formUrl, formAnchor,
      ...form,
    }),
    section('cards', 'benefits', {
      title: `<h2>What ${accent('Local Businesses')} Gain</h2>`,
      body: '<p>A local marketing plan built to connect your business with nearby customers.</p>',
      cardColumns: 'four', cardTitlePosition: 'left', cardLayout: 'grid', cardNumbering: true,
      cards: cards([
        ['Be Seen. Be Found.', 'Strengthen visibility where local customers search for businesses like yours.'],
        ['Engage Google Maps Presence', 'Make your business information clear, consistent and easy to act on.'],
        ['Reach the Right Audiences', 'Use Google and Meta campaigns aligned with your customers and goals.'],
        ['Encourage More Enquiries', 'Connect marketing to clear next steps: calls, form submissions and visits.'],
      ]),
    }),
    section('cards', 'services', {
      title: `<h2>${accent('SEO')}, Local Search, ${accent('Google Ads')} &amp; Meta Ads</h2>`,
      body: '<p>Not every business needs every channel at once. Chooli helps you prioritize the services that match your goals and budget.</p>',
      buttonText: 'Request My Strategy Call', buttonUrl: formUrl,
      background: 'gray', cardColumns: 'one', cardTitlePosition: 'left', cardLayout: 'ghost_grid',
      cards: cards([
        ['SEO Services', 'Improve the structure, content and search visibility of your website with a plan based on your services and market.'],
        ['Local SEO', 'Build a consistent local presence with Google Business Profile optimization, location content and accurate business listings.'],
        ['Google Ads', 'Reach people actively searching for your services with focused campaigns, relevant landing pages and conversion tracking.'],
        ['Meta Ads', 'Introduce your business to relevant local audiences on Facebook and Instagram with useful creative and ongoing testing.'],
      ]).map((card, index) => ({ ...card, subtitle: LOCAL_MARKETING_SERVICES[index].subtitle, deliverablesTitle: 'Core focus:', deliverables: [...LOCAL_MARKETING_SERVICES[index].deliverables] })),
    }),
    section('cards', 'locations', {
      title: `<h2>${accent('Focus Your')} Marketing Where ${accent('Your Customers')} Are</h2>`,
      body: '<p>Your business deserves local attention. Connect with customers across Louisville and the surrounding area.</p>',
      cardColumns: 'three', cardTitlePosition: 'left', cardLayout: 'boxed',
      cards: cards([
        ['Louisville, KY', 'Local campaigns built around your services and the neighborhoods you serve.'],
        ['Jeffersonville, IN', 'Reach nearby customers across the river with relevant local messaging.'],
        ['New Albany, IN', 'Make it easier for local customers to discover your business.'],
        ['Clarksville, IN', 'Connect your offer with customers searching in your service area.'],
        ['Sellersburg, IN', 'Build visibility in the communities that matter to your business.'],
        ['Greater Louisville Area', 'Target the locations where you work and where your customers live.'],
      ]),
    }),
    section('cta_banner', 'dark-cta', {
      title: '<h2>Ready to Grow Your Louisville Business?</h2>',
      body: '<p>Let’s discuss your goals and explore how local marketing can support your next step.</p>',
      buttonText: 'Get Started', buttonUrl: formUrl,
    }),
    section('text_media', 'click', {
      title: `<h2>Make ${accent('The Click')} Count</h2>`, headingPosition: 'right',
      image: '/images/business-img.png', imageAlt: 'Business marketing and customer engagement', imagePosition: 'left',
      body: '<p>Even a well-targeted ad needs a useful destination. Give potential customers a page that makes your offer clear and contacting you simple.</p>',
      contentBoxEnabled: true,
      listItems: ['Message Match — Align your page with the ad or search that brought visitors there.', 'Easy Contact — Give visitors a clear path to call or request more information.', 'Mobile Usability — Make it easy to read, browse and enquire on a phone.', 'Accurate Measurement — Understand the actions visitors take with appropriate conversion tracking.'],
    }),
    banner(),
    section('cards', 'strategy', {
      title: `<h2>What ${accent('Happens')} On Your ${accent('Strategy Call')}</h2>`,
      body: '<p>The first call is a conversation about your business, your goals and the opportunities worth exploring.</p>',
      cardColumns: 'four', cardTitlePosition: 'left', cardLayout: 'agency_workflow',
      cards: cards([
        ['Your goals & market', 'We discuss your services, ideal customers, target areas and current marketing.'],
        ['Your highest-priority opportunities', 'We identify where SEO, local SEO, Google Ads or Meta Ads could support your goals.'],
        ['A clear proposed scope', 'You receive practical next steps with the work, expectations and responsibilities explained.'],
        ['Launch only after approval', 'Campaigns begin once you have reviewed the plan and approved the scope and budget.'],
      ]),
    }),
    section('cards', 'why', {
      title: `<h2>Why ${accent('Work With')} Chooli</h2>`, background: 'gray',
      body: '<p>A practical approach to local marketing, with clear communication and work aligned to your business goals.</p>',
      cardColumns: 'two', cardTitlePosition: 'left', cardLayout: 'boxed',
      cards: cards([
        ['Channel Choices Tied to Your Goals', 'We discuss the channels that make sense for your services, audience and budget.'],
        ['Ads & Landing Pages Considered Together', 'We consider the customer experience after the click, not just the ad itself.'],
        ['Clear Reporting Expectations', 'Agree on the metrics, reporting cadence and customer enquiries you want to understand.'],
        ['Local Market Targeting', 'Recommendations consider your service areas and the customers you want to reach.'],
      ]),
    }),
    section('cta_banner', 'contact-strip', {
      title: '<h2>We’d Love to Hear From You</h2>',
      body: '<p>Tell us about your business and what you want to achieve.</p>',
      buttonText: 'Talk to Our Team', buttonUrl: '/contact',
    }),
    section('testimonial', 'reviews', {
      title: `<h2>What ${accent('Our Customers')} Say</h2>`,
      testimonialLayout: 'cards',
      testimonials: [1, 2, 3].map((number) => ({
        ...createFlexibleTestimonial(), author: `Customer review ${number} — replace before publishing`,
        quote: '<p>Add an approved customer review here before publishing this page.</p>',
        role: 'Review placeholder',
      })),
    }),
    section('faq', 'faq', {
      title: `<h2>${accent('Frequently')} Asked Questions</h2>`,
      faqs: [
        ['Can local SEO help my business appear on Google Maps?', 'Local SEO helps improve your business information and relevance for nearby searches. Results depend on factors including competition, distance and the quality of your business profile.'],
        ['Should I run SEO or Google Ads?', 'The right mix depends on your goals, timeline, competition and budget. We can discuss the role each channel could play during your strategy call.'],
        ['Are landing page design and ad creative included?', 'Your proposal will explain which landing pages, creative assets and campaign services are included in the agreed scope.'],
        ['Is the advertising budget separate from management fees?', 'Media spend and management fees are discussed separately so you can understand the proposed investment before approving any work.'],
        ['How often will I receive reports and campaign reviews?', 'We agree on reporting frequency and review meetings as part of your scope of work.'],
        ['How soon can campaigns generate enquiries?', 'Timelines vary by channel, competition and your starting point. We set realistic expectations after reviewing your business and campaign requirements.'],
        ['What should I expect from a strategy call?', 'A conversation about your business, customers and marketing goals, followed by a discussion of possible next steps.'],
      ].map(([question, answer]) => ({ ...createFlexibleFaq(), question, answer })),
    }),
    section('lead_form', 'closing', {
      title: `<h2>${accent('Ready to')} Reach More Customers ${accent('in Louisville?')}</h2>`,
      body: '<p>Whether you need stronger Google visibility, better local reach or campaigns that support your services, let’s discuss a practical next step.</p>',
      background: 'gray', ...form,
      leadFormBadge: 'Free 30-Minute Strategy Call',
      leadFormTitle: 'Request Your Strategy Call',
      leadFormDescription: "Let's discuss your business goals and explore the best marketing options for your Louisville business.",
    }),
    banner(),
  ];
};

export const insertLocalMarketingLandingSections = (data, index = null) => {
  const sections = [...(data.sections || [])];
  const inserted = createLocalMarketingLandingSections();
  const position = index === null ? sections.length : Math.max(0, Math.min(index, sections.length));
  sections.splice(position, 0, ...inserted);
  return { ...data, sections };
};
