export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  images: ProjectImage[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  title: string;
  pdfUrl?: string;
}

export interface VideoItem {
  id: string;
  src: string;
  title: string;
  category: string;
  role?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  stars: number;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  description?: string;
  icon: string;
  type: 'award' | 'certification';
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  whatsapp: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

// ─── Site Metadata ───
export const SITE_METADATA = {
  title: 'Dhwani Aggarwal | Creative Social Media Marketer & Brand Designer',
  description: 'Portfolio of Dhwani Aggarwal, a Creative Social Media Marketer and Brand Designer based in Delhi, India. Building premium brands through visual storytelling and data-driven marketing.',
};

// ─── Navigation Links ───
export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Videos', href: '#videos' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

// ─── About Section Paragraphs ───
export const ABOUT_PARAGRAPHS = [
  'Every brand has a story waiting to be told. I’m Dhwani Aggarwal — a creative social media marketer and brand designer based in Delhi, India. I don’t just create content; I craft visual narratives that make brands unforgettable.',
  'With experience across luxury brands, tech startups, and personal branding, I bring a unique blend of creative direction, strategic thinking, and visual storytelling to every project. From Instagram aesthetics to LinkedIn authority building — I make sure your brand doesn’t just show up, it stands out.',
  'My approach is simple: understand the brand, feel the audience, and create magic that converts.',
];

// ─── Featured Projects ───
export const PROJECTS: Project[] = [
  {
    id: 'vineraa',
    title: 'VINERAA',
    subtitle: 'Luxury Handmade Candle Brand',
    description: 'Crafted a complete brand identity and social media presence for Vineraa, a premium handcrafted soy wax candle brand. From Instagram aesthetics to brand storytelling, every element was designed to evoke warmth, luxury, and sustainability.',
    highlights: ['Brand Identity', 'Instagram Marketing', 'Visual Design', 'Content Strategy'],
    images: [
      { src: '/work-samples/vineraa/brand-intro.jpg', alt: 'Vineraa Brand Intro' },
      { src: '/work-samples/vineraa/soy-wax-post.jpg', alt: 'Vineraa Soy Wax Post' },
    ],
  },
  {
    id: 'instrek',
    title: 'INSTREK',
    subtitle: 'Technology Education Brand',
    description: 'Developed bold, futuristic social media creatives for Instrek, a technology education platform. The campaign highlighted cutting-edge tech trends through striking visuals and engaging content designed to build LinkedIn authority and community growth.',
    highlights: ['Corporate Branding', 'Social Media', 'LinkedIn Campaigns', 'Design Strategy'],
    images: [
      { src: '/work-samples/instrek/tech-future.jpg', alt: 'Instrek Tech Future Banner' },
    ],
  },
];

// ─── Masonry Gallery Items ───
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-vineraa-1',
    src: '/work-samples/vineraa/brand-intro.jpg',
    alt: 'Vineraa Brand Strategy',
    category: 'Branding',
    title: 'Vineraa Brand Strategy',
  },
  {
    id: 'g-instrek-1',
    src: '/work-samples/instrek/tech-future.jpg',
    alt: 'Instrek Tech Future',
    category: 'Corporate',
    title: 'Instrek Tech Future',
  },
  {
    id: 'g-vineraa-2',
    src: '/work-samples/vineraa/soy-wax-post.jpg',
    alt: 'Vineraa Soy Wax Creative',
    category: 'Instagram',
    title: 'Vineraa Soy Wax Story',
  },
  {
    id: 'g-analytics-report',
    src: '/work-samples/analytics-report-preview.png',
    alt: 'Social Media Analytics Report PDF Preview',
    category: 'Social Media',
    title: 'Month End Analytics Report',
    pdfUrl: '/month-end-report.pdf',
  },
];

// ─── Video Portfolio Reels ───
export const VIDEO_PORTFOLIO: VideoItem[] = [
  {
    id: 'v-reel-1',
    src: '/work-samples/videos/reel-1.mp4',
    title: 'Luxury Brand Promo',
    category: 'Product Promo',
    role: 'Creative Direction & Editing',
  },
  {
    id: 'v-reel-2',
    src: '/work-samples/videos/reel-2.mp4',
    title: 'Aesthetic Storytelling',
    category: 'Instagram Reel',
    role: 'Motion Design & Editing',
  },
  {
    id: 'v-reel-3',
    src: '/work-samples/videos/reel-3.mp4',
    title: 'Educational Tech Promo',
    category: 'Brand Video',
    role: 'Visual Design & Editing',
  },
  {
    id: 'v-reel-4',
    src: '/work-samples/videos/reel-4.mp4',
    title: 'Creative Campaign Reel',
    category: 'Creative Ad',
    role: 'Direction & Post-Production',
  },
  {
    id: 'v-reel-5',
    src: '/work-samples/videos/reel-5.mp4',
    title: 'Brand Showcase Reel',
    category: 'Motion Graphics',
    role: 'Motion Graphics & Editing',
  },
];

// ─── Process Timeline Steps ───
export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Discover',
    description: 'Understanding your brand values, target audience, and business goals through research and discovery calls.',
  },
  {
    step: 2,
    title: 'Research',
    description: 'Analyzing competitors, market dynamics, and content patterns to define gaps and strategic opportunities.',
  },
  {
    step: 3,
    title: 'Brand Strategy',
    description: 'Defining key brand positioning, content pillars, verbal style, and cohesive messaging frameworks.',
  },
  {
    step: 4,
    title: 'Creative Direction',
    description: 'Setting mood boards, visual styles, styling guidelines, and structural design directions.',
  },
  {
    step: 5,
    title: 'Design',
    description: 'Crafting stunning graphics, editorial grids, carousels, and templates that breathe life into the brand.',
  },
  {
    step: 6,
    title: 'Content Creation',
    description: 'Developing high-converting copy, writing posts, editing reels, and staging campaign assets.',
  },
  {
    step: 7,
    title: 'Optimization',
    description: 'Tracking analytics, monitoring user engagement, and adjusting strategies to maximize visual and commercial reach.',
  },
  {
    step: 8,
    title: 'Delivery',
    description: 'Finalizing pixel-perfect deliverables and handing over launch assets with continuous strategy advisory support.',
  },
];

// ─── Testimonials ───
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Aanchal',
    role: 'Founder, Vineraa',
    quote: 'Dhwani transformed Vineraa into a luxury brand. Her creative direction and Instagram strategy built a community of loyal customers who truly connect with our story. Absolute magic!',
    stars: 5,
  },
  {
    name: 'Arjun Mehta',
    role: 'CEO, Instrek Technologies',
    quote: 'Dhwani was a game-changer for our social media. She translated complex tech concepts into highly engaging visuals, driving a massive boost in our engagement. Highly recommended!',
    stars: 5,
  },
  {
    name: 'Nisha Kapoor',
    role: 'Marketing Director, Luxe Living',
    quote: "Dhwani has an incredible eye for aesthetics. Her content strategy and editorial designs elevated our brand to a whole new level. She's a true brand storyteller!",
    stars: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Founder, GreenLeaf Organics',
    quote: 'From the start, Dhwani understood our vision perfectly. Her editorial carousels and campaign strategies expanded our reach to entirely new audiences. She constantly delivers beyond expectations.',
    stars: 5,
  },
];

// ─── Achievements / Recognitions ───
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: '1st Position – Case Genius',
    issuer: 'Inter-College Case Study Competition',
    description: 'Recognized for exceptional problem-solving and business marketing strategy skills.',
    icon: 'Trophy',
    type: 'award',
  },
  {
    id: 'ach-2',
    title: 'Best Presentation Award',
    issuer: 'International IQAC Conference 2024',
    description: 'Research paper presentation on Sustainable FMCG Packaging & Consumer Buying Behaviour.',
    icon: 'Award',
    type: 'award',
  },
  {
    id: 'cert-1',
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Google Digital Garage',
    icon: 'BadgeCheck',
    type: 'certification',
  },
  {
    id: 'cert-2',
    title: 'Digital Marketing Certified',
    issuer: 'HubSpot Academy',
    icon: 'BadgeCheck',
    type: 'certification',
  },
  {
    id: 'cert-3',
    title: 'Sales & Marketing',
    issuer: 'IGNOU',
    icon: 'BadgeCheck',
    type: 'certification',
  },
  {
    id: 'cert-4',
    title: 'Power BI Data Analysis',
    issuer: 'Microsoft',
    icon: 'BadgeCheck',
    type: 'certification',
  },
  {
    id: 'cert-5',
    title: 'Generative AI + Digital Marketing',
    issuer: 'Hansraj College, Delhi University',
    description: 'Advanced credentials covering AI workflows, prompting, and visual generation analytics.',
    icon: 'Sparkles',
    type: 'certification',
  },
];

// ─── Contact Info ───
export const CONTACT_INFO: ContactInfo = {
  email: 'dhwanidoc@gmail.com',
  phone: '+919818680988',
  linkedin: 'https://linkedin.com/in/dhwaniaggconnect',
  whatsapp: 'https://wa.me/919818680988',
};

// ─── Social Links ───
export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/dhwaniaggconnect',
    icon: 'linkedin',
    label: 'LinkedIn Connect',
  },
  {
    platform: 'Mail',
    url: 'https://mail.google.com/mail/?view=cm&fs=1&to=dhwanidoc@gmail.com',
    icon: 'mail',
    label: 'Email Inquiries',
  },
  {
    platform: 'Phone',
    url: 'tel:+919818680988',
    icon: 'phone',
    label: 'Call Directly',
  },
];