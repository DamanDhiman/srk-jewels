/**
 * ============================================================================
 * SRK JEWELS — Centralized Editable Content Configuration
 * ----------------------------------------------------------------------------
 * Replace any placeholder images in /public/images/ or update contact details,
 * store address, social links, products, and client quotes right here without
 * modifying any component code.
 * ============================================================================
 */

export const BRAND = {
  shortName: 'SRK JEWELS',
  fullName: 'Shree Radhe Krishna Jewels',
  logo: '/images/srk-logo.jpg',
  logoAlt: 'SRK — Shree Radhe Krishna Jewels circular golden emblem',
  tagline: 'Timeless gold & silver jewellery, thoughtfully curated for every generation.',
  instagramHandle: '@srkjewels',
  copyrightYear: '2026',
  // Replace with actual contact & store details when ready:
  contact: {
    phoneDisplay: '+91 XXXXX XXXXX',
    phoneHref: 'tel:+91XXXXXXXXXX',
    whatsappNumber: '91XXXXXXXXXX', // digits only, country code + number
    email: 'contact@srkjewels.example',
    address: 'Store address to be added',
    cityLine: 'City, State, PIN — India',
    hours: 'Opening hours to be added',
    googleMapsUrl: '#contact',
    instagramUrl: 'https://instagram.com/',
    facebookUrl: 'https://facebook.com/',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gold', href: '#gold' },
  { label: 'Silver', href: '#silver' },
  { label: 'Women', href: '#categories', filter: 'Women' },
  { label: 'Men', href: '#categories', filter: 'Men' },
  { label: 'Kids', href: '#categories', filter: 'Kids' },
  { label: 'About', href: '#about' },
];

export const HERO_CONTENT = {
  label: 'Shree Radhe Krishna Jewels',
  headlineLine1: 'Jewellery That',
  headlineLine2: 'Tells Your Story',
  subtitle: 'Timeless gold & silver jewellery, thoughtfully curated for every generation.',
  primaryCta: 'Explore Collection',
  secondaryCta: 'Discover SRK Jewels',
  desktopImage: '/images/hero-desktop.jpg',
  mobileImage: '/images/hero-mobile.jpg',
  imageAlt: 'SRK Jewels editorial campaign portrait featuring sculpted 22K gold jewellery',
};

export const BRAND_INTRO = {
  eyebrow: 'SRK Jewels',
  headingLine1: 'Crafted For Moments',
  headingLine2: 'That Matter',
  paragraphs: [
    'SRK Jewels – Shree Radhe Krishna Jewels brings together timeless craftsmanship, refined design and jewellery created for every generation.',
    'From everyday elegance to meaningful celebrations, our collections are thoughtfully curated in gold and silver to complement every story, every occasion and every individual.',
  ],
  cta: 'Our Story',
  image: '/images/brand-intro.jpg',
  imageAlt: 'Minimal 22K gold bangles, sculptural ring, and chain on travertine stone and linen',
};

export const SIGNATURE_CATEGORIES = [
  {
    id: 'Women',
    title: 'Women',
    description: 'Elegant pieces designed to complement every expression of femininity.',
    cta: 'Explore Women',
    image: '/images/cat-women.jpg',
    imageAlt: 'Indian woman wearing delicate layered gold necklaces and sculptural drop earrings',
  },
  {
    id: 'Men',
    title: 'Men',
    description: 'Refined jewellery with a strong and contemporary character.',
    cta: 'Explore Men',
    image: '/images/cat-men.jpg',
    imageAlt: 'Man wearing a refined minimalist 18K gold chain and subtle signet ring',
  },
  {
    id: 'Kids',
    title: 'Kids',
    description: 'Delicate pieces created for little celebrations and precious moments.',
    cta: 'Explore Kids',
    image: '/images/cat-kids.jpg',
    imageAlt: 'Delicate sterling silver charm bracelet worn on a gentle sunlit wrist',
  },
];

export const COLLECTION_FILTERS = [
  'All',
  'Gold Jewellery',
  'Silver Jewellery',
  'Everyday Jewellery',
  'Occasion Jewellery',
  'Statement Jewellery',
  'Contemporary Jewellery',
];

export const PRODUCTS = [
  {
    id: 'aurelia-necklace',
    name: 'Aurelia Set',
    material: '22K Gold',
    metal: 'Gold',
    audience: 'Women',
    categories: ['Gold Jewellery', 'Statement Jewellery', 'Occasion Jewellery'],
    occasion: 'Celebrations',
    image: '/images/prod-aurelia-necklace.jpg',
    alt: 'Aurelia slender 22K gold bangles, sculpted ring, and fine chain on warm travertine stone',
    description:
      'A harmonious pairing of slender brushed bangles, a soft sculpted ring, and a delicate fine chain crafted in warm 22K gold.',
    finish: 'Satin brushed gold',
  },
  {
    id: 'celeste-ring',
    name: 'Celeste Ring',
    material: '925 Sterling Silver',
    metal: 'Silver',
    audience: 'Women',
    categories: ['Silver Jewellery', 'Statement Jewellery', 'Occasion Jewellery'],
    occasion: 'Celebrations',
    image: '/images/prod-celeste-ring.jpg',
    alt: 'Celeste solitaire ring with pavé shoulders against sculpted dark waves',
    description:
      'A luminous solitaire framed by finely set shoulders—quiet brilliance designed for unforgettable evenings and milestones.',
    finish: 'Mirror-polish setting',
  },
  {
    id: 'veda-bracelet',
    name: 'Veda Cuff',
    material: '18K Gold',
    metal: 'Gold',
    audience: 'Women',
    categories: ['Gold Jewellery', 'Contemporary Jewellery', 'Everyday Jewellery'],
    occasion: 'Everyday',
    image: '/images/prod-veda-bracelet.jpg',
    alt: 'Veda architectural cuff bracelet in 18K muted gold on travertine',
    description:
      'Soft organic contours shaped into a modern open cuff, bringing understated warmth to both tailored silhouettes and evening silk.',
    finish: 'Warm satin gold',
  },
  {
    id: 'kaira-earrings',
    name: 'Kaira Drop Earrings',
    material: '18K Gold',
    metal: 'Gold',
    audience: 'Women',
    categories: ['Gold Jewellery', 'Statement Jewellery', 'Contemporary Jewellery'],
    occasion: 'Celebrations',
    image: '/images/prod-kaira-earrings.jpg',
    alt: 'Kaira elongated sculptural drop earrings in 18K muted gold',
    description:
      'Elongated sculptural silhouettes that catch movement softly without excess weight—modern femininity distilled into pure form.',
    finish: 'Hand-buffed matte gold',
  },
  {
    id: 'luna-earrings',
    name: 'Luna Sterling Hoops',
    material: '925 Sterling Silver',
    metal: 'Silver',
    audience: 'Women',
    categories: ['Silver Jewellery', 'Everyday Jewellery', 'Contemporary Jewellery'],
    occasion: 'Everyday',
    image: '/images/prod-luna-earrings.jpg',
    alt: 'Close-up of woman wearing delicate Luna 925 sterling silver hoop earrings',
    description:
      'Fine modern hoops cast in cool 925 sterling silver, designed to frame the face with calm, effortless clarity.',
    finish: 'Luminous polished silver',
  },
  {
    id: 'arjun-chain',
    name: 'Arjun Link Chain',
    material: '18K Gold',
    metal: 'Gold',
    audience: 'Men',
    categories: ['Gold Jewellery', 'Everyday Jewellery', 'Contemporary Jewellery'],
    occasion: 'Everyday',
    image: '/images/prod-arjun-chain.jpg',
    alt: 'Arjun contemporary men’s flattened link chain in 18K muted gold',
    description:
      'A sleek flattened curb-link chain tailored with clean weight and balanced proportion for composed, everyday masculine elegance.',
    finish: 'Brushed flat-link gold',
  },
  {
    id: 'anaya-bangles',
    name: 'Anaya Bangle Pair',
    material: '22K Gold',
    metal: 'Gold',
    audience: 'Women',
    categories: ['Gold Jewellery', 'Occasion Jewellery', 'Statement Jewellery'],
    occasion: 'Weddings',
    image: '/images/prod-anaya-bangle.jpg',
    alt: 'Anaya slender fluted 22K gold bangle pair on pale ivory limestone',
    description:
      'A slender pair of fluted bangles finished in rich 22K gold—honouring quiet heritage craftsmanship meant to be worn together or stacked.',
    finish: 'Fine-fluted brushed gold',
  },
  {
    id: 'mira-earrings',
    name: 'Mira Pearl Earrings',
    material: '925 Sterling Silver',
    metal: 'Silver',
    audience: 'Women',
    categories: ['Silver Jewellery', 'Occasion Jewellery', 'Statement Jewellery'],
    occasion: 'Weddings',
    image: '/images/prod-mira-pendant.jpg',
    alt: 'Mira traditional silver-toned statement earrings with luminous pearl drops',
    description:
      'Graceful pearl-drop accents framed in sculpted silverwork—bridging festive heritage silhouettes with refined contemporary ease.',
    finish: 'Antiqued silver & pearl finish',
  },
  {
    id: 'dev-ring',
    name: 'Dev Stacked Bands',
    material: '925 Sterling Silver',
    metal: 'Silver',
    audience: 'Men',
    categories: ['Silver Jewellery', 'Contemporary Jewellery', 'Everyday Jewellery'],
    occasion: 'Everyday',
    image: '/images/prod-dev-ring.jpg',
    alt: 'Dev textured stacked band rings in dark sculpted sterling silver',
    description:
      'Woven and braided relief textures shaped into substantial silver bands—quiet character built for modern everyday wear.',
    finish: 'Oxidised brushed silver',
  },
  {
    id: 'sol-chain',
    name: 'Sol Layered Chain',
    material: '925 Sterling Silver',
    metal: 'Silver',
    audience: 'Men',
    categories: ['Silver Jewellery', 'Everyday Jewellery', 'Contemporary Jewellery'],
    occasion: 'Gifting',
    image: '/images/prod-sol-bracelet.jpg',
    alt: 'Sol layered minimalist chain necklace in 925 sterling silver',
    description:
      'Clean, articulated links in cool sterling silver designed for effortless layering or singular understatement.',
    finish: 'Polished sterling silver',
  },
  {
    id: 'tara-kids-bracelet',
    name: 'Tara Keepsake Bracelet',
    material: '925 Sterling Silver',
    metal: 'Silver',
    audience: 'Kids',
    categories: ['Silver Jewellery', 'Everyday Jewellery'],
    occasion: 'Gifting',
    image: '/images/cat-kids.jpg',
    alt: 'Delicate silver heart charm bracelet worn in warm sunlight',
    description:
      'A gentle, finely proportioned sterling silver charm bracelet made for little celebrations and treasured family milestones.',
    finish: 'Smooth rounded polish',
  },
  {
    id: 'sora-gold-pendant',
    name: 'Sora Petite Pendant',
    material: '16K Gold',
    metal: 'Gold',
    audience: 'Kids',
    categories: ['Gold Jewellery', 'Everyday Jewellery'],
    occasion: 'Gifting',
    image: '/images/occ-gifting.jpg',
    alt: 'Sora delicate diamond-shaped petite pendant in 16K gold on ivory silk',
    description:
      'A feather-light geometric gold pendant suspended on a fine chain—an understated keepsake crafted for gifting and gentle wear.',
    finish: 'Soft satin gold',
  },
];

export const GOLD_EDIT = {
  eyebrow: '22K · 18K · 16K Gold',
  heading: 'The Gold Edit',
  subheading: 'Timeless gold, crafted for generations.',
  heroImage: '/images/gold-edit-hero.jpg',
  heroAlt: 'Architectural display of 22K, 18K, and 16K gold necklaces, cuffs, and earrings on warm sandstone',
  cta: 'Explore Gold',
  purities: [
    {
      label: '22K Gold',
      description: 'Traditional richness with timeless elegance.',
    },
    {
      label: '18K Gold',
      description: 'A refined balance of purity and contemporary design.',
    },
    {
      label: '16K Gold',
      description: 'Modern jewellery designed for contemporary expression.',
    },
  ],
};

export const SILVER_EDIT = {
  eyebrow: '925 Sterling Silver',
  heading: 'The Silver Edit',
  subheading: 'Modern elegance in every detail.',
  cta: 'Explore Silver',
  categories: ['Rings', 'Earrings', 'Bracelets', 'Necklaces', 'Pendants', 'Other Silver Jewellery'],
};

export const SIGNATURE_PIECE = {
  eyebrow: 'The Signature Piece',
  name: 'The Radhe Collar Necklace',
  description: 'A timeless expression of refined craftsmanship.',
  material: '22K Gold',
  cta: 'Discover Piece',
  image: '/images/signature-piece.jpg',
  imageAlt: 'Sculpted twisted 22K muted champagne gold collar necklace resting on honed travertine stone',
  productDetail: {
    id: 'signature-radhe-collar',
    name: 'The Radhe Collar Necklace',
    material: '22K Gold',
    metal: 'Gold',
    audience: 'Women',
    categories: ['Gold Jewellery', 'Statement Jewellery', 'Occasion Jewellery'],
    occasion: 'Weddings',
    image: '/images/signature-piece.jpg',
    alt: 'Sculpted twisted 22K muted champagne gold collar necklace',
    description:
      'A fluid, twisted gold collar crafted to rest gracefully along the collarbone—bridging traditional Indian warmth with contemporary architectural quiet.',
    finish: 'Hand-finished brushed champagne gold',
  },
};

export const OCCASIONS = [
  {
    id: 'Everyday',
    title: 'Everyday',
    description: 'Quiet luxury for everyday living.',
    image: '/images/occ-everyday.jpg',
    alt: 'Minimal sculpted 18K gold open cuff resting on warm travertine stone',
  },
  {
    id: 'Celebrations',
    title: 'Celebrations',
    description: 'Pieces made to shine with your special moments.',
    image: '/images/occ-celebrations.jpg',
    alt: 'Woman wearing layered gold necklace and delicate drop earrings in ivory silk',
  },
  {
    id: 'Weddings',
    title: 'Weddings',
    description: 'Timeless jewellery for unforgettable beginnings.',
    image: '/images/occ-weddings.jpg',
    alt: 'Refined bridal layered gold necklaces paired with rich silk embroidery',
  },
  {
    id: 'Gifting',
    title: 'Gifting',
    description: 'A meaningful expression for someone special.',
    image: '/images/occ-gifting.jpg',
    alt: 'Delicate petite gold geometric pendant resting on soft ivory silk',
  },
];

export const MATERIALS = [
  {
    index: '01',
    title: '22K Gold',
    description: 'Rich, timeless and traditionally cherished.',
  },
  {
    index: '02',
    title: '18K Gold',
    description: 'A refined balance of purity and durability.',
  },
  {
    index: '03',
    title: '16K Gold',
    description: 'Contemporary elegance for modern jewellery.',
  },
  {
    index: '04',
    title: '925 Sterling Silver',
    description: 'Pure, versatile and designed for everyday sophistication.',
  },
];

export const CRAFTSMANSHIP_STORY = {
  eyebrow: 'About SRK Jewels',
  headingLine1: 'Rooted In Trust.',
  headingLine2: 'Crafted For Tomorrow.',
  paragraphs: [
    'Every piece at Shree Radhe Krishna Jewels begins with quiet attention to proportion, finish, and balance—honouring fine jewellery craftsmanship while embracing a refined modern sensibility.',
    'Whether chosen for daily wear or a cherished family milestone, our gold and sterling silver collections are curated with enduring quality and honest simplicity at heart.',
  ],
  pillars: ['Thoughtful Craftsmanship', 'Attention to Detail', 'Timeless Expression'],
  cta: 'About SRK Jewels',
  image: '/images/craftsmanship.jpg',
  imageAlt: 'Close-up of tailored shirt cuff featuring a refined gold signet ring and band',
};

export const GENERATIONS = {
  headingLine1: 'For Her.',
  headingLine2: 'For Him.',
  headingLine3: 'For Them.',
  items: [
    {
      label: 'Women',
      image: '/images/cat-women.jpg',
      alt: 'Timeless gold jewellery curated for women',
    },
    {
      label: 'Men',
      image: '/images/cat-men.jpg',
      alt: 'Contemporary gold and silver jewellery curated for men',
    },
    {
      label: 'Kids',
      image: '/images/cat-kids.jpg',
      alt: 'Delicate keepsake jewellery curated for kids',
    },
  ],
};

export const EDITORIAL_BANNER = {
  eyebrow: 'SRK Jewels Campaign',
  headingLine1: 'Timeless Beauty,',
  headingLine2: 'Modern Expression',
  cta: 'Explore The Collection',
  image: '/images/banner-editorial.jpg',
  imageAlt: 'Fine gold and sterling silver jewellery draped artfully across warm taupe silk and limestone',
};

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: '/images/brand-intro.jpg',
    alt: 'Sculptural gold bangles and ring resting on warm travertine stone',
  },
  {
    id: 'ig-2',
    image: '/images/prod-kaira-earrings.jpg',
    alt: 'Kaira 18K muted gold sculptural drop earrings on pale stone',
  },
  {
    id: 'ig-3',
    image: '/images/prod-arjun-chain.jpg',
    alt: 'Arjun 18K gold flattened curb-link chain on warm limestone',
  },
  {
    id: 'ig-4',
    image: '/images/prod-celeste-ring.jpg',
    alt: 'Celeste solitaire ring against dark sculptural waves',
  },
  {
    id: 'ig-5',
    image: '/images/prod-anaya-bangle.jpg',
    alt: 'Anaya fluted 22K gold bangle pair on pale ivory limestone',
  },
  {
    id: 'ig-6',
    image: '/images/occ-gifting.jpg',
    alt: 'Delicate petite gold pendant resting on soft ivory silk',
  },
];

/**
 * Editable placeholder quotes — replace with verified client testimonials before launch.
 */
export const TESTIMONIALS = [
  {
    id: 'quote-1',
    quote: 'Replace with a real client reflection on wearing their SRK Jewels piece for a cherished family moment.',
    author: 'Client Name — Editable',
  },
  {
    id: 'quote-2',
    quote: 'Replace with a real client review highlighting craftsmanship, design restraint, and personal service.',
    author: 'Client Name — Editable',
  },
  {
    id: 'quote-3',
    quote: 'Replace with a real client note sharing how their gold or silver keepsake complements everyday life.',
    author: 'Client Name — Editable',
  },
];

export function buildWhatsAppUrl(message) {
  const digits = BRAND.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits || digits.includes('X')) {
    return '#contact';
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
