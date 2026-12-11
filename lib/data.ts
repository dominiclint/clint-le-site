export type Project = {
  slug: string; no: string; name: string; short: string; type: string; tag: string; color: 'nova' | 'morrow' | 'form';
  description: string; brief: string; role: string[]; timeline: string; stack: string[];
  challenge: string; approach: string[]; features: { title: string; text: string }[];
  palette: { name: string; hex: string }[]; type_pair: { heading: string; body: string };
  goals: { value: string; label: string }[]; pages: string[];
};

export const projects: Project[] = [
  {
    slug: 'nova', no: '01', name: 'NOVA / Digital Finance', short: 'NOVA', type: 'Fintech website concept', tag: 'FINTECH', color: 'nova',
    description: 'A bold digital experience for a next-generation finance brand.',
    brief: 'NOVA is an imagined mobile-first money app for young professionals. The brief: make a financial product feel confident and modern without the stiff, corporate tone of a traditional bank.',
    role: ['Brand direction', 'UX & UI design', 'Next.js development', 'Motion'],
    timeline: '3 weeks (concept)', stack: ['Next.js', 'TypeScript', 'CSS animation', 'Vercel'],
    challenge: 'Finance sites usually lean on stock photos and fine print. People hesitate to trust a brand they cannot understand in five seconds, so the page had to explain the product fast and still feel premium.',
    approach: [
      'A single, loud promise in the hero, "Money, moving forward", backed by a live-feeling growth chart so the product is shown, not described.',
      'A strict blue scale with one electric accent so numbers and calls to action always win attention.',
      'Short sections with one idea each: save, send, invest. Every section ends in the same action.',
      'Plain-language microcopy. No jargon above a Grade 8 reading level.',
    ],
    features: [
      { title: 'Animated balance chart', text: 'Bars and figures animate into view as the visitor scrolls, making growth feel tangible.' },
      { title: 'Feature tour', text: 'Tabbed walkthrough of saving, sending and investing with device mockups.' },
      { title: 'Pricing clarity', text: 'A single transparent plan table with no hidden-fee asterisks.' },
      { title: 'Trust strip', text: 'Security, licensing and support information placed where doubt appears, not buried in the footer.' },
      { title: 'Sticky sign-up bar', text: 'A calm, persistent call to action that appears after the first scroll.' },
      { title: 'Fully responsive', text: 'Designed phone-first, then expanded for tablet and desktop.' },
    ],
    palette: [{ name: 'Midnight', hex: '#14233D' }, { name: 'Cobalt', hex: '#3158A1' }, { name: 'Signal', hex: '#426BE7' }, { name: 'Mist', hex: '#F7F7F4' }],
    type_pair: { heading: 'Bold grotesque, tight tracking', body: 'Clean sans for figures and body' },
    goals: [{ value: '5s', label: 'To understand the product' }, { value: '1', label: 'Primary action per screen' }, { value: '<2s', label: 'Target load time' }],
    pages: ['Home', 'Features', 'Pricing', 'Security', 'Help centre', 'Sign up'],
  },
  {
    slug: 'morrow', no: '02', name: 'Morrow / Skin Studio', short: 'Morrow', type: 'Beauty & e-commerce concept', tag: 'E-COMMERCE', color: 'morrow',
    description: 'A calm, editorial storefront built around product discovery.',
    brief: 'Morrow is an imagined small-batch skincare label. The brief: a store that feels like a magazine spread, but still gets a first-time visitor from landing to checkout in a few taps.',
    role: ['Art direction', 'Store UX', 'UI design', 'Front-end build'],
    timeline: '4 weeks (concept)', stack: ['Next.js', 'Shopify-ready structure', 'Paystack / Stripe ready', 'Image optimisation'],
    challenge: 'Beauty shoppers want to browse slowly, yet most stores rush them into grids of identical tiles. Morrow needed a rhythm that felt unhurried while keeping the buy path obvious.',
    approach: [
      'Warm, paper-like neutrals and a serif accent to give the brand a human voice.',
      'Products introduced through routines ("Morning", "Evening", "Reset") instead of a flat catalogue.',
      'Generous white space around each product so the packaging can breathe.',
      'A quiz-style "Find your ritual" entry point that narrows choices to three recommended products.',
    ],
    features: [
      { title: 'Routine builder', text: 'Visitors assemble a morning or evening routine and see the bundle total update live.' },
      { title: 'Product pages that sell', text: 'Ingredients, how-to-use, skin-type fit and reviews sit in tidy tabs above the fold.' },
      { title: 'Slide-in cart', text: 'Adding to bag never pulls you off the page. Free-shipping progress sits at the top.' },
      { title: 'Ingredient glossary', text: 'Plain-English explanations that build trust and support organic search traffic.' },
      { title: 'Journal', text: 'An editorial blog layout for skincare guides, built to grow with the brand.' },
      { title: 'Fast image handling', text: 'Responsive, lazy-loaded product imagery keeps a photo-heavy store quick.' },
    ],
    palette: [{ name: 'Clay', hex: '#D9CBB9' }, { name: 'Linen', hex: '#E9DFD2' }, { name: 'Umber', hex: '#27231F' }, { name: 'Sage', hex: '#9EAF9A' }],
    type_pair: { heading: 'Tight grotesque with italic serif accents', body: 'Quiet, readable sans' },
    goals: [{ value: '3', label: 'Taps from landing to cart' }, { value: '3', label: 'Products in each quiz result' }, { value: '100%', label: 'Mobile-first layouts' }],
    pages: ['Home', 'Shop', 'Product', 'Find your ritual', 'Journal', 'Cart & checkout'],
  },
  {
    slug: 'form', no: '03', name: 'Form / Architecture', short: 'Form', type: 'Studio website concept', tag: 'CREATIVE STUDIO', color: 'form',
    description: 'A confident portfolio for a design-led architecture practice.',
    brief: 'Form is an imagined architecture and interiors studio. The brief: let the work lead, keep the interface almost invisible, and make enquiring feel as considered as the buildings.',
    role: ['Concept & layout', 'Portfolio UX', 'Development', 'Case-study templates'],
    timeline: '2 weeks (concept)', stack: ['Next.js', 'Dynamic routes', 'Static generation', 'CSS grid'],
    challenge: 'Architecture sites often bury great work behind slow galleries. The challenge was a portfolio that loads fast, reads like an editorial, and still converts enquiries.',
    approach: [
      'An oversized, calm headline and a single angular shape to echo structure and shadow.',
      'Case studies built from one flexible template, so new projects take minutes to publish.',
      'A muted green-grey palette that lets photography carry the colour.',
      'An enquiry form that asks for project type, location and budget range up front.',
    ],
    features: [
      { title: 'Project index', text: 'Filter by residential, commercial or interiors with instant, no-reload transitions.' },
      { title: 'Case-study template', text: 'Brief, plans, materials and credits in a reusable, beautiful layout.' },
      { title: 'Studio & team', text: 'People pages that make the practice feel approachable.' },
      { title: 'Enquiry flow', text: 'A short structured form that qualifies leads before the first call.' },
      { title: 'Press & awards', text: 'A quiet credibility wall that lets recognition speak.' },
      { title: 'Accessible by default', text: 'Strong contrast, keyboard navigation and readable type scales.' },
    ],
    palette: [{ name: 'Lichen', hex: '#D6E1D8' }, { name: 'Slate', hex: '#536A5D' }, { name: 'Fog', hex: '#9EAFA1' }, { name: 'Ink', hex: '#1D2B25' }],
    type_pair: { heading: 'Tall grotesque with italic serif', body: 'Neutral sans with generous leading' },
    goals: [{ value: '1', label: 'Template for every project' }, { value: '4', label: 'Fields in the enquiry form' }, { value: 'AA', label: 'Accessibility target' }],
    pages: ['Home', 'Projects', 'Project detail', 'Studio', 'Journal', 'Contact'],
  },
];

export type Service = {
  slug: string; icon: 'globe' | 'zap' | 'bag' | 'layers' | 'code' | 'spark'; title: string; blurb: string; detail: string;
  deliverables: string[]; idealFor: string; timeline: string; illo: 'business' | 'landing' | 'store' | 'portfolio' | 'wordpress' | 'redesign';
};
export const services: Service[] = [
  { slug: 'business-websites', icon: 'globe', title: 'Business websites', illo: 'business',
    blurb: 'Distinctive, credible websites that make your business look its best and turn visitors into enquiries.',
    detail: 'Your website is often the first thing a customer sees. I design a clear, confident multi-page site that explains what you do, proves you can be trusted and makes contacting you effortless.',
    deliverables: ['Up to 8 custom-designed pages', 'Mobile-first responsive layouts', 'Contact form and WhatsApp click-to-chat', 'Basic SEO and social-share setup', 'Speed and image optimisation', 'Launch support and a handover walkthrough'],
    idealFor: 'Service companies, churches, schools, clinics, restaurants and organisations.', timeline: '2 to 4 weeks' },
  { slug: 'landing-pages', icon: 'zap', title: 'Landing pages', illo: 'landing',
    blurb: 'Focused pages designed to communicate your offer clearly and move people to take action.',
    detail: 'One page, one goal. I shape the story, the layout and the call to action around a single result: sign-ups, bookings, downloads or sales.',
    deliverables: ['Conversion-focused copy structure', 'Custom hero and section design', 'Lead form or payment-link integration', 'Analytics and pixel-ready setup', 'A/B-ready sections', 'Fast load on mobile data'],
    idealFor: 'Product launches, events, ad campaigns, courses and digital products.', timeline: '5 to 10 days' },
  { slug: 'ecommerce', icon: 'bag', title: 'E-commerce stores', illo: 'store',
    blurb: 'Beautiful, intuitive online stores that make browsing and buying feel effortless.',
    detail: 'A store should feel as good as the products it sells. I design the browsing, product pages and checkout so customers find what they want and finish the purchase.',
    deliverables: ['Shop, category and product page design', 'Cart and checkout flow', 'Local and international payment setup', 'Product import and inventory-ready structure', 'Order email templates', 'Training so you can manage the store yourself'],
    idealFor: 'Fashion, beauty, print and merchandise brands, and anyone selling physical or digital goods.', timeline: '3 to 6 weeks' },
  { slug: 'portfolio-sites', icon: 'layers', title: 'Portfolio & personal sites', illo: 'portfolio',
    blurb: 'A memorable online home for your work, your story, and the opportunities you want.',
    detail: 'For creatives and professionals who need a place that shows their work properly. I build a portfolio that feels like you and makes it easy for the right people to get in touch.',
    deliverables: ['Custom case-study templates', 'About and story page', 'Gallery with fast image loading', 'Contact and booking links', 'Easy content updates', 'Your own domain connected'],
    idealFor: 'Designers, photographers, consultants, musicians and job-seekers.', timeline: '1 to 3 weeks' },
  { slug: 'wordpress-custom', icon: 'code', title: 'WordPress & custom builds', illo: 'wordpress',
    blurb: 'Flexible WordPress experiences or custom-coded websites built around your goals.',
    detail: 'Need to edit content yourself? WordPress is the right fit. Need something unique and fast? A custom Next.js build is. I help you choose, then build it properly.',
    deliverables: ['Custom theme or fully coded Next.js site', 'Editable content blocks', 'Plugin and integration setup', 'Security and backup basics', 'Performance tuning', 'Documentation for your team'],
    idealFor: 'Teams that need editing control, or products that need custom features.', timeline: '3 to 8 weeks' },
  { slug: 'redesigns', icon: 'spark', title: 'Website redesigns', illo: 'redesign',
    blurb: 'A fresh visual direction, clearer user journeys, and a more polished digital presence.',
    detail: 'If your site looks dated or confuses visitors, we keep what works and rebuild what does not. I audit what you have, then redesign it for clarity and impact.',
    deliverables: ['Website and UX audit', 'New visual direction and design system', 'Improved navigation and page structure', 'Content refresh guidance', 'Redirect plan to protect search rankings', 'Rebuild and launch'],
    idealFor: 'Established businesses whose site no longer matches the quality of their work.', timeline: '3 to 6 weeks' },
];

export const packages = [
  { name: 'Launch', tag: 'For a sharp first presence', price: 'Quote on request', points: ['1 to 3 custom pages or a landing page', 'Mobile-first design', 'Contact form and WhatsApp button', 'Basic SEO', '1 round of revisions', '2 weeks support after launch'], featured: false },
  { name: 'Business', tag: 'Most popular', price: 'Quote on request', points: ['Up to 8 custom pages', 'Brand-aligned design system', 'Blog or news section', 'SEO and analytics setup', '2 rounds of revisions', '30 days support after launch'], featured: true },
  { name: 'Store', tag: 'For selling online', price: 'Quote on request', points: ['Full shop, cart and checkout', 'Payment gateway integration', 'Product and inventory setup', 'Order notifications', '2 rounds of revisions', '30 days support and training'], featured: false },
];

export const processSteps = [
  { n: '01', title: 'Discover', time: 'Days 1 to 3', text: 'We get clear on your business, audience, goals, and what your website needs to achieve.',
    points: ['A short call or WhatsApp chat about your goals', 'A project questionnaire covering audience, competitors and content', 'Scope, timeline and a written proposal', 'Deposit to reserve your slot'], youGet: 'A clear project brief and a fixed scope.' },
  { n: '02', title: 'Design', time: 'Days 4 to 12', text: 'I shape the visual direction and user experience into something distinctive and purposeful.',
    points: ['Sitemap and page structure', 'Mood direction, colour and type choices', 'Key page designs, desktop and mobile', 'Feedback rounds until you love it'], youGet: 'Approved designs you can click through.' },
  { n: '03', title: 'Build', time: 'Days 13 to 24', text: 'Your design becomes a responsive, polished website that works across devices.',
    points: ['Clean, fast code or WordPress build', 'Forms, integrations and animations', 'Testing on phones, tablets and desktops', 'Content loaded and proofread'], youGet: 'A working site on a private preview link.' },
  { n: '04', title: 'Launch', time: 'Days 25 to 30', text: 'We test, refine, and get your new digital home ready to meet the world.',
    points: ['Final checks for speed, links and SEO', 'Domain and hosting connection', 'Go-live and monitoring', 'A walkthrough so you can manage it'], youGet: 'A live website and ongoing support.' },
];

export const faqs = [
  { q: 'How long does a website take?', a: 'A landing page can be live in under two weeks. A full business website usually takes two to four weeks, and a store three to six, depending on how quickly we can swap feedback and content.' },
  { q: 'What do you need from me to start?', a: 'Your logo and brand colours if you have them, a short description of the business, and any photos or text you want to use. If you have none of these, I can guide you on what to prepare.' },
  { q: 'Can I update the site myself afterwards?', a: 'Yes. For sites that need frequent edits I use WordPress or a simple content setup, and I walk you through it. Nothing is locked away from you.' },
  { q: 'Do you handle domain and hosting?', a: 'I can recommend and set up both, or work with what you already have. You always own your domain and your content.' },
  { q: 'How does payment work?', a: 'A deposit reserves your slot, and the balance is split across milestones. I send a written proposal with the full scope before any money changes hands.' },
  { q: 'What if I need changes after launch?', a: 'Every package includes a support window. After that I offer small monthly care plans or one-off updates.' },
];

export const principles = [
  { title: 'Clarity first', text: 'If a visitor cannot tell what you do in five seconds, nothing else on the page matters.' },
  { title: 'Details are the design', text: 'Spacing, type and motion decide whether a site feels premium. I sweat them.' },
  { title: 'Built to perform', text: 'Beautiful sites that load slowly lose people. Speed is part of the brief.' },
  { title: 'Honest collaboration', text: 'Fixed scopes, clear timelines and plain-language updates. No surprises.' },
];
