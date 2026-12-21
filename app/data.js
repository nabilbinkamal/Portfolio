export const WHATSAPP_NUMBER = '8801711673299';
export const WHATSAPP_DISPLAY = '+880 1711-673299';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hi Nabil, I’d like to talk about building a website or app.',
)}`;
export const FIVERR_URL = 'https://www.fiverr.com/nabil_bin_kamal/';

export const projects = [
  {
    id: 'arham-clothing',
    name: 'Arham Clothing',
    domain: 'arhamclothing.com',
    href: 'https://arhamclothing.com',
    category: 'E-commerce website',
    year: '2026',
    image: '/images/arham-clothing.webp',
    imageAlt: 'Folded heavyweight cotton shirts stacked on dark concrete in warm side light',
    summary:
      'Minimalist everyday clothing storefront built for shoppers across Bangladesh with Men, Women, and Kids collections, shopping bag, order tracking, and Cash on Delivery checkout.',
    highlights: ['Category storefront', 'Order tracking', 'Cash on Delivery'],
    layout: 'wide-left',
  },
  {
    id: 'desk-kingdom',
    name: 'Desk Kingdom',
    domain: 'deskkingdom.online',
    href: 'https://deskkingdom.online',
    category: 'Community platform',
    year: '2026',
    image: '/images/desk-kingdom.webp',
    imageAlt: 'Minimal dark football stadium tunnel opening toward a lit green pitch at dusk',
    summary:
      'Account marketplace and middleman verification platform serving two eFootball Mobile communities (260K+ and 205K+ members), complete with admin directories and step-by-step deal flows.',
    highlights: ['Middleman verification', 'Admin directory', 'Guided deal flow'],
    layout: 'split',
  },
  {
    id: 'aureon',
    name: 'Aureon',
    domain: 'aureonbd.com',
    href: 'https://aureonbd.com',
    category: 'Full-stack store',
    year: '2026',
    image: '/images/aureon.webp',
    imageAlt: 'Tailored matte black coat hanging against dark concrete lit by soft golden window light',
    summary:
      'Monochrome apparel store engineered end-to-end with React, Node.js, Express, and MySQL — featuring wishlist persistence, cart state, Google sign-in, and Cash on Delivery ordering.',
    highlights: ['React & Node.js API', 'MySQL database', 'Google sign-in'],
    layout: 'split',
  },
  {
    id: 'blackhole-gadget',
    name: 'Blackhole Gadget',
    domain: 'blackholegadget.com',
    href: 'https://blackholegadget.com',
    category: 'Retail storefront',
    year: '2026',
    image: '/images/blackhole-gadget.webp',
    imageAlt: 'Minimal matte black desk dial, earbuds case, and smartphone resting on dark slate stone',
    summary:
      'Online gadget retail storefront focused on straightforward product browsing, mobile readability, and a fast path from discovery to purchase.',
    highlights: ['Mobile-first layout', 'Product catalog', 'Fast browsing'],
    layout: 'wide-right',
  },
];

export const spotlights = [
  {
    id: 'desk-kingdom',
    label: 'Desk Kingdom',
    domain: 'deskkingdom.online',
    href: 'https://deskkingdom.online',
    image: '/images/desk-kingdom.webp',
    imageAlt: 'Minimal dark football stadium tunnel opening toward a lit green pitch at dusk',
    role: 'Community marketplace build',
    summary:
      'High-value account trades depend on trust. Desk Kingdom organizes two active Facebook communities into one clear place where buyers and sellers can verify official middlemen before any deal starts.',
    details: [
      { label: 'Community reach', value: '260K+ Help Desk & 205K+ Brand Desk members' },
      { label: 'Core flows', value: 'Admin & moderator directory, verify/report middleman, deal guide' },
      { label: 'Built for', value: 'Fast mobile checks during live social deals' },
    ],
  },
  {
    id: 'aureon',
    label: 'Aureon',
    domain: 'aureonbd.com',
    href: 'https://aureonbd.com',
    image: '/images/aureon.webp',
    imageAlt: 'Tailored matte black coat hanging against dark concrete lit by soft golden window light',
    role: 'Full-stack e-commerce build',
    summary:
      'Aureon keeps every step of online shopping clean and dependable — from saving pieces to a wishlist and signing in with Google to placing a Cash on Delivery order backed by a live database.',
    details: [
      { label: 'Frontend', value: 'React & Vite storefront with persistent cart and wishlist' },
      { label: 'Backend & data', value: 'Node.js, Express API, MySQL database, image uploads' },
      { label: 'Accounts & checkout', value: 'Firebase Google sign-in, JWT sessions, Cash on Delivery' },
    ],
  },
];

export const services = [
  {
    name: 'Website development',
    description:
      'Custom business sites, brand storefronts, and community platforms built for speed, clean code, and responsive mobile layouts.',
    scope: 'Business sites · Brand launches',
  },
  {
    name: 'App development',
    description:
      'Practical web and mobile apps shaped around real user flows — from early prototype to a working, shippable release.',
    scope: 'Web apps · Mobile builds',
  },
  {
    name: 'E-commerce storefronts',
    description:
      'Complete online stores with product catalogs, carts, wishlists, order tracking, customer accounts, and Cash on Delivery checkout.',
    scope: 'Cart · Auth · Backend APIs',
  },
  {
    name: 'Updates & maintenance',
    description:
      'Ongoing feature additions, performance improvements, bug fixes, and domain updates for websites and apps already live.',
    scope: 'Fixes · New features',
  },
];

export const processSteps = [
  {
    title: 'Define the scope',
    description:
      'We clarify what the website or app needs to do, who will use it, and what belongs in the first release.',
  },
  {
    title: 'Build the product',
    description:
      'Pages, interactions, APIs, and data models are built cleanly so you can test the real thing early.',
  },
  {
    title: 'Check every screen',
    description:
      'Desktop, tablet, and phone layouts get tested carefully — along with links, navigation, and key user flows.',
  },
  {
    title: 'Launch & hand off',
    description:
      'The site or app goes live on your domain with clear handoff notes and ongoing support when you need updates.',
  },
];

export const journey = [
  {
    period: 'First chapter',
    title: 'Started at Frooxi',
    description:
      'Got my start working around interfaces at Frooxi, a software development company. Seeing screens come alive pushed me toward building the real product behind them.',
  },
  {
    period: 'Shift to engineering',
    title: 'Web & app development',
    description:
      'Moved away from pure interface work to focus on full website and app development — shipping live e-commerce stores and community platforms for real users.',
  },
  {
    period: 'Now',
    title: 'Admission phase & client work',
    description:
      'Completed HSC and passed the Medical Admission Test. While planning the next step toward university, I continue building websites and apps for clients on WhatsApp and Fiverr.',
  },
];
