import { Service, ServiceCategory, Project, Testimonial } from './types';

// --- Portfolio Projects ---
export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'MELANI Fashion Boutique',
    description: 'Feel the spirit of the city in bold and functional outfits. A high-conversion fashion store with appointment booking.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=2000',
    tags: ['Shopify', 'Fashion', 'UI/UX', 'Booking System'],
    metrics: '+150% Appointments'
  },
  {
    id: 'p2',
    title: 'Financial Infrastructure',
    description: 'One app, all things money. A comprehensive fintech dashboard integrating banking, payments, and expense management.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000',
    tags: ['SaaS', 'React', 'Data Viz', 'Fintech'],
    metrics: '$3.5M Processed/Day'
  },
  {
    id: 'p3',
    title: 'ELYSE - Holistic Luxury',
    description: 'Wellness-centered living space platform. Showcasing architectural harmony, cultural enrichment, and sustainable elegance.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000',
    tags: ['Real Estate', 'Next.js', '3D Tours', 'Branding'],
    metrics: 'Sold Out in 2 Weeks'
  }
];

// --- Testimonials ---
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'TechFlow',
    content: 'Moni transformed our outdated site into a lead-generating machine. The attention to detail is unmatched.',
    avatar: 'https://picsum.photos/id/64/150/150'
  },
  {
    id: 't2',
    name: 'David Chen',
    role: 'Founder',
    company: 'Urban Wear',
    content: 'The E-commerce setup was flawless. We started selling on day one without a single hiccup.',
    avatar: 'https://picsum.photos/id/91/150/150'
  },
  {
    id: 't3',
    name: 'Elena Rodriguez',
    role: 'Marketing Director',
    company: 'Lumina',
    content: 'Incredible troubleshooting skills. Fixed a bug that three other agencies couldn\'t solve.',
    avatar: 'https://picsum.photos/id/342/150/150'
  }
];

// --- 50 Services ---
export const SERVICES: Service[] = [
  // 1. E-Commerce
  {
    id: 's1',
    name: 'Full Shopify Store Setup',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['Theme install & config', 'Mobile responsive', 'Payment/Shipping setup', '7-day support'],
    timeline: '5–7 days',
    price: '$750 – $2,500',
    upsell: 'Monthly maintenance $150/mo',
    isPopular: true
  },
  {
    id: 's2',
    name: 'WooCommerce Migration',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['Data transfer', 'SEO preservation', 'Plugin setup', 'Testing'],
    timeline: '7–10 days',
    price: '$1,200 – $3,000',
    upsell: 'Speed optimization +$400'
  },
  {
    id: 's3',
    name: 'Custom Product Page Design',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['High-conversion layout', 'Custom liquid code', 'A/B test setup'],
    timeline: '3–5 days',
    price: '$500 – $1,200',
    upsell: '3D Product Models +$300'
  },
  {
    id: 's4',
    name: 'Shopify Speed Optimization',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['Image compression', 'Code minification', 'App audit', 'Core Web Vitals report'],
    timeline: '2–3 days',
    price: '$450 – $900',
    upsell: 'Monthly checkup $100/mo'
  },
  {
    id: 's5',
    name: 'Payment Gateway Integration',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['Stripe/PayPal setup', 'Multi-currency config', 'Testing transactions'],
    timeline: '1–2 days',
    price: '$250 – $500',
    upsell: 'Fraud protection setup +$150'
  },
  {
    id: 's6',
    name: 'Subscription Model Setup',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['Recharge/Bold install', 'Custom flow', 'Customer portal design'],
    timeline: '4–6 days',
    price: '$800 – $1,500',
    upsell: 'Email flows +$250'
  },
  {
    id: 's7',
    name: 'E-commerce SEO Audit',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['Technical audit', 'Keyword strategy', 'Competitor analysis'],
    timeline: '3–4 days',
    price: '$600 – $1,200',
    upsell: 'Implementation +$1,000'
  },
  {
    id: 's8',
    name: 'Custom Checkout Branding',
    category: ServiceCategory.ECOMMERCE,
    deliverables: ['Logo placement', 'Color matching', 'Trust badges'],
    timeline: '1–2 days',
    price: '$300 – $600',
    upsell: 'Post-purchase upsell +$200'
  },

  // 2. Web Development
  {
    id: 's9',
    name: 'Conversion Landing Page',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Lead-gen focus', 'Fast loading', 'Responsive', 'Analytics setup'],
    timeline: '3–5 days',
    price: '$450 – $1,800',
    upsell: 'Email auto-responder $150',
    isPopular: true
  },
  {
    id: 's10',
    name: 'Full Brand Website (Next.js)',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Home/About/Services', 'SEO optimized', 'CMS integration', 'High performance'],
    timeline: '10–14 days',
    price: '$1,800 – $6,200',
    upsell: 'Security package $200/mo'
  },
  {
    id: 's11',
    name: 'SaaS Dashboard MVP',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['React/Next.js', 'Auth setup', 'Database connection', 'Basic UI components'],
    timeline: '14–21 days',
    price: '$3,500 – $8,000',
    upsell: 'Mobile App wrapper +$1,500'
  },
  {
    id: 's12',
    name: 'API Integration Service',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Connect 3rd party tools', 'Data synchronization', 'Error handling'],
    timeline: '2–5 days',
    price: '$600 – $1,500',
    upsell: 'Ongoing API maintenance $100/mo'
  },
  {
    id: 's13',
    name: 'Custom WordPress Theme',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Pixel-perfect dev', 'ACF setup', 'Gutenberg blocks'],
    timeline: '10–15 days',
    price: '$2,000 – $4,500',
    upsell: 'Hosting management $50/mo'
  },
  {
    id: 's14',
    name: 'Web Animation (GSAP/Framer)',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Scroll animations', 'Micro-interactions', 'Performance optimized'],
    timeline: '3–6 days',
    price: '$800 – $2,000',
    upsell: 'Lottie creation +$300'
  },
  {
    id: 's15',
    name: 'Headless CMS Setup',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Sanity/Strapi setup', 'Schema design', 'Frontend connection'],
    timeline: '4–7 days',
    price: '$1,200 – $2,500',
    upsell: 'Content entry training +$200'
  },
  {
    id: 's16',
    name: 'Website Migration',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Platform transfer', 'Zero downtime', 'DNS management'],
    timeline: '2–4 days',
    price: '$500 – $1,200',
    upsell: 'Post-migration audit +$150'
  },
  {
    id: 's17',
    name: 'Portfolio Website',
    category: ServiceCategory.WEB_DEV,
    deliverables: ['Showcase grid', 'About me', 'Contact form', 'Resume download'],
    timeline: '5–7 days',
    price: '$900 – $2,200',
    upsell: 'Blog section +$300'
  },

  // 3. UI/UX
  {
    id: 's18',
    name: 'Mobile App UI Design',
    category: ServiceCategory.UI_UX,
    deliverables: ['Figma source', 'Prototyping', 'Design system', 'Dark mode'],
    timeline: '10–14 days',
    price: '$2,500 – $5,000',
    upsell: 'Logo design +$400'
  },
  {
    id: 's19',
    name: 'Website Redesign',
    category: ServiceCategory.UI_UX,
    deliverables: ['UX audit', 'Modern UI', 'Responsive mockups', 'Asset export'],
    timeline: '7–12 days',
    price: '$1,500 – $4,000',
    upsell: 'Development handover doc +$200'
  },
  {
    id: 's20',
    name: 'Wireframing & Prototyping',
    category: ServiceCategory.UI_UX,
    deliverables: ['Low-fi wireframes', 'User flows', 'Clickable prototype'],
    timeline: '3–5 days',
    price: '$600 – $1,500',
    upsell: 'High-fi design +$1,000'
  },
  {
    id: 's21',
    name: 'Design System Creation',
    category: ServiceCategory.UI_UX,
    deliverables: ['Typography', 'Color palette', 'Component library', 'Usage guide'],
    timeline: '5–8 days',
    price: '$1,200 – $3,000',
    upsell: 'React Component Library +$1,500'
  },
  {
    id: 's22',
    name: 'User Testing Session',
    category: ServiceCategory.UI_UX,
    deliverables: ['Recorded sessions', 'Heatmaps', 'UX Report', 'Action plan'],
    timeline: '3–5 days',
    price: '$500 – $1,200',
    upsell: 'Implementation of fixes +$800'
  },
  {
    id: 's23',
    name: 'Icon Set Design',
    category: ServiceCategory.UI_UX,
    deliverables: ['20 custom icons', 'SVG/PNG export', 'Consistent style'],
    timeline: '2–3 days',
    price: '$300 – $700',
    upsell: 'Animation (Lottie) +$300'
  },
  {
    id: 's24',
    name: 'Pitch Deck Design',
    category: ServiceCategory.UI_UX,
    deliverables: ['15–20 slides', 'Data visualization', 'Brand alignment'],
    timeline: '3–5 days',
    price: '$600 – $1,500',
    upsell: 'Copywriting +$400'
  },

  // 4. Consulting & Fixes
  {
    id: 's25',
    name: 'Hourly Troubleshooting',
    category: ServiceCategory.CONSULTING,
    deliverables: ['Bug fixing', 'CSS tweaks', 'Logic errors', 'Quick consult'],
    timeline: 'Same day – 48h',
    price: '$75 – $190 / hour',
    upsell: 'Retainer package (10hrs) $1,500',
    isPopular: true
  },
  {
    id: 's26',
    name: 'Code Review & Audit',
    category: ServiceCategory.CONSULTING,
    deliverables: ['Security check', 'Performance review', 'Refactoring plan'],
    timeline: '2–3 days',
    price: '$400 – $900',
    upsell: 'Fix implementation (Hourly)'
  },
  {
    id: 's27',
    name: 'Tech Stack Strategy',
    category: ServiceCategory.CONSULTING,
    deliverables: ['Architecture plan', 'Tool selection', 'Scalability roadmap'],
    timeline: '1–2 days',
    price: '$500 – $1,000',
    upsell: 'Vendor management +$300'
  },
  {
    id: 's28',
    name: 'Mentorship Session',
    category: ServiceCategory.CONSULTING,
    deliverables: ['1-on-1 Zoom', 'Career advice', 'Code pair programming'],
    timeline: '1 hour',
    price: '$150 / session',
    upsell: '4-session bundle $500'
  },
  {
    id: 's29',
    name: 'Hack cleanup',
    category: ServiceCategory.CONSULTING,
    deliverables: ['Malware removal', 'Security patching', 'Password reset'],
    timeline: 'Emergency (24h)',
    price: '$300 – $800',
    upsell: 'Monthly firewall +$50'
  },
  {
    id: 's30',
    name: 'Database Optimization',
    category: ServiceCategory.CONSULTING,
    deliverables: ['Query indexing', 'Structure cleanup', 'Speed boost'],
    timeline: '2–4 days',
    price: '$600 – $1,500',
    upsell: 'Backup automation +$100'
  },
  {
    id: 's31',
    name: 'Accessibility (a11y) Fixes',
    category: ServiceCategory.CONSULTING,
    deliverables: ['WCAG audit', 'ARIA labels', 'Keyboard nav fix'],
    timeline: '3–6 days',
    price: '$700 – $2,000',
    upsell: 'Accessibility Statement +$150'
  },
  {
    id: 's32',
    name: 'GDPR/Cookie Compliance',
    category: ServiceCategory.CONSULTING,
    deliverables: ['Cookie banner', 'Policy pages', 'Data request form'],
    timeline: '1–2 days',
    price: '$250 – $500',
    upsell: 'Legal policy writing +$300'
  },

  // 5. SEO & Marketing
  {
    id: 's33',
    name: 'Technical SEO Setup',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['Sitemap', 'Robots.txt', 'Schema markup', 'Meta tags'],
    timeline: '2–3 days',
    price: '$400 – $900',
    upsell: 'Content strategy +$500'
  },
  {
    id: 's34',
    name: 'Local SEO Booster',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['GMB Optimization', 'Citation building', 'Local keywords'],
    timeline: '5–7 days',
    price: '$500 – $1,200',
    upsell: 'Review management +$200'
  },
  {
    id: 's35',
    name: 'Google Analytics 4 Setup',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['Tag Manager', 'Event tracking', 'Conversion goals'],
    timeline: '1–2 days',
    price: '$300 – $600',
    upsell: 'Custom reporting dashboard +$250'
  },
  {
    id: 's36',
    name: 'Email Marketing Template',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['Klaviyo/Mailchimp', 'Responsive design', 'Brand match'],
    timeline: '2–3 days',
    price: '$250 – $500',
    upsell: 'Automation flow setup +$400'
  },
  {
    id: 's37',
    name: 'Social Media Assets',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['Banners', 'Post templates', 'Story highlights'],
    timeline: '3–4 days',
    price: '$400 – $800',
    upsell: 'Canva source files +$100'
  },
  {
    id: 's38',
    name: 'Blog Content Strategy',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['Keyword research', 'Topic calendar (3 mo)', 'Briefs'],
    timeline: '3–5 days',
    price: '$500 – $1,000',
    upsell: 'Article writing (per post) $150'
  },
  {
    id: 's39',
    name: 'PPC Landing Page',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['Ad cohesive copy', 'Fast load', 'Tracking pixels'],
    timeline: '3–4 days',
    price: '$600 – $1,500',
    upsell: 'Ad setup +$300'
  },
  {
    id: 's40',
    name: 'Newsletter Setup',
    category: ServiceCategory.SEO_MARKETING,
    deliverables: ['Sign-up forms', 'Welcome sequence', 'Segmenting'],
    timeline: '2–3 days',
    price: '$300 – $700',
    upsell: 'Weekly management $400/mo'
  },

  // 6. Branding
  {
    id: 's41',
    name: 'Logo Design Package',
    category: ServiceCategory.BRANDING,
    deliverables: ['Primary/Secondary logo', 'Vector files', 'Usage guide'],
    timeline: '5–7 days',
    price: '$500 – $1,500',
    upsell: 'Business card design +$150'
  },
  {
    id: 's42',
    name: 'Brand Identity Suite',
    category: ServiceCategory.BRANDING,
    deliverables: ['Logo', 'Colors', 'Fonts', 'Voice tone', 'Social kit'],
    timeline: '10–14 days',
    price: '$1,500 – $3,500',
    upsell: 'Website reskin +$1,000'
  },
  {
    id: 's43',
    name: 'Rebranding Strategy',
    category: ServiceCategory.BRANDING,
    deliverables: ['Market positioning', 'Competitor audit', 'New direction'],
    timeline: '5–8 days',
    price: '$1,000 – $2,500',
    upsell: 'Full execution (Quote)'
  },
  {
    id: 's44',
    name: 'Copywriting (Web)',
    category: ServiceCategory.BRANDING,
    deliverables: ['Home, About, Services', 'SEO focused', 'Tone matching'],
    timeline: '3–5 days',
    price: '$400 – $1,200',
    upsell: 'Blog posts bundle +$500'
  },
  {
    id: 's45',
    name: 'Business Naming',
    category: ServiceCategory.BRANDING,
    deliverables: ['10 Name options', 'Domain check', 'Trademark check'],
    timeline: '2–3 days',
    price: '$300 – $600',
    upsell: 'Logo design +$400'
  },
  {
    id: 's46',
    name: 'Digital Flyer/Brochure',
    category: ServiceCategory.BRANDING,
    deliverables: ['PDF format', 'Print ready', 'Interactive links'],
    timeline: '2–4 days',
    price: '$200 – $500',
    upsell: 'Email distribution +$100'
  },
  {
    id: 's47',
    name: 'Video Intro/Outro',
    category: ServiceCategory.BRANDING,
    deliverables: ['Logo animation', 'Sound effects', '4K render'],
    timeline: '3–5 days',
    price: '$300 – $800',
    upsell: 'Lower thirds +$150'
  },
  {
    id: 's48',
    name: 'Packaging Design',
    category: ServiceCategory.BRANDING,
    deliverables: ['Dielines', '3D mockup', 'Print files'],
    timeline: '5–8 days',
    price: '$600 – $1,500',
    upsell: 'Label variations +$200'
  },
  {
    id: 's49',
    name: 'Podcast Cover Art',
    category: ServiceCategory.BRANDING,
    deliverables: ['High-res artwork', 'Platform formats', 'Source file'],
    timeline: '2–3 days',
    price: '$150 – $400',
    upsell: 'Social promo tiles +$100'
  },
  {
    id: 's50',
    name: 'Media Kit Creation',
    category: ServiceCategory.BRANDING,
    deliverables: ['Influencer stats', 'Bio', 'Partnership rates', 'PDF'],
    timeline: '3–5 days',
    price: '$300 – $700',
    upsell: 'Outreach email templates +$150'
  }
];
