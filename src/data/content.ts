// All copy, images, video links, client logos, and portfolio items sourced exclusively
// from fibonacciproductions.com.au (/, /about/, /contact/) and fibonaccidigital2.netlify.app.

export const BRAND = {
  name: 'Fibonacci Productions',
  tagline: 'Every Special Moment, Captured Forever.',
  logoUrl: 'https://fibonacciproductions.com.au/wp-content/uploads/2024/05/dsafsdfsdfsdf.png',
  iconUrl: 'https://fibonacciproductions.com.au/wp-content/uploads/2024/05/SADSADSAFAS-300x300.png',
  heroVideoUrl:
    'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/f5c8280a-bf94-40ec-bacd-46e25c1a62fd.mp4',
  contactBackdropUrl:
    'https://fibonacciproductions.com.au/wp-content/uploads/2026/05/f2469eb79189e9be20f6f88d8721ad2b.jpg',
  goldenRatioArtUrl:
    'https://fibonacciproductions.com.au/wp-content/uploads/2026/06/9590452.jpg',
  photographerPortraitUrl:
    'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/40379E8F-5AC3-4663-AE18-56DC56ED4887.jpg',
  email: 'info@fibonacciproductions.com.au',
  phoneDisplay: '+61 450 865 437',
  phoneHref: 'tel:+61450865437',
  instagramUrl: 'https://www.instagram.com/fibonacci.productions/',
  locations: ['Melbourne, Victoria', 'Adelaide, South Australia'],
};

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  seoKeywords: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'photography',
    number: '01',
    title: 'Photography',
    subtitle: 'Editorial · Commercial · Weddings · Events',
    description:
      'Capturing the ordinary world in extraordinary frames. From intimate Melbourne weddings and Barossa Valley celebrations to luxury commercial campaigns and editorial brand portraits.',
    deliverables: [
      'Commercial & Brand Campaigns',
      'Weddings & Editorial Portraits',
      'Events & Live Coverage',
      'Art Direction & Retouching',
    ],
    image:
      'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/40379E8F-5AC3-4663-AE18-56DC56ED4887.jpg',
    seoKeywords: 'Melbourne & Adelaide Commercial & Wedding Photography',
  },
  {
    id: 'videography',
    number: '02',
    title: 'Videography',
    subtitle: 'Weddings · Events & Live · Music Videos · Corporate',
    description:
      'We craft cinematic stories in motion — blending precision lighting, rich colour grading, and purposeful pacing for brands, artists, and couples across Melbourne and Adelaide.',
    deliverables: [
      'Weddings & Love Stories',
      'Events & Live Sets',
      'Music Videos',
      'Corporate & Brand Films',
    ],
    image: 'https://i.ytimg.com/vi/g202m1MVZf8/maxresdefault.jpg',
    seoKeywords: 'Cinematic Video Production Melbourne & Adelaide',
  },
  {
    id: 'web-design',
    number: '03',
    title: 'Web Design',
    subtitle: 'Custom Code · Framer · WordPress · Local SEO',
    description:
      'Fast, responsive websites engineered around the action your customers need to take — from booking a table to requesting a quote — backed by technical, on-page, and local SEO for Adelaide and Melbourne.',
    deliverables: [
      'Bespoke UI/UX Design',
      'Custom Code, Framer & WordPress',
      'Web & Mobile Applications',
      'Technical & Local Australian SEO',
    ],
    image: `${import.meta.env.BASE_URL}previews/laser-mobile.jpg`,
    seoKeywords: 'Bespoke Web Design & Local SEO Melbourne & Adelaide',
  },
  {
    id: 'social-media',
    number: '04',
    title: 'Social Media',
    subtitle: 'Strategy · Campaigns · Paid Ads · Branding',
    description:
      'Bringing designers, filmmakers, and social media specialists around the same brief — so the story a customer discovers on social carries seamlessly through to your website and drives measurable ROI.',
    deliverables: [
      'Social Media Strategy & Management',
      'Visual Identity & Brand Guidelines',
      'Google, Meta, YouTube & TikTok Ads',
      'High-Impact Campaign Creative',
    ],
    image:
      'https://fibonaccidigital2.netlify.app/assets/design/ask-the-ocean-luxury-fashion-editorial.webp',
    seoKeywords: 'Social Media Management & Paid Ads Australia',
  },
];

export interface VideoWork {
  id: string;
  title: string;
  category: string;
  location: string;
  youtubeId?: string;
  mp4Url?: string;
  thumbnail: string;
  description: string;
}

export const VIDEO_WORKS: VideoWork[] = [
  {
    id: 'barossa-jayvox',
    title: 'Barossa Valley Exclusive Sundown Set — Jayvox',
    category: 'Events & Live',
    location: 'Barossa Valley, Adelaide SA',
    youtubeId: 'g202m1MVZf8',
    thumbnail: 'https://i.ytimg.com/vi/g202m1MVZf8/maxresdefault.jpg',
    description:
      'Golden-hour progressive house live set filmed in South Australia’s iconic Barossa Valley with sweeping cinematic movement.',
  },
  {
    id: 'where-roses-meet-promises',
    title: 'Where Roses Meet Promises',
    category: 'Weddings',
    location: 'Melbourne & Adelaide',
    youtubeId: 'dksv72fr5YQ',
    thumbnail: 'https://i.ytimg.com/vi/dksv72fr5YQ/maxresdefault.jpg',
    description:
      'An evocative, deeply personal wedding film capturing intimate vows, atmosphere, and timeless emotion frame by frame.',
  },
  {
    id: 'fibonacci-showreel',
    title: 'Fibonacci Productions — Studio Showreel',
    category: 'Showreel · Motion',
    location: 'Melbourne VIC & Adelaide SA',
    mp4Url: BRAND.heroVideoUrl,
    thumbnail:
      'https://fibonacciproductions.com.au/wp-content/uploads/2024/07/pexels-cottonbro-3205570.jpg',
    description:
      'Frames, stories, and motion — a glimpse into our cinematic visual language across commercial, live event, and narrative productions.',
  },
];

export interface PhotoWork {
  id: string;
  title: string;
  category: string;
  image: string;
  aspect: 'portrait' | 'landscape';
}

export const PHOTO_WORKS: PhotoWork[] = [
  {
    id: 'photo-camera-bts',
    title: 'Behind the Lens — Studio Craft',
    category: 'Creative Direction',
    image:
      'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/40379E8F-5AC3-4663-AE18-56DC56ED4887.jpg',
    aspect: 'portrait',
  },
  {
    id: 'photo-editorial-1',
    title: 'Atmospheric Frame I',
    category: 'Photography',
    image:
      'https://fibonacciproductions.com.au/wp-content/uploads/2026/06/IMG_6722.jpg',
    aspect: 'portrait',
  },
  {
    id: 'photo-editorial-2',
    title: 'Atmospheric Frame II',
    category: 'Photography',
    image:
      'https://fibonacciproductions.com.au/wp-content/uploads/2026/06/IMG_0589-scaled.jpg',
    aspect: 'portrait',
  },
  {
    id: 'photo-editorial-3',
    title: 'Cinematic Composition III',
    category: 'Editorial',
    image:
      'https://fibonacciproductions.com.au/wp-content/uploads/2026/06/315A5C34-35FC-4B48-A405-BD1D03FCD403-scaled.jpeg',
    aspect: 'portrait',
  },
  {
    id: 'photo-wedding-story',
    title: 'Timeless Vows & Light',
    category: 'Weddings',
    image:
      'https://fibonacciproductions.com.au/wp-content/uploads/2024/06/foto-pettine-IfjHaIoAoqE-unsplash-1.jpg',
    aspect: 'landscape',
  },
  {
    id: 'photo-aerial',
    title: 'Aerial Perspectives',
    category: 'Cinematography',
    image:
      'https://fibonacciproductions.com.au/wp-content/uploads/2026/05/f2469eb79189e9be20f6f88d8721ad2b.jpg',
    aspect: 'landscape',
  },
];

export interface WebProject {
  id: string;
  name: string;
  domain: string;
  category: string;
  url: string;
  image: string;
}

export const WEB_PROJECTS: WebProject[] = [
  {
    id: 'edis-kitchen',
    name: 'Edi’s Kitchen',
    domain: 'ediskitchen.com.au',
    category: 'Hospitality',
    url: 'https://ediskitchen.com.au',
    image: 'https://fibonaccidigital2.netlify.app/assets/ediskitchen.com.au.webp',
  },
  {
    id: 'ask-the-ocean',
    name: 'Ask the Ocean',
    domain: 'asktheoceanlk.netlify.app',
    category: 'Fashion',
    url: 'https://asktheoceanlk.netlify.app',
    image:
      'https://fibonaccidigital2.netlify.app/assets/asktheoceanlk.netlify.app.webp',
  },
  {
    id: 'take-flyte',
    name: 'Take Flyte',
    domain: 'takeflyte.netlify.app',
    category: 'Music',
    url: 'https://takeflyte.netlify.app',
    image:
      'https://fibonaccidigital2.netlify.app/assets/takeflyte.netlify.app.webp',
  },
  {
    id: 'autocruze',
    name: 'AutoCruze',
    domain: 'autocruze.com.au',
    category: 'Automotive',
    url: 'https://autocruze.com.au/',
    image:
      'https://autocruze.com.au/wp-content/uploads/2026/08/Untitled-design-5.webp',
  },
  {
    id: 'laser-mobile',
    name: 'Laser Mobile',
    domain: 'lasermobile.netlify.app',
    category: 'Electronics & Retail',
    url: 'https://lasermobile.netlify.app/',
    image: `${import.meta.env.BASE_URL}previews/laser-mobile.jpg`,
  },
  {
    id: 'sanray-heaven',
    name: 'SANRAY Heaven Care',
    domain: 'sanrayheaven.netlify.app',
    category: 'Healthcare & NDIS',
    url: 'https://sanrayheaven.netlify.app/',
    image: 'https://sanrayheaven.netlify.app/assets/hero-community.jpg',
  },
  {
    id: '24-shutters',
    name: '24 Shutters',
    domain: '24shutters.framer.website',
    category: 'Photography',
    url: 'https://24shutters.framer.website',
    image:
      'https://fibonaccidigital2.netlify.app/assets/24shutters.framer.website.webp',
  },
  {
    id: '2sm-auto-care',
    name: '2-SM Auto Care',
    domain: '2smautocare.com',
    category: 'Automotive',
    url: 'https://2smautocare.com',
    image: 'https://fibonaccidigital2.netlify.app/assets/2smautocare.com.webp',
  },
];

export interface SocialDesignItem {
  id: string;
  brand: string;
  title: string;
  thumb: string;
  full: string;
}

const DESIGN_BASE = 'https://fibonaccidigital2.netlify.app/assets/design/';

export const SOCIAL_DESIGNS: SocialDesignItem[] = [
  {
    id: 'sd-1',
    brand: 'Ask the Ocean',
    title: 'Luxury Fashion Editorial',
    thumb: `${DESIGN_BASE}ask-the-ocean-luxury-fashion-editorial-small.webp`,
    full: `${DESIGN_BASE}ask-the-ocean-luxury-fashion-editorial.webp`,
  },
  {
    id: 'sd-2',
    brand: 'Edi’s Kitchen',
    title: 'Navarathna Mocktails',
    thumb: `${DESIGN_BASE}edi-s-kitchen-navarathna-mocktails-small.webp`,
    full: `${DESIGN_BASE}edi-s-kitchen-navarathna-mocktails.webp`,
  },
  {
    id: 'sd-3',
    brand: 'Laser Mobile',
    title: 'Crimson iPhone Campaign',
    thumb: `${DESIGN_BASE}laser-mobile-crimson-iphone-campaign-small.webp`,
    full: `${DESIGN_BASE}laser-mobile-crimson-iphone-campaign.webp`,
  },
  {
    id: 'sd-4',
    brand: 'A Kywalee',
    title: 'Black & Ivory Collection',
    thumb: `${DESIGN_BASE}a-kywalee-black-and-ivory-collection-small.webp`,
    full: `${DESIGN_BASE}a-kywalee-black-and-ivory-collection.webp`,
  },
  {
    id: 'sd-5',
    brand: 'Ask the Ocean',
    title: 'Sri Lankan Heritage',
    thumb: `${DESIGN_BASE}ask-the-ocean-sri-lankan-heritage-small.webp`,
    full: `${DESIGN_BASE}ask-the-ocean-sri-lankan-heritage.webp`,
  },
  {
    id: 'sd-6',
    brand: 'Ask the Ocean',
    title: 'Collection Portrait',
    thumb: `${DESIGN_BASE}ask-the-ocean-collection-portrait-small.webp`,
    full: `${DESIGN_BASE}ask-the-ocean-collection-portrait.webp`,
  },
  {
    id: 'sd-7',
    brand: 'Edi’s Kitchen',
    title: 'Wonders of Ceylon Menu',
    thumb: `${DESIGN_BASE}edi-s-kitchen-wonders-of-ceylon-menu-small.webp`,
    full: `${DESIGN_BASE}edi-s-kitchen-wonders-of-ceylon-menu.webp`,
  },
  {
    id: 'sd-8',
    brand: 'Laser Mobile',
    title: 'Galaxy S26 Ultra',
    thumb: `${DESIGN_BASE}laser-mobile-galaxy-s26-ultra-small.webp`,
    full: `${DESIGN_BASE}laser-mobile-galaxy-s26-ultra.webp`,
  },
  {
    id: 'sd-9',
    brand: 'The Smile Hub',
    title: 'Brightest Smile Campaign',
    thumb: `${DESIGN_BASE}the-smile-hub-brightest-smile-small.webp`,
    full: `${DESIGN_BASE}the-smile-hub-brightest-smile.webp`,
  },
  {
    id: 'sd-10',
    brand: 'Ask the Ocean',
    title: 'Coastal Linen Editorial',
    thumb: `${DESIGN_BASE}ask-the-ocean-coastal-linen-editorial-small.webp`,
    full: `${DESIGN_BASE}ask-the-ocean-coastal-linen-editorial.webp`,
  },
  {
    id: 'sd-11',
    brand: 'Edi’s Kitchen',
    title: 'Sri Lankan Soul',
    thumb: `${DESIGN_BASE}edi-s-kitchen-sri-lankan-soul-small.webp`,
    full: `${DESIGN_BASE}edi-s-kitchen-sri-lankan-soul.webp`,
  },
  {
    id: 'sd-12',
    brand: 'A Kywalee',
    title: 'New Frock Collection',
    thumb: `${DESIGN_BASE}a-kywalee-new-frock-collection-small.webp`,
    full: `${DESIGN_BASE}a-kywalee-new-frock-collection.webp`,
  },
];

export const CLIENT_LOGOS = [
  {
    name: 'Hop and Spice',
    url: 'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/Artboard-1.png',
  },
  {
    name: 'Tranzbar',
    url: 'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/Artboard-2.png',
  },
  {
    name: 'Autocruz',
    url: 'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/Artboard-3.png',
  },
  {
    name: 'Voco',
    url: 'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/Artboard-4.png',
  },
  {
    name: 'Fresco',
    url: 'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/Artboard-5.png',
  },
  {
    name: 'Beats & Beyond',
    url: 'https://fibonacciproductions.com.au/wp-content/uploads/2026/03/Artboard-6.png',
  },
];

export const STUDIO_STATS = [
  { value: '5+', label: 'Years in Australia', sub: 'Melbourne & Adelaide' },
  { value: '15+', label: 'Years Creative Roots', sub: 'Sri Lanka Heritage' },
  { value: '6', label: 'Countries Served', sub: 'Global Production Reach' },
  { value: '1.618', label: 'The Golden Ratio', sub: 'Precision in Every Frame' },
];
