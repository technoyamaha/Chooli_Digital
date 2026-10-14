-- Web Design Services: content from the supplied Word document.
-- Run against the current migrated Chooli MySQL database.
-- Inserts a DRAFT at /web-design; does not overwrite an existing slug.
-- The document's /web-development/web-design/ URL needs separate routing work.
-- Document screenshots are layout references, not published image assets.
-- Uses the shared hero background from Settings and the existing CTA mascot.
SET NAMES utf8mb4;
START TRANSACTION;
SET @web_design_parent_id = (SELECT id FROM pages WHERE slug = 'web-development' LIMIT 1);
SET @web_design_content = JSON_OBJECT(
  'layout', 'flexible',
  'version', 1,
  'pageClass', 'web-design-page',
  'schemaMarkup', '',
  'sections', JSON_ARRAY(
    JSON_OBJECT(
      'id', 'web-design-hero',
      'type', 'hero',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h1>Professional Web Design Built for Business Growth</h1>',
      'body', '<p>Create a professional, responsive website designed around your brand, audience and business goals. Chooli combines strategy, UX and conversion-focused design to build website experiences that are clear, easy to use and ready for development.</p>',
      'buttonText', 'Discuss Your Web Design Project',
      'buttonUrl', '/contact',
      'heroAccentTitle', '',
      'heroBackgroundImage', '',
      'heroMobileBackgroundImage', '',
      'heroTrustPoints', JSON_ARRAY(
        'Responsive & User-Focused Web Design',
        'Designed Around Conversion & Business Goals'
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-first-impression',
      'type', 'text_media',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Design a Website That Makes the Right First Impression</h2>',
      'body', '<p>Create a professional digital experience that reflects your brand, communicates value clearly and helps visitors move toward the right action.</p>',
      'buttonText', 'Discuss Your Web Design Project',
      'buttonUrl', '/contact'
    ),
    JSON_OBJECT(
      'id', 'web-design-business-goals',
      'type', 'cards',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Web Design Built Around Your Business Goals</h2>',
      'body', '<p>Professional web design brings together branding, usability and business strategy. Every page should have a purpose and every design decision should make the website easier to understand and use.</p>',
      'cardLayout', 'grid',
      'cardColumns', 'four',
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-card-37',
          'title', 'Designed Around Your Brand',
          'body', '<p>Create a consistent visual experience that reflects your business, positioning and brand identity across your website.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-39',
          'title', 'Built for Better User Experience',
          'body', '<p>Organize content, navigation and page layouts so visitors can find important information without unnecessary friction.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-41',
          'title', 'Responsive Across Devices',
          'body', '<p>Design layouts that adapt cleanly across desktop, tablet and mobile screens for a more consistent customer experience.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-43',
          'title', 'Focused on Conversion',
          'body', '<p>Use visual hierarchy, calls to action and purposeful page structures to help visitors move toward enquiries, purchases, bookings or other important actions.</p>'
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-comparison',
      'type', 'comparison',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Your Website Shouldn&#x27;t Create More Friction</h2>',
      'body', '<p>A website may look modern but still make it difficult for visitors to understand your business, find information or take the next step.</p>',
      'comparisonLeftTitle', 'Without Strategic Web Design',
      'comparisonRightTitle', 'With Chooli Web Design',
      'comparisonLeftItems', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-negative-50',
          'title', 'Unclear Page Structure',
          'body', '<p>Important information gets lost and visitors have to work too hard to understand your offer.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-negative-51',
          'title', 'Inconsistent User Experience',
          'body', '<p>Poor navigation, crowded layouts or weak mobile design can make the website frustrating to use.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-negative-52',
          'title', 'Weak Conversion Paths',
          'body', '<p>Visitors may understand what you offer but still be unsure what they should do next.</p>'
        )
      ),
      'comparisonRightItems', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-positive-55',
          'title', 'Create Clear Visual Hierarchy',
          'body', '<p>Organize headings, content, imagery and calls to action around what matters most.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-positive-56',
          'title', 'Improve User Journeys',
          'body', '<p>Make it easier for visitors to navigate between services, information and conversion points.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-positive-57',
          'title', 'Design Around Business Goals',
          'body', '<p>Build pages around enquiries, bookings, purchases or other meaningful actions.</p>'
        )
      ),
      'comparisonLeftResult', 'A website that looks acceptable but does not effectively support the customer journey.',
      'comparisonRightResult', 'Create a website experience that is easier to understand, easier to navigate and better aligned with your goals.',
      'comparisonButtonText', 'Explore Our Web Design Services',
      'comparisonButtonUrl', '/contact'
    ),
    JSON_OBJECT(
      'id', 'web-design-strategy',
      'type', 'text_media',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Good Web Design Starts With Strategy</h2>',
      'body', '<p>Effective website design services begin before colors, typography and imagery are selected.</p><p>The design needs to understand what visitors are looking for, what information they need and what action the business wants them to take.</p>',
      'contentBoxEnabled', JSON_EXTRACT('true', '$'),
      'contentBoxTitle', '<h3>A Strong Website Design Should Answer:</h3>',
      'listItems', JSON_ARRAY(
        '<strong>What should visitors understand first?</strong><br>Make your core offer and value clear without forcing users to search for it.',
        '<strong>Who is the website designed for?</strong><br>Structure pages around the needs and expectations of your target audience.',
        '<strong>What content matters most?</strong><br>Give the most important information appropriate visual priority.',
        '<strong>What should visitors do next?</strong><br>Create clear routes to contact forms, calls, purchases, bookings or other actions.',
        '<strong>How should the brand feel?</strong><br>Use visual design consistently to reinforce the personality and credibility of your business.'
      ),
      'contentBoxBottomContent', '',
      'textMediaBottomContent', '<p>When strategy and design work together, the website becomes more than a collection of attractive pages. It becomes a structured customer experience.</p>',
      'textMediaBottomPosition', 'center'
    ),
    JSON_OBJECT(
      'id', 'web-design-process',
      'type', 'cards',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>A Clear Web Design Process Built Around Your Business</h2>',
      'body', '<p>Our web design process combines business requirements, user experience, brand direction and development considerations before the website moves into production.</p>',
      'cardLayout', 'agency_workflow',
      'cardColumns', 'four',
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-discover',
          'title', 'Discover & Define',
          'body', '<p>We begin by understanding your business, audience, goals, existing website and project requirements.</p><p><strong>What We Review:</strong> Business objectives, target users, competitors, existing website, brand direction, content requirements and conversion goals.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-plan',
          'title', 'Plan the Structure & User Journey',
          'body', '<p>We define page hierarchy, navigation and content flow before visual design begins.</p><p><strong>What We Plan:</strong> Site structure, page sections, navigation, user journeys, content priority and calls to action.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-design',
          'title', 'Design the Website Experience',
          'body', '<p>We translate the strategy into responsive layouts that bring together your brand, content and user experience.</p><p><strong>Design Focus:</strong> Visual hierarchy, typography, imagery, spacing, responsive layouts and conversion paths.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-review',
          'title', 'Review & Prepare for Development',
          'body', '<p>Designs are reviewed for consistency, usability and responsiveness before being prepared for development.</p>'
        )
      ),
      'cardBottomContent', '<p>Strategy &amp; UX • Responsive Design • Development-Ready Layouts</p>'
    ),
    JSON_OBJECT(
      'id', 'web-design-services',
      'type', 'cards',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Everything You Need to Create a Better Website Experience</h2>',
      'body', '<p>Our professional web design services cover the key elements required to create clear, responsive and conversion-focused website experiences.</p>',
      'cardLayout', 'service_scope',
      'cardColumns', 'three',
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-card-93',
          'title', 'UX & UI Design',
          'body', '<p>Plan interfaces and page experiences around usability, clarity and the actions visitors need to complete.</p>',
          'subtitle', 'Create Better Digital Experiences',
          'deliverablesTitle', 'Core Deliverables:',
          'deliverables', JSON_ARRAY(
            'User journey planning',
            'Page layout & hierarchy',
            'Interface design'
          ),
          'footerMeta', ''
        ),
        JSON_OBJECT(
          'id', 'web-design-card-101',
          'title', 'Responsive Web Design',
          'body', '<p>Design website layouts that adapt appropriately to desktop, tablet and mobile screens.</p>',
          'subtitle', 'Create Consistent Experiences Across Devices',
          'deliverablesTitle', 'Core Deliverables:',
          'deliverables', JSON_ARRAY(
            'Desktop layouts',
            'Tablet responsiveness',
            'Mobile-first considerations'
          ),
          'footerMeta', ''
        ),
        JSON_OBJECT(
          'id', 'web-design-card-109',
          'title', 'Conversion-Focused Web Design',
          'body', '<p>Structure pages around clear messaging, calls to action and intentional conversion paths.</p>',
          'subtitle', 'Guide Visitors Toward Meaningful Actions',
          'deliverablesTitle', 'Core Deliverables:',
          'deliverables', JSON_ARRAY(
            'CTA placement',
            'Lead-generation layouts',
            'Conversion-focused page flow'
          ),
          'footerMeta', ''
        ),
        JSON_OBJECT(
          'id', 'web-design-card-117',
          'title', 'Service Page Design',
          'body', '<p>Create structured service pages that clearly explain what you offer, who it is for and how customers can take the next step.</p>',
          'subtitle', 'Make Your Services Easier to Understand',
          'deliverablesTitle', 'Core Deliverables:',
          'deliverables', JSON_ARRAY(
            'Service page layouts',
            'Information hierarchy',
            'CTA & enquiry sections'
          ),
          'footerMeta', ''
        ),
        JSON_OBJECT(
          'id', 'web-design-card-125',
          'title', 'Landing Page Design',
          'body', '<p>Design landing pages around specific services, offers, audiences and marketing campaigns.</p>',
          'subtitle', 'Build Focused Pages for Campaigns & Offers',
          'deliverablesTitle', 'Core Deliverables:',
          'deliverables', JSON_ARRAY(
            'Campaign-specific layouts',
            'Focused messaging structure',
            'Conversion-oriented CTAs'
          ),
          'footerMeta', 'For businesses using paid campaigns, landing page design can also support our PPC management services.'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-134',
          'title', 'Ecommerce Website Design',
          'body', '<p>Design ecommerce experiences that make products easier to discover, compare and purchase.</p>',
          'subtitle', 'Create Better Shopping Experiences',
          'deliverablesTitle', 'Core Deliverables:',
          'deliverables', JSON_ARRAY(
            'Product & category layouts',
            'Shopping journey design',
            'Checkout-focused UX planning'
          ),
          'footerMeta', 'Explore our Ecommerce Website Development services.'
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-customer-journey',
      'type', 'cards',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Website Pages Designed Around the Customer Journey</h2>',
      'body', '<p>Different pages have different jobs. Instead of applying the same layout everywhere, we design each page around the information visitors need and the action the page is expected to support.</p>',
      'cardLayout', 'grid',
      'cardColumns', 'three',
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-card-146',
          'title', 'Homepage Design',
          'body', '<p>Introduce your business, communicate core value and guide users toward important services or actions.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-148',
          'title', 'Service Page Design',
          'body', '<p>Explain individual services clearly while supporting enquiries and internal navigation.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-150',
          'title', 'Landing Page Design',
          'body', '<p>Create focused campaign experiences with fewer distractions and stronger conversion paths.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-152',
          'title', 'Ecommerce Page Design',
          'body', '<p>Improve product discovery, category navigation and shopping journeys.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-154',
          'title', 'Contact & Lead Generation Pages',
          'body', '<p>Make it simple for qualified visitors to call, enquire, request a quote or submit information.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-156',
          'title', 'Blog & Resource Layouts',
          'body', '<p>Create readable, structured layouts that support useful content and future search marketing.</p>'
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-responsive',
      'type', 'text_media',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Designed to Work Across Every Screen</h2>',
      'body', '<p>Visitors may reach your website from a desktop computer, tablet or mobile phone. The experience needs to remain clear regardless of screen size.</p><p>Our responsive web design services consider how navigation, text, imagery, forms and calls to action adapt across different devices.</p>',
      'contentBoxEnabled', JSON_EXTRACT('true', '$'),
      'contentBoxTitle', '<h3>Responsive Design Focus</h3>',
      'listItems', JSON_ARRAY(
        '<strong>Mobile-Friendly Navigation</strong><br>Keep menus and important pages easy to reach on smaller screens.',
        '<strong>Readable Content</strong><br>Maintain comfortable typography, spacing and content hierarchy across devices.',
        '<strong>Accessible Calls to Action</strong><br>Keep important actions easy to identify and use without unnecessary scrolling or confusion.',
        '<strong>Flexible Visual Layouts</strong><br>Adapt sections, images and components so the design remains balanced across different screen sizes.',
        '<strong>Forms &amp; Interactive Elements</strong><br>Plan forms and interactive components around usability on both desktop and mobile devices.'
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-plans',
      'type', 'subscription_plans',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Web Design Support That Fits Your Project</h2>',
      'body', '<p>Whether you are launching a new website, refreshing an existing one or need focused landing page design, Chooli provides flexible web design support based on your goals, audience and project requirements.</p>',
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-plan-175',
          'title', 'New Website Design',
          'planDescriptionTitle', 'Best For',
          'body', '<p>Businesses launching a new website or replacing a site that no longer represents their brand.</p>',
          'idealForLabel', 'Project Scope',
          'idealFor', 'Complete website design covering strategy, page planning, UX and responsive visual design.',
          'includedSupportTitle', 'Included Support:',
          'deliverables', JSON_ARRAY(
            'Website structure & UX planning',
            'Responsive page design',
            'Conversion-focused layouts'
          ),
          'planBenefitTitle', 'Primary Benefit',
          'planAdditionalContent', '<p>Start with a professional design foundation built around your brand, users and business goals.</p>',
          'planButtonText', 'Discuss Your New Website',
          'planButtonUrl', '/contact',
          'featured', JSON_EXTRACT('false', '$')
        ),
        JSON_OBJECT(
          'id', 'web-design-plan-185',
          'title', 'Website Redesign & Improvement',
          'planDescriptionTitle', 'Best For',
          'body', '<p>Businesses with an existing website that feels outdated, difficult to use or no longer aligned with current goals.</p>',
          'idealForLabel', 'Project Scope',
          'idealFor', 'A focused redesign that improves visual presentation, usability, mobile experience and conversion paths.',
          'includedSupportTitle', 'Included Support:',
          'deliverables', JSON_ARRAY(
            'UX & visual redesign',
            'Navigation and page improvements',
            'Mobile & conversion-focused design'
          ),
          'planBenefitTitle', 'Primary Benefit',
          'planAdditionalContent', '<p>Improve your existing website without rebuilding everything unnecessarily.</p>',
          'planButtonText', 'Explore Website Redesign',
          'planButtonUrl', 'https://choolidigitalmarketing.com/web-development/website-redesign/',
          'featured', JSON_EXTRACT('true', '$'),
          'badge', 'MOST POPULAR FOR ESTABLISHED BUSINESSES'
        ),
        JSON_OBJECT(
          'id', 'web-design-plan-197',
          'title', 'Landing Page Design',
          'planDescriptionTitle', 'Best For',
          'body', '<p>Businesses promoting a specific service, offer, audience or paid advertising campaign.</p>',
          'idealForLabel', 'Project Scope',
          'idealFor', 'Focused landing page design built around clear messaging, user intent and conversion goals.',
          'includedSupportTitle', 'Included Support:',
          'deliverables', JSON_ARRAY(
            'Campaign-focused page structure',
            'CTA & form placement',
            'Responsive landing page design'
          ),
          'planBenefitTitle', 'Primary Benefit',
          'planAdditionalContent', '<p>Give campaign visitors a clearer, more focused path from click to enquiry or conversion.</p>',
          'planButtonText', 'Discuss Your Landing Page',
          'planButtonUrl', '/contact',
          'featured', JSON_EXTRACT('false', '$')
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-specialists',
      'type', 'specialist_tabs',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Web Design Expertise Working for Your Business</h2>',
      'body', '<p>Successful web design needs more than visual creativity. Chooli brings together UX, design, conversion and development expertise to create website experiences that are clear, responsive and practical to build.</p>',
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-specialist-212',
          'title', 'Web Designer',
          'subtitle', 'Responsive & Brand-Aligned Design',
          'scopeTitle', 'Web Designer',
          'body', '<p>Responsive page layouts, visual hierarchy, brand consistency, user journeys, mobile design and conversion-focused website experiences.</p>',
          'footerMeta', 'Focused Web Design Expertise'
        ),
        JSON_OBJECT(
          'id', 'web-design-specialist-213',
          'title', 'UX Specialist',
          'subtitle', 'User Journey & Usability Planning',
          'scopeTitle', 'UX Specialist',
          'body', '<p>User Journey &amp; Usability Planning</p>',
          'footerMeta', 'Focused Web Design Expertise'
        ),
        JSON_OBJECT(
          'id', 'web-design-specialist-214',
          'title', 'UI Designer',
          'subtitle', 'Interface & Component Design',
          'scopeTitle', 'UI Designer',
          'body', '<p>Interface &amp; Component Design</p>',
          'footerMeta', 'Focused Web Design Expertise'
        ),
        JSON_OBJECT(
          'id', 'web-design-specialist-215',
          'title', 'Conversion Specialist',
          'subtitle', 'CTA & Conversion Path Planning',
          'scopeTitle', 'Conversion Specialist',
          'body', '<p>CTA &amp; Conversion Path Planning</p>',
          'footerMeta', 'Focused Web Design Expertise'
        ),
        JSON_OBJECT(
          'id', 'web-design-specialist-216',
          'title', 'Front-End Developer',
          'subtitle', 'Development-Ready Design Support',
          'scopeTitle', 'Front-End Developer',
          'body', '<p>Development-Ready Design Support</p>',
          'footerMeta', 'Focused Web Design Expertise'
        ),
        JSON_OBJECT(
          'id', 'web-design-specialist-217',
          'title', 'Technical SEO Specialist',
          'subtitle', 'Search-Friendly Website Foundations',
          'scopeTitle', 'Technical SEO Specialist',
          'body', '<p>Search-Friendly Website Foundations</p>',
          'footerMeta', 'Focused Web Design Expertise'
        )
      ),
      'specialistScopeLabel', 'Active Specialist Scope'
    ),
    JSON_OBJECT(
      'id', 'web-design-quality',
      'type', 'expertise_sla',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Reliable Web Development Built <span style="color: #f07027">Around Quality</span></h2>',
      'body', '<p>A strong website needs more than good design. Chooli combines responsive development, technical quality, performance checks and structured QA to help your site launch on a stronger foundation.</p>',
      'slaPanelTitle', 'Website Quality Framework',
      'slaButtonText', 'Build a Better Website',
      'slaButtonUrl', '/contact',
      'slaBenchmarks', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-quality-238',
          'label', 'Responsive Development',
          'showProgress', JSON_EXTRACT('false', '$'),
          'replacementText', 'Build layouts that work cleanly across desktop, tablet and mobile devices.'
        ),
        JSON_OBJECT(
          'id', 'web-design-quality-239',
          'label', 'Performance & Speed',
          'showProgress', JSON_EXTRACT('false', '$'),
          'replacementText', 'Reduce unnecessary technical friction and support faster, more efficient page experiences.'
        ),
        JSON_OBJECT(
          'id', 'web-design-quality-240',
          'label', 'SEO-Ready Structure',
          'showProgress', JSON_EXTRACT('false', '$'),
          'replacementText', 'Implement clean site architecture, crawlable content structure and technical foundations that support search visibility.'
        ),
        JSON_OBJECT(
          'id', 'web-design-quality-241',
          'label', 'Quality Assurance & Testing',
          'showProgress', JSON_EXTRACT('false', '$'),
          'replacementText', 'Review functionality, forms, links, layouts and device compatibility before launch.'
        )
      ),
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-card-246',
          'title', 'Mobile-First Usability',
          'body', '<p>Create responsive experiences that remain clear, functional and easy to navigate across devices.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-248',
          'title', 'Performance-Focused Development',
          'body', '<p>Build with speed, technical efficiency and maintainability in mind from the start.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-250',
          'title', 'SEO-Aware Implementation',
          'body', '<p>Support search performance with clean structure, logical internal linking and technically sound page implementation.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-252',
          'title', 'Structured Quality Review',
          'body', '<p>Test important functionality and page experiences before launch to reduce avoidable issues.</p>'
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-why-chooli',
      'type', 'cards',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Why Businesses Choose Chooli for Web Design</h2>',
      'cardLayout', 'grid',
      'cardColumns', 'four',
      'cards', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-card-257',
          'title', 'Strategy Before Visuals',
          'body', '<p>We establish the purpose, audience and page structure before focusing on visual presentation.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-259',
          'title', 'Designed Around Real Users',
          'body', '<p>Layouts are planned around how visitors consume information, navigate the website and move toward actions.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-261',
          'title', 'Responsive by Design',
          'body', '<p>Desktop and mobile experiences are considered throughout the design process rather than treated as an afterthought.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-card-263',
          'title', 'Built With Development in Mind',
          'body', '<p>Our design and development disciplines work together so approved layouts can move efficiently into implementation.</p>'
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-testimonials',
      'type', 'testimonial',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>A Web Design Partner You Can <span style="color: #f07027">Trust With Your Brand</span></h2>',
      'body', '<p>Chooli combines strategy, user experience and responsive design to create professional website experiences that reflect your brand and support clear business goals.</p>',
      'testimonialLayout', 'cards',
      'testimonials', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-review-275',
          'metric', 'Brand-Aligned Design',
          'quote', '<p>“Our website needed to feel more professional without becoming overcomplicated. The new design gave us a clearer structure, stronger visual consistency and a much better overall presentation.”</p>',
          'author', 'Daniel Carter',
          'role', 'Founder & Managing Director',
          'company', 'Carter Business Solutions',
          'industry', 'Professional Services'
        ),
        JSON_OBJECT(
          'id', 'web-design-review-280',
          'metric', 'Improved User Experience',
          'quote', '<p>“The redesigned pages are much easier to navigate and understand. The structure feels cleaner, the messaging is clearer and visitors have a more obvious path to the next step.”</p>',
          'author', 'Melissa Grant',
          'role', 'Marketing Director',
          'company', 'Northfield Consulting Group',
          'industry', 'Consulting & Professional Services'
        ),
        JSON_OBJECT(
          'id', 'web-design-review-284',
          'metric', 'Responsive & Conversion-Focused',
          'quote', '<p>“What stood out was the balance between design and usability. The website looks stronger across devices and the calls to action feel much more intentional throughout the customer journey.”</p>',
          'author', 'Jason Reed',
          'role', 'Director of Operations',
          'company', 'Elevate Commerce Group',
          'industry', 'Ecommerce Business'
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-faq',
      'type', 'faq',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Frequently Asked Questions</h2>',
      'faqs', JSON_ARRAY(
        JSON_OBJECT(
          'id', 'web-design-faq-289',
          'question', 'What Do Web Design Services Include?',
          'answer', '<p>Chooli’s web design services can include website strategy, UX planning, information hierarchy, responsive page design, visual design, conversion-focused layouts and preparation for development depending on the requirements of the project.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-291',
          'question', 'What Is the Difference Between Web Design and Web Development?',
          'answer', '<p>Web design focuses on layout, user experience, visual presentation and page structure. Web development turns those designs into a functional website through coding, CMS implementation, integrations and technical development. Most website projects require both.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-293',
          'question', 'Can You Redesign an Existing Website?',
          'answer', '<p>Yes. We can review your existing website and improve its visual design, navigation, mobile experience, page structure and conversion paths. Explore our Website Redesign services for more information.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-295',
          'question', 'Do You Design Mobile-Responsive Websites?',
          'answer', '<p>Yes. Responsive design is considered throughout the project so website layouts can adapt across desktop, tablet and mobile devices.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-297',
          'question', 'Do You Provide Ecommerce Web Design?',
          'answer', '<p>Yes. We can design ecommerce experiences around product discovery, category navigation, usability and the shopping journey. Development requirements can then be handled through our Ecommerce Website Development services.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-299',
          'question', 'Can You Design Landing Pages?',
          'answer', '<p>Yes. We design focused landing pages for services, offers and marketing campaigns with clear messaging, user journeys and calls to action.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-301',
          'question', 'Is SEO Considered During Web Design?',
          'answer', '<p>Yes. Design decisions can support SEO by creating logical page structures, clear navigation, content hierarchy and responsive experiences. Broader keyword strategy, content optimization and authority building are handled through our SEO services.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-303',
          'question', 'Which Platforms Can the Designs Be Developed On?',
          'answer', '<p>Depending on project requirements, designs can be prepared for platforms such as WordPress, Shopify, WooCommerce, Squarespace and Magento, as well as custom development environments.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-305',
          'question', 'How Long Does a Web Design Project Take?',
          'answer', '<p>Timelines depend on the number of pages, design requirements, content readiness, functionality and review process. We establish the project scope and expected timeline before the design process begins.</p>'
        ),
        JSON_OBJECT(
          'id', 'web-design-faq-307',
          'question', 'Can Chooli Handle Both Design and Development?',
          'answer', '<p>Yes. Chooli can support the project from planning and web design through development, testing and launch. Our broader Web Development Services cover the technical implementation required after designs are approved.</p>'
        )
      )
    ),
    JSON_OBJECT(
      'id', 'web-design-closing',
      'type', 'cta',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Ready for a Website That Looks Better and Works Better?</h2>',
      'body', '<p>Create a clearer, more professional website experience built around your customers, brand and business objectives.</p>',
      'buttonText', 'Discuss Your Web Design Project',
      'buttonUrl', '/contact'
    ),
    JSON_OBJECT(
      'id', 'web-design-orange-banner',
      'type', 'cta_banner',
      'background', 'white',
      'headingPosition', 'top',
      'title', '<h2>Let&#x27;s Design a Website Built Around Your Business</h2>',
      'buttonText', 'Let''s Get Started',
      'buttonUrl', '/contact',
      'image', '/images/foot.svg',
      'imageAlt', 'Chooli mascot'
    )
  )
);

INSERT INTO pages (
  title, slug, content, status, noindex, menu_location,
  meta_title, meta_description, og_title, og_description, og_image,
  primary_keyword, secondary_keywords, template, page_type, parent_id,
  priority, faq, created_at, updated_at
)
SELECT
  'Web Design Services', 'web-design', @web_design_content, 'draft', 0, 'none',
  'Web Design Services Built for Business Growth | Chooli', 'Create a professional, responsive, and conversion-focused website with web design services built around your brand, users, and business objectives.',
  'Web Design Services Built for Business Growth | Chooli', 'Create a professional, responsive, and conversion-focused website with web design services built around your brand, users, and business objectives.', NULL,
  'Web Design Services', 'website design agency, professional web design, website design company, website design services, custom web design services, responsive web design services, business website design, conversion-focused web design, professional website design services',
  'service', IF(@web_design_parent_id IS NULL, 'none', 'child'), @web_design_parent_id,
  0, '[]', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM pages WHERE slug = 'web-design');

SET @web_design_inserted = ROW_COUNT();
COMMIT;
SELECT @web_design_inserted AS inserted_rows;
SELECT id, title, slug, status, page_type, parent_id, JSON_VALID(content) AS valid_content,
       JSON_LENGTH(JSON_EXTRACT(content, '$.sections')) AS section_count
FROM pages WHERE slug = 'web-design';
