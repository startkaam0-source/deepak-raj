import { STUDIO_IMAGES } from './images';

export interface ProcessItem {
  id: string;
  type: 'step' | 'photo';
  stepLabel?: string;
  title?: string;
  description?: string;
  detail?: string;
  duration?: string;
  image?: string;
  alt?: string;
  objectPosition?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  inclusions: string[];
  duration: string;
  priceStarting: string;
  recommendedPackageId: string;
  overviewTitle: string;
  overviewSubtitle: string;
  mainImage: string;
  mainAlt: string;
  previewImage: string;
  previewAlt: string;
}

export interface PricingPlan {
  id: string;
  index: string;
  title: string;
  description: string;
  price: string;
  numericPrice: number;
  duration: string;
  deposit: string;
  highlights: string[];
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  colSpan: string;
  row: 1 | 2;
}

export interface StudioFilmChapter {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const CLIENT_AVATARS = [
  { src: STUDIO_IMAGES.luminance_avatar_1, alt: 'Client portrait — Ananya' },
  { src: STUDIO_IMAGES.luminance_avatar_2, alt: 'Client portrait — Meera' },
  { src: STUDIO_IMAGES.luminance_avatar_3, alt: 'Client portrait — Riya' },
  { src: STUDIO_IMAGES.luminance_avatar_4, alt: 'Client portrait — Sanya' },
];

export const PROCESS_GRID: ProcessItem[] = [
  {
    id: 'step-01',
    type: 'step',
    stepLabel: '(STEP -01)',
    title: 'Consult & Style',
    description: 'Personalized consultation to understand your outfit, features, and vision',
    detail: 'We review fabric swatches, jewelry weight, lighting conditions, and reference moods so your finished look feels cohesive from every angle.',
    duration: '30 min',
  },
  {
    id: 'photo-skinprep',
    type: 'photo',
    image: STUDIO_IMAGES.pro_hm_process_skinprep,
    alt: 'Luminous bridal skin prep',
  },
  {
    id: 'step-03',
    type: 'step',
    stepLabel: '(STEP -03)',
    title: 'Artistry & Hair',
    description: 'Bespoke complexion work, eye definition, and sculpted hairstyling',
    detail: 'Micro-layered airbrush or HD complexion work paired with customized lashes and architectural hairstyling built to stay balanced all evening.',
    duration: '90–120 min',
  },
  {
    id: 'photo-smile',
    type: 'photo',
    image: STUDIO_IMAGES.luminance_process_smile,
    alt: 'Radiant smiling client',
    objectPosition: 'object-top',
  },
  {
    id: 'photo-consult',
    type: 'photo',
    image: STUDIO_IMAGES.luminance_process_consult,
    alt: 'One-on-one beauty consultation',
  },
  {
    id: 'step-02',
    type: 'step',
    stepLabel: '(STEP -02)',
    title: 'Skin Prep & Prime',
    description: 'Luminous hydration and barrier priming for a seamless, long-wear base',
    detail: 'Botanical serums, targeted hydration, and calming under-eye care prep the skin barrier so foundation melts in without texture or caking.',
    duration: '25 min',
  },
  {
    id: 'photo-hairstyle',
    type: 'photo',
    image: STUDIO_IMAGES.pro_hm_process_hairstyle,
    alt: 'Bridal hairstyling updo with pearl pins',
  },
  {
    id: 'step-04',
    type: 'step',
    stepLabel: '(STEP -04)',
    title: 'Set & Glow',
    description: 'Final gloss, veil or pin placement, and camera-ready finishing touches',
    detail: 'Draping refinement, floral or veil anchoring, humidity-resistant setting mist, and a curated touch-up kit ready for your celebration.',
    duration: '20 min',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    shortDescription:
      'Bespoke bridal looks crafted with luminous skin prep, soft dimension, and long-wear artistry designed to shine in person and on camera.',
    fullDescription:
      'Designed specifically for wedding lighting, emotion, and long ceremonies. Our bridal artistry balances ultra-light skin-like coverage with sculpted definition that remains radiant from pheras through the final reception dance.',
    features: ['HD & Airbrush Base', 'Custom Lashes', 'Draping & Veil Pin', 'Touch-Up Kit'],
    inclusions: [
      'Private pre-wedding undertone & outfit consultation',
      'Botanical skin barrier prep & soothing eye hydration',
      'Choice of HD cream sculpting or silicone-free airbrush base',
      'Individual silk lash customization & brow lamination finish',
      'Dupatta/veil anchoring, jewelry placement & mini touch-up kit',
    ],
    duration: '3 – 3.5 Hours',
    priceStarting: '₹18,000',
    recommendedPackageId: 'plan-01',
    overviewTitle: 'Service Overview',
    overviewSubtitle: 'Explore Bridal Makeup Packages',
    mainImage: STUDIO_IMAGES.pro_hm_service_bridal,
    mainAlt: 'Bridal Makeup artistry session',
    previewImage: STUDIO_IMAGES.pro_hm_about_makeup,
    previewAlt: 'Bridal makeup preview',
  },
  {
    id: 'signature-hair',
    title: 'Signature Hair Styling',
    shortDescription:
      'Contemporary updos, romantic waves, sleek buns, and voluminous blowouts tailored to complement your neckline, jewelry, and hair texture.',
    fullDescription:
      'Whether you envision an airy pearl-pinned chignon, classic Hollywood waves, or modern textured ponytail, each style is engineered for humidity resistance, comfort, and effortless balance under heavy bridal jewelry.',
    features: ['Bridal Updos', 'Hollywood Waves', 'Hair Extensions', 'Floral & Pin Styling'],
    inclusions: [
      'Heat-protectant gloss treatment & tension-balanced prep',
      'Customized sectioning matched to dupatta, veil, or maang tikka',
      'Seamless placement of clip-in extensions (client or studio-matched)',
      'Fresh floral wiring, pearl pins, or couture hairpiece securing',
      'Weightless anti-humidity hold that moves naturally on camera',
    ],
    duration: '1.5 – 2 Hours',
    priceStarting: '₹8,500',
    recommendedPackageId: 'plan-03',
    overviewTitle: 'Service Overview',
    overviewSubtitle: 'Explore Hair Styling Packages',
    mainImage: STUDIO_IMAGES.pro_hm_service_hair,
    mainAlt: 'Signature Hair Styling blowout and waves',
    previewImage: STUDIO_IMAGES.pro_hm_about_tools,
    previewAlt: 'Hairstyling tools preview',
  },
  {
    id: 'party-editorial',
    title: 'Party & Editorial Glam',
    shortDescription:
      'Sophisticated, camera-ready makeup and hairstyling for engagements, receptions, red-carpet events, and fashion editorials.',
    fullDescription:
      'Created for milestone evenings, cocktail nights, campaign shoots, and pre-wedding portraits. Expect luminous glass-skin finishes, diffused soft-glam eyes, and modern editorial hair that reads effortlessly under flash photography.',
    features: ['Soft Glam Eyes', 'Dewy Glass Skin', 'Glossy Lip Art', 'Blowout & Waves'],
    inclusions: [
      'Mood-board alignment for outfit, venue lighting, and photography',
      'Luminous glass-skin primer layering & soft sculpted blush',
      'Custom eye shading, tightlining, and wispy corner lashes',
      'Glossy multi-dimensional lip finish with transfer-resistant liner',
      'Signature bouncy blowout, brushed waves, or sleek bun',
    ],
    duration: '2 – 2.5 Hours',
    priceStarting: '₹15,000',
    recommendedPackageId: 'plan-02',
    overviewTitle: 'Service Overview',
    overviewSubtitle: 'Explore Party & Editorial Glam',
    mainImage: STUDIO_IMAGES.pro_hm_service_editorial,
    mainAlt: 'Party and Editorial Glam makeup',
    previewImage: STUDIO_IMAGES.pro_hm_process_skinprep,
    previewAlt: 'Editorial glam preview',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-01',
    index: '(01)',
    title: 'Signature Bridal Makeup & Hair',
    description: 'Skin prep, HD airbrush base, custom lashes, and luxury hairstyling.',
    price: '₹18,000',
    numericPrice: 18000,
    duration: '3.5 Hours',
    deposit: '₹5,400 (30%)',
    highlights: ['HD & Airbrush Base', 'Custom Bridal Updo', 'Draping & Touch-Up Kit'],
    image: STUDIO_IMAGES.luminance_process_smile,
    alt: 'Signature Bridal look',
  },
  {
    id: 'plan-02',
    index: '(02)',
    title: 'Engagement & Pre-Wedding Glam',
    description: 'Camera-ready soft glam makeup, sculpted waves, and luminous finish.',
    price: '₹15,000',
    numericPrice: 15000,
    duration: '2.5 Hours',
    deposit: '₹4,500 (30%)',
    highlights: ['Glass-Skin Prep', 'Soft Glam Eyes', 'Sculpted Waves'],
    image: STUDIO_IMAGES.pro_hm_service_bridal,
    alt: 'Engagement Bridal Glam',
  },
  {
    id: 'plan-03',
    index: '(03)',
    title: 'Editorial Hair & Blowout Styling',
    description: 'Voluminous blowout, sleek updo, or romantic waves with pin styling.',
    price: '₹8,500',
    numericPrice: 8500,
    duration: '1.5 Hours',
    deposit: '₹2,550 (30%)',
    highlights: ['Gloss Prep', 'Extension Styling', 'Floral & Pin Work'],
    image: STUDIO_IMAGES.pro_hm_service_hair,
    alt: 'Editorial Hair Styling',
  },
  {
    id: 'plan-04',
    index: '(04)',
    title: 'Full Day Bridal & Occasion Suite',
    description: 'Complete studio pampering, touch-up kit, and custom look transitions.',
    price: '₹28,000',
    numericPrice: 28000,
    duration: '6 Hours',
    deposit: '₹8,400 (30%)',
    highlights: ['Two Complete Looks', 'Private Vanity Suite', 'Dedicated Stylist Support'],
    image: STUDIO_IMAGES.pro_hm_service_editorial,
    alt: 'Full Day Occasion Suite',
  },
];

export const TESTIMONIALS_LEFT: TestimonialItem[] = [
  {
    id: 'test-ananya',
    quote:
      '“Deepak Raj made my wedding morning feel so calm and effortless. My skin looked luminous in every photo, and my updo stayed flawless until midnight.”',
    name: 'Ananya Verma',
    role: 'Bridal Client',
    avatar: STUDIO_IMAGES.luminance_avatar_1,
  },
  {
    id: 'test-meera',
    quote:
      '“The skin prep and soft glam makeup gave me an instant lit-from-within glow without any heaviness. Truly the finest beauty studio in town.”',
    name: 'Meera Kapoor',
    role: 'Editorial Shoot',
    avatar: STUDIO_IMAGES.luminance_avatar_2,
  },
];

export const TESTIMONIALS_RIGHT: TestimonialItem[] = [
  {
    id: 'test-riya',
    quote:
      '“From the initial consultation to the final glossy lip touch-up, every detail felt bespoke. I felt completely understood and pampered.”',
    name: 'Riya Malhotra',
    role: 'Engagement Glam',
    avatar: STUDIO_IMAGES.luminance_avatar_3,
  },
  {
    id: 'test-sanya',
    quote:
      '“The bridal updo and reception look transition was effortless. Warm, hygienic, and genuinely luxurious from start to finish.”',
    name: 'Sanya Oberoi',
    role: 'Reception Look',
    avatar: STUDIO_IMAGES.luminance_avatar_4,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How far in advance should I book my appointment?',
    answer:
      'For bridal makeup and full wedding hairstyling, we recommend reserving 3 to 6 months ahead. For party looks, editorial shoots, and hairstyling, booking 1 to 2 weeks in advance ensures your preferred slot.',
  },
  {
    id: 'faq-2',
    question: 'Do you offer a bridal makeup and hair trial before the wedding?',
    answer:
      'Yes. Every bridal package includes an optional studio trial 3 to 4 weeks prior, where we test undertones, lash placement, and hair structure alongside your outfit and jewelry.',
  },
  {
    id: 'faq-3',
    question: 'Is home service or on-location venue travel available?',
    answer:
      'Absolutely. Deepak Raj and our senior styling team travel to hotels, destination venues, and private residences with portable studio lighting and full hygiene kits.',
  },
  {
    id: 'faq-4',
    question: 'Which skincare and makeup products do you use?',
    answer:
      'We work exclusively with dermatologist-tested luxury brands including Dior, Charlotte Tilbury, NARS, Giorgio Armani, and botanical K-beauty barrier serums suited for sensitive skin.',
  },
  {
    id: 'faq-5',
    question: 'What payment methods and booking deposits are required?',
    answer:
      'A 30% booking deposit secures your date via bank transfer, UPI, or major credit cards. The remaining balance is settled on the day of your session.',
  },
  {
    id: 'faq-6',
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'Dates may be rescheduled once at no extra charge with at least 14 days’ notice, subject to studio availability. Cancellations within 7 days forfeit the initial deposit.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: STUDIO_IMAGES.pro_hm_gallery_1,
    alt: 'Luxury hair and makeup vanity station',
    title: 'Private Vanity Sanctuary',
    category: 'Studio Space',
    colSpan: 'col-span-12 md:col-span-6',
    row: 1,
  },
  {
    id: 'gal-2',
    src: STUDIO_IMAGES.pro_hm_about_tools,
    alt: 'Luxury makeup brushes and hairstyling tools',
    title: 'Curated Artistry Kit',
    category: 'Tools & Prep',
    colSpan: 'col-span-6 md:col-span-3',
    row: 1,
  },
  {
    id: 'gal-3',
    src: STUDIO_IMAGES.pro_hm_about_makeup,
    alt: 'Luminous blush makeup artistry',
    title: 'Soft Peach Luminance',
    category: 'Signature Look',
    colSpan: 'col-span-6 md:col-span-3',
    row: 1,
  },
  {
    id: 'gal-4',
    src: STUDIO_IMAGES.pro_hm_process_hairstyle,
    alt: 'Romantic bridal hairstyling updo',
    title: 'Pearl-Pinned Chignon',
    category: 'Bridal Hair',
    colSpan: 'col-span-12 md:col-span-4',
    row: 2,
  },
  {
    id: 'gal-5',
    src: STUDIO_IMAGES.pro_hm_gallery_2,
    alt: 'Luxury bridal beauty lounge and dressing suite',
    title: 'Bridal Dressing Lounge',
    category: 'Studio Suite',
    colSpan: 'col-span-12 md:col-span-8',
    row: 2,
  },
];

export const STUDIO_FILM_CHAPTERS: StudioFilmChapter[] = [
  {
    id: 'chapter-1',
    title: 'Luxury Bridal Hair & Makeup Studio',
    subtitle: '01 · Private Vanity Suites',
    description:
      'Private vanity suites, curated luxury cosmetics, and bespoke bridal artistry crafted for unhurried preparation.',
    image: STUDIO_IMAGES.pro_hm_about_studio,
    alt: 'Deepak Raj studio interior',
  },
  {
    id: 'chapter-2',
    title: 'Botanical Skin Prep Ritual',
    subtitle: '02 · Luminous Base Work',
    description:
      'Every appointment begins with calming hydration and barrier priming so makeup moves effortlessly like second skin.',
    image: STUDIO_IMAGES.pro_hm_about_makeup,
    alt: 'Luminous peach blush makeup application',
  },
  {
    id: 'chapter-3',
    title: 'Architectural Bridal Hairstyling',
    subtitle: '03 · Couture Finishes',
    description:
      'From romantic waves to pearl-pinned updos, every style is balanced for weight, comfort, and flash photography.',
    image: STUDIO_IMAGES.pro_hm_process_hairstyle,
    alt: 'Bridal hairstyling updo with pearl pins',
  },
  {
    id: 'chapter-4',
    title: 'Curated Luxury Cosmetic Lounge',
    subtitle: '04 · Dermatologist-Tested Kit',
    description:
      'Hand-selected formulas from Dior, Charlotte Tilbury, NARS, and Giorgio Armani sanitized between every guest.',
    image: STUDIO_IMAGES.pro_hm_gallery_1,
    alt: 'Luxury vanity setup with brushes and palettes',
  },
];

export const WORKING_HOURS = [
  'Mon 10:00 - Fri 10 Pm',
  'Tue 10:00 - Fri 10 Pm',
  'Wed 10:00 - Fri 10 Pm',
  'Thu 10:00 - Fri 10 Pm',
  'Fri 10:00 - Sat 10 Pm',
];

export const UTILITY_CONTENT: Record<string, { title: string; body: string[] }> = {
  career: {
    title: 'Careers at Deepak Raj Studio',
    body: [
      'We welcome passionate senior makeup artists, bridal hairstylists, and studio assistants who value calm hospitality and refined technique.',
      'To share your portfolio, send an inquiry through our booking concierge with the subject “Portfolio Submission”.',
    ],
  },
  licence: {
    title: 'Studio Licence & Hygiene Standards',
    body: [
      'Deepak Raj Hair & Makeup operates under certified salon hygiene protocols. All brushes, sponges, and metal tools undergo hospital-grade sterilization before every client session.',
      'All portfolio imagery and editorial brand assets are exclusively licensed for Deepak Raj Hair & Makeup (2026).',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Client consultation details, event dates, and contact information are used solely to coordinate bookings, trials, and studio updates.',
      'Booking requests submitted on this preview are stored locally in your browser so you can review your inquiry reference at any time.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'A 30% booking deposit secures your event date and artist availability. Dates may be rescheduled once at no extra charge with at least 14 days’ notice.',
      'On-location venue travel and early morning call times (before 6:00 AM) may carry an additional logistics fee confirmed during consultation.',
    ],
  },
  password: {
    title: 'Private Bridal Lookbooks',
    body: [
      'Password-protected lookbooks are issued privately to confirmed brides following their studio consultation and trial.',
      'If you have an active booking reference, please reach out to our concierge to receive your private gallery access link.',
    ],
  },
};
