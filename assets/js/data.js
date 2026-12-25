/* ============================================================
   Avora Brands, site content
   Images are served from the live site so nothing has to be re-uploaded.
   ============================================================ */
const IMG = 'images/';
const img = (f) => IMG + encodeURI(f);

window.SITE = {
  phone: '+91 90194 40645',
  phoneRaw: '919019440645',
  email: 'hello.avorabrands@gmail.com', // TODO: switch to hello@avorabrands.in once the domain inbox is live (also update the JSON-LD email in index.html and contact.html)
  address: 'HSR Layout, Bengaluru, Karnataka 560102',
  addressMadanapalle: 'Kuravanka, Madanapalle, Andhra Pradesh',
  // GST number for invoices. Leave empty if not GST-registered; invoices then show no GSTIN.
  gstin: '',
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
  instagram: 'https://www.instagram.com/avorabrands',
  linkedin: 'https://www.linkedin.com/company/124923992/',
  // Project enquiries, internship applications and the newsletter are emailed through Web3Forms.
  // This access key decides which inbox receives them (hello.avorabrands@gmail.com).
  // It is meant to be visible in website code. To change the inbox, create a new key at web3forms.com.
  web3formsKey: '41ce5060-83f4-4e5b-9f97-0274f36831b9'
};

window.wa = (msg) => `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(msg)}`;

window.CLIENT_LOGOS = [
  ['logo-northbean.webp', 'NorthBean Interiors'], ['logo-tiara.webp', 'VTIARA Hair & Skin Clinic'], ['logo-mist.webp', 'MiST Unisex Salon'],
  ['logo-localservice.webp', 'Local Service Finder'], ['logo-swagat.webp', 'Swagat Stay'], ['logo-innovision.webp', 'Innovision'],
  ['logo-nijam.webp', 'Nijam Maa Naijam'], ['logo-vydehi.webp', 'Vydehi Institute of Medical Sciences'], ['logo-reddypavan.webp', 'Reddy Pavan']
].map(([f, n]) => ({ src: img(f), name: n }));

window.CATS = {
  branding: 'Branding & Identity', website: 'Website Design', app: 'Mobile App Design', graphic: 'Graphic & Print', social: 'Social Media'
};

window.PROJECTS = [
  {
    id: 'mist-salon', client: 'MiST Unisex Salon', title: 'A premium salon, now bookable online', cat: 'website',
    live: 'https://mistunisexsalon.com',
    cover: img('mist-home.webp'), gallery: ['mist-about.webp', 'mist-services.webp', 'mist-why.webp'].map(img),
    summary: 'A website for a premium unisex salon in Kurnool covering hair, skin, makeup, bridal and clinical treatments, with online appointment booking.',
    outcome: 'A salon site that feels as premium as the studio',
    industry: 'Beauty & Wellness', services: 'Website Design, Appointment Booking, Brand Styling', timeline: 'Live now', year: '2026',
    overview: 'MiST is a unisex salon, PMU and laser studio in Kurnool, Andhra Pradesh. They wanted a website that matched the calm, elegant feel of the studio and made it easy for new clients to book.',
    challenge: 'A salon sells a feeling before it sells a service. The site had to look premium, explain a wide range of treatments clearly, and still lead visitors to one action: booking an appointment.',
    solution: 'We designed a warm, editorial look in deep maroon and rose, led by a full-screen studio hero and a clear promise. Services are grouped into signature categories, a short "Why choose MiST" section builds trust, and a booking popup is one tap away from every page.',
    results: [['Booking', 'Appointment form on every page'], ['Services', 'Ten categories, clearly grouped'], ['Look', 'Premium maroon and rose brand feel'], ['Reach', 'Call, map and WhatsApp always one tap away']],
    deliverables: ['Responsive website design', 'Hero and brand styling', 'Services showcase', 'Appointment booking popup', 'Gallery and reviews sections', 'Contact, map and WhatsApp shortcuts']
  },
  {
    id: 'vtiara-web', client: 'VTIARA Hair & Skin Clinic', title: 'A skin clinic, one tap from a consultation', cat: 'website',
    live: 'https://vtiaraclinic.com',
    cover: img('vtiara-home.webp'), gallery: ['vtiara-branch.webp', 'vtiara-expert.webp', 'vtiara-book.webp'].map(img),
    summary: 'A website for a dermatologist-led hair and skin clinic in Bengaluru, covering treatments, two branches and online appointment booking.',
    outcome: 'From treatment search to booked consultation',
    industry: 'Healthcare & Wellness', services: 'Website Design, Appointment Booking, Treatment Pages', timeline: 'Live now', year: '2026',
    overview: 'VTIARA Hair & Skin Clinic has branches in Indiranagar and on New BEL Road, Bengaluru. They needed a website that explains their hair and skin treatments clearly and makes it easy to book a consultation.',
    challenge: 'The clinic offers a long list of treatments, and patients want to know who will treat them before they book. The site had to make the right treatment easy to find, build trust, and lead visitors to one action: booking an appointment.',
    solution: 'We designed a clean, clinical look in navy, teal and white, led by a hero slider for key treatments. Treatments are grouped by concern, the specialist and both branches have their own space, and booking, call and WhatsApp stay within reach.',
    results: [['Booking', 'Popup and full appointment form'], ['Treatments', 'Grouped by hair and skin concern'], ['Branches', 'Indiranagar and New BEL Road pages'], ['Reach', 'Call and WhatsApp always one tap away']],
    deliverables: ['Responsive website design', 'Hero slider and brand styling', 'Treatment pages and menu', 'Appointment booking popup and form', 'Specialist and results sections', 'Branch pages and maps']
  },
  {
    id: 'convertly', client: 'Avora Convertly', title: 'Free file tools that run in the browser', cat: 'website',
    live: 'https://convertly.avorabrands.in',
    cover: img('convertly-home.webp'), gallery: ['convertly-tools.webp', 'convertly-tool.webp', 'convertly-dark.webp'].map(img),
    short: 'Our free file converter for students, with 47 browser tools.',
    summary: 'Our own free file converter for students: 47 tools for PDF, Word, slides, images, audio and video, with no sign-up and no uploads.',
    outcome: 'Study files in the right format, in a few clicks',
    industry: 'Education & Productivity', services: 'Web App Design, Development, SEO', timeline: 'Live now', year: '2026',
    overview: 'Avora Convertly is our own product: a free file converter built for students. It covers the formats students deal with every day, from PDFs and Word files to slides, images, audio and video.',
    challenge: 'Most free converters are slow, full of ads, add watermarks or ask for an account, and students upload their files without knowing where they go. Convertly had to be fast, honest about what each tool does, and keep files private.',
    solution: 'We built a clean web app where every conversion runs in the browser, so files are never uploaded. A single drop zone suggests the right tools, every tool is labelled full support, basic layout or demo, and each one gets its own page with steps, uses and FAQs so students can find it on Google.',
    results: [['Tools', '47 free converters and study tools'], ['Privacy', 'Files convert on the device, never uploaded'], ['Access', 'No sign-up, no watermark, no daily limit'], ['Search', 'A page for every tool, with steps and FAQs']],
    deliverables: ['Web app design and development', 'Drop-zone converter and tool finder', 'Tool pages with steps and FAQs', 'Light and dark mode', 'Privacy, terms and help pages', 'SEO and link previews']
  },
  {
    id: 'tiara', client: 'VTIARA Hair & Skin Clinic', title: 'Clinical trust, in a thumb-stopping ad', cat: 'social',
    cover: img('tiara-social1.webp'), gallery: ['tiara-social2.webp', 'tiara-social3.webp', 'tiara-social4.webp'].map(img),
    short: 'Instagram and display ads for an Indiranagar skin clinic.',
    summary: 'Instagram and display ad creatives for three treatment campaigns at an Indiranagar dermatology clinic.',
    outcome: 'Turning scrolls into skin consultations',
    industry: 'Healthcare & Wellness', services: 'Social Media Ads, Instagram Creatives, Display Banners', timeline: '2 weeks', year: '2026',
    overview: 'VTIARA Hair & Skin Clinic in Indiranagar, Bengaluru treats hair fall, pigmentation and ageing skin. They needed a set of ad creatives that would turn Instagram scrollers into booked consultations.',
    challenge: 'Healthcare feeds are crowded and trust is everything. Each creative had to feel clinically credible and emotionally reassuring at the same time, while staying true to the clinic\'s calm, premium look.',
    solution: 'We built benefit-led creatives for each treatment: a clear headline, a clinical proof point and one consultation CTA. Every concept was cut for Instagram feed, stories, Facebook and display sizes.',
    results: [['Campaigns', '3 treatment campaigns'], ['Speed', 'Approved and live within 2 weeks'], ['Formats', 'Feed, story, Facebook & display'], ['Focus', 'One consultation CTA per creative']],
    deliverables: ['Instagram post creatives', 'Story creatives', 'Facebook & display banners', 'Hair-fall campaign', 'Anti-ageing & skin campaign', 'Pigmentation campaign']
  },
  {
    id: 'wanderly', client: 'Wanderly Travels', title: 'Beautiful photos, finally one brand', cat: 'social',
    cover: img('img-social.webp'), gallery: [],
    summary: 'A cohesive Instagram system for a travel brand: 12 post templates, stories, reel covers and a content guide.',
    outcome: 'One travel story across every post',
    industry: 'Travel & Tourism', services: 'Social Media Design, Templates', timeline: '2 weeks', year: '2026',
    overview: 'Wanderly Travels had stunning destination photography but no visual consistency across their social channels. The feed looked unpolished, and that was costing them followers and brand partnerships. They asked us to turn their social presence into one cohesive brand story.',
    challenge: 'Beautiful photos alone weren\'t enough. Without a shared look, the brand came across as amateur and missed the collaboration opportunities it deserved.',
    solution: 'We created a visual system with 12 reusable templates, a warm-golden colour palette and a content calendar structure, so every post, story and reel now looks like it comes from the same brand.',
    results: [['Identity', 'Adventure-driven brand look delivered'], ['Language', 'Travel visual language established'], ['Consistency', 'Same look across every touchpoint'], ['Approval', 'Approved on first presentation']],
    deliverables: ['Instagram post templates (12)', 'Story templates (6)', 'Reel cover templates (4)', 'Brand content guide', 'Highlight covers', 'Bio & profile optimisation']
  },
  {
    id: 'veluguvani', client: 'Sri Veluguvani', title: '64 pages of Telugu storytelling, every month', cat: 'graphic',
    cover: img('veluguvani1.webp'), gallery: [img('veluguvani2.webp')],
    short: 'Covers and 64-page layouts for a Telugu monthly magazine.',
    summary: 'Cover design and 64-page inner layouts for a Telugu political and social monthly from Annamayya District.',
    outcome: 'Telugu news, beautifully told each month',
    industry: 'Media & Publishing', services: 'Magazine Covers, Editorial Layout, Print Production', timeline: 'Monthly, ongoing', year: '2026',
    overview: 'Sri Veluguvani is a PRGI-registered Telugu monthly (Rajakeeyam · Samajikam · Masapatrika) published from Annamayya District, Andhra Pradesh. We design every cover and every inner page.',
    challenge: 'Each edition needs a fresh, culturally rooted cover that reflects the month, from Sankranti to election features, while the magazine still looks like one brand on the stand.',
    solution: 'A strong typographic identity built on Telugu script, a fixed masthead system and modular inner grids that keep text-heavy editorial pages readable and visual.',
    results: [['Cadence', 'A new edition every month'], ['Scale', '64 pages laid out per issue'], ['Print', 'PRGI-registered, press-ready files'], ['Relationship', 'Ongoing monthly partnership']],
    deliverables: ['Cover design (per edition)', '64-page inner layouts', 'Table of contents', 'Advertisement pages', 'Press-ready PDFs']
  },
  {
    id: 'bhaktilok', client: 'Bhaktilok', title: 'A sacred space in your pocket', cat: 'app',
    cover: img('img-bhaktilok-1.webp'), gallery: ['img-bhaktilok-2.webp', 'img-bhaktilok-3.webp', 'img-bhaktilok-4.webp', 'img-bhaktilok-6.webp', 'img-bhaktilok-7.webp'].map(img),
    summary: 'A saffron-and-cream app for mantras, bhajans, aartis, ringtones and spiritual alarms.',
    outcome: 'Daily devotion, from mantra to aarti',
    industry: 'Spiritual & Devotional', services: 'Mobile App Design, UX Research', timeline: '8 weeks', year: 'Jun 2026',
    overview: 'Bhaktilok brings mantras, bhajans, aartis, ringtones and spiritual alarms into one app. We created a warm, sacred UI that is easy for every generation.',
    challenge: 'Many sections, one peaceful experience. Content had to be easy to find without the app feeling busy, and support Hindi typography.',
    solution: 'A saffron-and-cream visual language rooted in Indian spiritual aesthetics, with distinct sections for Mantras, Bhajans, Aarti and Alarms and clear iconography.',
    results: [['Scope', 'App designed end-to-end'], ['Language', 'Hindi typography support'], ['Experience', 'Calm, focused navigation'], ['Review', 'Positive user feedback in testing']],
    deliverables: ['App UI (iOS + Android)', 'Mantra & aarti player', 'Spiritual alarm flow', 'Component library', 'Figma prototype']
  },
  {
    id: 'localservice-brand', client: 'Local Service Finder', title: 'From logo to toolbox, one trusted crew', cat: 'branding',
    cover: img('lsf-brand-1.webp'), gallery: ['lsf-brand-2.webp', 'lsf-brand-3.webp', 'lsf-brand-4.webp', 'lsf-brand-5.webp', 'lsf-brand-6.webp'].map(img),
    summary: 'Identity for a hyperlocal services platform, from logo to toolboxes and staff uniforms.',
    outcome: 'Trust from the office to the doorstep',
    industry: 'Local Services', services: 'Branding, Stationery, Merchandise', timeline: '4 weeks', year: 'Aug 2025',
    overview: 'Local Service Finder connects homeowners with trusted plumbers, electricians, cleaners and carpenters. The brand had to feel reliable to customers and something providers are proud to wear.',
    challenge: 'Local marketplaces often look generic and untrustworthy. This brand would live on phones, office stationery and on the field, on toolboxes and polo shirts.',
    solution: 'A complete system: logo and palette, business cards, letterhead, ID cards and lanyards, branded toolboxes and staff polos, consistent from office to doorstep.',
    results: [['Approval', 'Approved on first presentation'], ['Touchpoints', 'Office, field and digital'], ['Print', 'Production-ready stationery'], ['Merch', 'Toolbox & uniform designs']],
    deliverables: ['Logo & mark', 'Business cards', 'Letterhead & envelope', 'ID card & lanyard', 'Branded toolbox', 'Staff uniforms']
  },
  {
    id: 'localservice-web', client: 'Local Service Finder', title: 'Finding local help, minus the stress', cat: 'website',
    cover: img('lsf-web-thumb.webp'), gallery: ['lsf-web-1.webp', 'lsf-web-2.webp', 'lsf-web-3.webp', 'lsf-web-4.webp', 'lsf-web-5.webp', 'lsf-web-6.webp'].map(img),
    short: 'Website for finding, booking and paying local service providers.',
    summary: 'A multi-page website covering discovery, provider profiles, booking and payments.',
    outcome: 'Trusted local help, booked in minutes',
    industry: 'Hyperlocal & On-demand', services: 'Website UI/UX, Prototyping, Design System', timeline: '5 weeks', year: 'Sep 2025',
    overview: 'For the same platform, we designed the full website: service discovery, provider profiles, booking, secure payment, booking management and account settings.',
    challenge: 'Finding someone trustworthy at short notice is stressful. The site needed to make discovery, comparison and booking feel safe for a first-time visitor.',
    solution: 'Clear category pages, provider profiles with trust signals, a short booking-to-payment flow and a responsive design system shared across every page.',
    results: [['Scope', '6+ pages designed'], ['Flow', 'Booking & payment completed'], ['Approval', 'Approved on first presentation'], ['System', 'Responsive design system']],
    deliverables: ['Homepage & landing pages', 'Category & provider pages', 'Booking & payment flow', 'Bookings management', 'Account & settings', 'Responsive design system']
  },
  {
    id: 'swagat', client: 'Swagat Stay', title: 'A PG search that feels like coming home', cat: 'app',
    cover: img('swagat-thumb.webp'), gallery: ['img-swagat-1.webp', 'img-swagat-2.webp', 'img-swagat-3.webp', 'img-swagat-4.webp', 'img-swagat-5.webp', 'img-swagat-6.webp'].map(img),
    short: 'Mobile app for finding and booking PG and rental stays.',
    summary: 'Mobile app for a PG and rental-stay platform with smart search and simple booking.',
    outcome: 'Finding a PG stay, made stress-free',
    industry: 'Real Estate & Hospitality', services: 'Mobile App Design, UX Research', timeline: '6 weeks', year: 'Apr 2026',
    overview: 'Swagat Stay helps students and working professionals find PGs and rentals across India. The app had to feel warm, like finding a home, not just a room.',
    challenge: 'Searching for a stay is stressful and listings are overwhelming. Users needed fast filters and confidence before they book.',
    solution: 'Smart search with location filters, clear property cards with pricing up front, and a warm yellow-gold palette that feels familiar and trustworthy.',
    results: [['Testing', 'Booking flow validated with users'], ['Search', 'Clean search & filter UX'], ['Brand', 'Warm, trustworthy look'], ['Handoff', 'Ready for development']],
    deliverables: ['App UI (iOS + Android)', 'Search & filters', 'Booking & checkout', 'Component library', 'Figma prototype', 'App Store graphics']
  },
  {
    id: 'vydehi', client: 'Vydehi Institute of Medical Sciences', title: '30+ course brochures, one recognisable look', cat: 'graphic',
    cover: img('vydehi-thumb.webp'), gallery: ['vydehi-cover.webp', 'vydehi-page-2.webp', 'vydehi-page-3.webp', 'vydehi-page-4.webp', 'vydehi-page-5.webp'].map(img),
    summary: 'Admission brochures for 30+ allied-health and medical courses at a leading Bengaluru teaching hospital.',
    outcome: 'Helping students choose their career',
    industry: 'Healthcare Education', services: 'Brochure Design, Course Collaterals, Print-ready Files', timeline: 'Ongoing', year: '2026',
    overview: 'Vydehi Institute of Medical Sciences & Research Centre in Whitefield, Bengaluru offers a wide range of allied-health and medical programmes. For the 2026–27 admissions we designed the course collaterals: 30+ brochures, one for every course, from B.Sc Neuroscience Technology onwards.',
    challenge: 'Every course has a lot to say: eligibility, duration, career paths, global mobility, salary ranges, facilities and higher-study options. Students and parents need to find the essentials fast, and 30+ brochures still had to feel like one institution.',
    solution: 'We built a single brochure system in Vydehi maroon, cream and navy: a bold cover with the course name and admission year, a duration and eligibility strip, then icon-led pages for careers, skills, salary tables and facilities. Each new course drops into the same template, so the whole set stays consistent and quick to produce.',
    results: [['Scale', '30+ course brochures in one system'], ['Format', '5-page A4, print & digital ready'], ['Clarity', 'Duration and eligibility up front'], ['Consistency', 'One look across every course']],
    deliverables: ['Course brochure template', '30+ course brochures', 'Cover & admission design', 'Career & salary infographics', 'Print-ready PDFs', 'Digital versions for WhatsApp & web']
  },
  {
    id: 'thumbnails', client: 'Food & travel creators', title: 'Designed to win the one-second scroll', cat: 'graphic',
    cover: img('thumbnails1.webp'), gallery: [img('thumbnails2.webp')],
    summary: 'YouTube thumbnails and billboard creatives for food-content and travel-vlog creators.',
    outcome: 'Thumbnails that earn the click',
    industry: 'Digital & Outdoor Media', services: 'YouTube Thumbnails, Billboard Creatives', timeline: 'Per project', year: '2026',
    overview: 'We design YouTube thumbnails and outdoor hoardings for food and travel creators, where a design has under a second to make someone stop.',
    challenge: 'Thumbnails compete in a crowded feed; billboards are read from a moving vehicle. Both need bold type, sharp composition and instant hierarchy.',
    solution: 'Cinematic photography, bold display type and high-contrast colour, tuned separately for a phone-sized feed and a highway-sized hoarding.',
    results: [['Formats', 'YouTube & billboard'], ['Readability', 'Designed for a one-second glance'], ['Files', 'Print & digital ready'], ['Approval', 'Approved in the first revision']],
    deliverables: ['YouTube thumbnail series', 'Billboard / hoarding creatives', 'Social cut-downs', 'Print-ready files']
  }
];

window.TEAM = {
  founder: { name: 'Reddy Pavan M', role: 'Founder & CEO', img: img('founder.webp') },
  cofounders: [
    { name: 'Namratha E', role: 'Co-Founder & Creative Director', img: img('about-namratha.webp') }
  ],
  team: [
    { name: 'Praveen Devarakonda', role: 'Co-Founder & Technical Lead', img: img('about-praveen-v2.webp') },
    { name: 'Vignesh', role: 'Business Manager', img: img('about-vignesh-v2.webp') }
  ]
};

window.REVIEWS = [
  { name: 'Lasya Priya', text: 'We had a great experience with Avora Brands while working on our website. The team understood our requirements well and created a website that looks clean, professional, and easy to navigate. Communication was smooth throughout the process, and we\'re happy with the outcome.', color: '#0E7FB8' },
  { name: 'Jaya Kumar', text: 'We approached Avora Brands for packaging design and were really impressed with their creativity. They gave our products a much better visual appeal and paid attention to even the smallest details. Great team to work with!', color: '#C2571A' },
  { name: 'Nandini Arava', text: 'Avora Brands did a wonderful job bringing our brand vision to life. Their creative approach, attention to detail, and understanding of what we wanted really stood out. The final branding came out beautifully, and the overall experience was great.', color: '#B8347F' },
  { name: 'Mobeena', text: 'Had a great experience visiting Avora Brands! The atmosphere was welcoming, the team was friendly and professional, and everything was well organized. Really impressed with their work. Wishing the entire team great success..', color: '#4B5BD0' },
  { name: 'Janagam Hemu', text: 'Very satisfied with Avora Brands. Great communication, professional service, and outstanding quality. The entire process was smooth and hassle-free. Would definitely recommend them to others.', color: '#E2475B' },
  { name: 'Devarakonda Janardhan', text: 'Great experience with Avora Brands. Professional team and quality work. Highly recommended.', color: '#2F6FD6' },
  { name: 'Sanjay K', text: 'I really liked the website\'s design and smooth user experience. It reflects professionalism and creativity. Wishing the Avora Brands team great success in helping businesses build strong digital identities.', color: '#7A4DD8' },
  { name: 'Taarak Brothers', text: 'They give best solution for our business thank you', color: '#0F8A6A' }
];

window.POSTS = [
 {
  "id": "website-build",
  "title": "How We Build Fast Websites for Small Businesses",
  "cat": "Web Design",
  "excerpt": "Why simple builds, light images and clean SEO basics matter more than fancy tools, with lessons from our own site and the MiST Unisex Salon site.",
  "author": "Praveen Devarakonda",
  "role": "Co-Founder & Technical Lead",
  "date": "2026-11-24",
  "img": "images/post-website.webp",
  "read": "5 min read"
 },
 {
  "id": "brand-identity",
  "title": "How to Build a Strong Brand Identity for Your Small Business",
  "cat": "Branding",
  "excerpt": "A consistent brand identity builds trust and recognition. A step-by-step guide to creating a brand that stands out in a crowded market.",
  "author": "Namratha E",
  "role": "Co-Founder & Creative Director",
  "date": "2026-07-28",
  "img": "images/post-brand-identity.webp",
  "read": "8 min read"
 },
 {
  "id": "ux-mistakes",
  "title": "5 UX Mistakes That Are Hurting Your App's Retention",
  "cat": "UI/UX",
  "excerpt": "Retention starts at the first interaction. The most common UX mistakes in mobile apps, and how to fix them before they cost you users.",
  "author": "Reddy Pavan M",
  "role": "Founder & CEO",
  "date": "2026-07-22",
  "img": "images/post-ux-mistakes.webp",
  "read": "6 min read"
 },
 {
  "id": "cmyk-vs-rgb",
  "title": "CMYK vs RGB: What Every Business Owner Must Know Before Printing",
  "cat": "Print",
  "excerpt": "Colours look different on screen and on paper. The difference, and why getting it wrong can ruin your printed materials.",
  "author": "Namratha E",
  "role": "Co-Founder & Creative Director",
  "date": "2026-07-10",
  "img": "images/post-cmyk.webp",
  "read": "6 min read"
 },
 {
  "id": "colour-psychology",
  "title": "The Psychology of Colour in Logo Design",
  "cat": "Graphic Design",
  "excerpt": "Colours trigger emotions and influence buying decisions. How to choose the right palette for your logo, and what each colour says.",
  "author": "Reddy Pavan M",
  "role": "Founder & CEO",
  "date": "2026-07-05",
  "img": "images/post-colour.webp",
  "read": "7 min read"
 }
];

/* Internships closed on 24 December 2026: careers.html does not show these.
   To reopen, restore the roles, programme and apply sections of careers.html from git (commit 6d1a0df). */
window.JOBS = [
  { title: 'Graphic Design Intern', dur: '2–3 months', exp: 'Students & freshers', tools: 'Illustrator, Photoshop', where: 'Remote · India' },
  { title: 'UI/UX Design Intern', dur: '2–3 months', exp: 'Students & freshers', tools: 'Figma, prototyping', where: 'Remote · India' },
  { title: 'Social Media Design Intern', dur: '2–3 months', exp: 'Students & freshers', tools: 'Canva, Illustrator', where: 'Remote · India' },
  { title: 'Video Editing Intern', dur: '2–3 months', exp: 'Students & freshers', tools: 'Premiere Pro, After Effects', where: 'Remote · India' },
  { title: 'Brand Identity Intern', dur: '2–3 months', exp: 'Students & freshers', tools: 'Illustrator, typography', where: 'Remote · India' }
];

/* ---------- Issued certificates (shown on /verify) ----------
   To add one: copy an entry and change the fields.
   `aliases` are extra IDs that also work, e.g. the short ID used inside the QR link.
   While an internship is still running, set status: 'in-progress'. With verifyOn: 'YYYY-MM-DD' (plus issued
   and signatories) the page switches to verified by itself on that date, India time.
   If the intern leaves early or the dates change, remove or change verifyOn before then. */
window.CERTIFICATES = [
  {
    id: 'AVORA-BA-2026-001',
    aliases: ['AB-BA-001'],
    name: 'Lingam Ishwarya',
    role: 'Business Analyst Intern',
    institution: 'International Institute of Business Studies',
    from: '22 July 2026',
    to: '20 October 2026',
    issued: '20 October 2026',
    focus: 'Business analysis and market research',
    signatories: [
      { name: 'Reddy Pavan M.', title: 'Founder & Managing Director' },
      { name: 'Praveen Devarakonda', title: 'Co Founder & Technical Lead' }
    ]
  },
  {
    id: 'AVORA-DM-2026-001',
    aliases: ['AB-DM-001'],
    name: 'Kopala Sahithi',
    role: 'Digital Marketing Intern',
    institution: 'Siddartha Institute of Science and Technology',
    from: '22 July 2026',
    to: '22 October 2026',
    issued: '22 October 2026',
    focus: 'Digital marketing, social media management and content creation',
    signatories: [
      { name: 'Reddy Pavan M.', title: 'Founder & Managing Director' },
      { name: 'Namratha E', title: 'Co-Founder & Creative Director' },
      { name: 'Praveen Devarakonda', title: 'Co Founder & Technical Lead' }
    ]
  },
  {
    id: 'AVORA-IOT-2026-001',
    aliases: ['AB-IOT-001'],
    status: 'in-progress',
    verifyOn: '2027-03-30',
    name: 'Arcot Reddy Hemanth',
    role: 'IoT Intern',
    institution: 'Viswam Engineering College',
    from: '30 November 2026',
    to: '30 March 2027',
    issued: '30 March 2027',
    focus: 'IoT device programming, sensor integration and circuit prototyping',
    signatories: [
      { name: 'Praveen Devarakonda', title: 'Co Founder & Technical Lead' }
    ]
  },
  {
    id: 'AVORA-GAI-2026-001',
    aliases: ['AB-GAI-001'],
    status: 'in-progress',
    verifyOn: '2027-04-21',
    name: 'Bokolla Harika',
    role: 'Generative AI Intern',
    institution: 'Viswam Engineering College',
    from: '21 December 2026',
    to: '21 April 2027',
    issued: '21 April 2027',
    focus: 'Prompt engineering, AI-assisted content creation and workflow automation',
    signatories: [
      { name: 'Praveen Devarakonda', title: 'Co Founder & Technical Lead' }
    ]
  }
];
