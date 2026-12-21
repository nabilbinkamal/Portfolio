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
    role: 'End-to-end storefront build',
    image: '/images/arham-live.webp',
    imageAlt: 'Live desktop screenshot of the Arham Clothing storefront showing The New Standard hero and featured everyday essentials',
    previewMode: 'live-capture',
    previewNote: 'Live capture from arhamclothing.com',
    summary:
      'Minimalist everyday clothing storefront built for shoppers across Bangladesh with Men, Women, and Kids collections, shopping bag, order tracking, and Cash on Delivery checkout.',
    fullStory:
      'Designed to let heavyweight essentials speak for themselves, Arham Clothing keeps navigation simple across Men, Women, and Kids collections. Shoppers can browse drops, manage saved pieces and their bag, track existing orders, and check out with Cash on Delivery nationwide.',
    highlights: ['Category storefront', 'Order tracking', 'Cash on Delivery'],
    layout: 'wide-left',
    accent: '#d9a473',
  },
  {
    id: 'desk-kingdom',
    name: 'Desk Kingdom',
    domain: 'deskkingdom.online',
    href: 'https://deskkingdom.online',
    category: 'Community platform',
    year: '2026',
    role: 'Community marketplace build',
    image: '/images/desk-kingdom.webp',
    imageAlt: 'Dark football stadium tunnel opening toward a glowing pitch at dusk',
    previewMode: 'mockup',
    previewNote: 'Visual preview based on deskkingdom.online (live capture blocked by site firewall)',
    summary:
      'Account marketplace and middleman verification platform serving two eFootball Mobile communities (260K+ and 205K+ members), complete with admin directories and step-by-step deal flows.',
    fullStory:
      'High-value account trades depend on trust. Desk Kingdom brings together eFootball Help Desk (260K+ members) and eFootball Brand Desk (205K+ members) into one fast dark-themed platform with verified admin and moderator lists, a step-by-step deal guide, and instant middleman verification.',
    highlights: ['Middleman verification', 'Admin directory', 'Guided deal flow'],
    layout: 'split',
    accent: '#8ec499',
  },
  {
    id: 'aureon',
    name: 'Aureon',
    domain: 'aureonbd.com',
    href: 'https://aureonbd.com',
    category: 'Full-stack store',
    year: '2026',
    role: 'Full-stack e-commerce build',
    image: '/images/aureon.webp',
    imageAlt: 'Tailored matte black coat hanging against dark concrete lit by soft golden light',
    previewMode: 'mockup',
    previewNote: 'Visual preview based on aureonbd.com codebase (live capture blocked by site firewall)',
    summary:
      'Monochrome apparel store engineered end-to-end with React, Node.js, Express, and MySQL — featuring wishlist persistence, cart state, Google sign-in, and Cash on Delivery ordering.',
    fullStory:
      'Aureon combines a sleek monochromatic React + Vite storefront with a dedicated Node.js, Express, and MySQL backend. It includes Firebase Google sign-in with JWT sessions, wishlist and bag persistence, product uploads, dynamic mega-menu categories, and Cash on Delivery ordering.',
    highlights: ['React & Node.js API', 'MySQL database', 'Google sign-in'],
    layout: 'split',
    accent: '#b4a9ef',
  },
  {
    id: 'blackhole-gadget',
    name: 'Black Hole Gadget',
    domain: 'blackholegadget.shop',
    href: 'https://blackholegadget.shop',
    category: 'E-commerce store',
    year: '2026',
    role: 'Online gadget store build',
    image: '/images/blackhole-gadget.webp',
    imageAlt: 'Minimal matte black desk dial, earbuds case, and smartphone resting on dark slate stone',
    previewMode: 'mockup',
    previewNote: 'Visual preview based on blackholegadget.shop (live capture blocked by site firewall)',
    summary:
      'Online gadget storefront built for Bangladesh featuring Audio, Power, and Wearables collections, live search, order tracking, guest checkout, and Cash on Delivery.',
    fullStory:
      'Black Hole Gadget gives everyday tech shoppers a clean, focused store for headphones, earbuds, smartwatches, chargers, and desk accessories. It supports category browsing across Audio, Power, and Wearables, product search, guest checkout, order tracking, and nationwide Cash on Delivery.',
    highlights: ['Audio · Power · Wearables', 'Guest checkout', 'Order tracking'],
    layout: 'wide-right',
    accent: '#e2ba70',
  },
];

export const spotlights = [
  {
    id: 'desk-kingdom',
    label: 'Desk Kingdom',
    domain: 'deskkingdom.online',
    href: 'https://deskkingdom.online',
    image: '/images/desk-kingdom.webp',
    imageAlt: 'Dark football stadium tunnel opening toward a glowing pitch at dusk',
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
    imageAlt: 'Tailored matte black coat hanging against dark concrete lit by soft golden light',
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
