// Shared site-wide data used by Header and Footer.

export const SITE = {
  name: 'JSW SEVERFIELD STRUCTURES LIMITED',
  // Tip: download this file into /public/images/logo.png and change to '/images/logo.png'
  logo: 'https://www.jssl.in/images/logo.png',
  address: [
    '07-08, B-WING, GROUND FLOOR,',
    'ART GUILD HOUSE, PHOENIX CITY,',
    'L.B.S. MARG, KURLA (WEST), MUMBAI - 400070.',
  ],
  phone: '+ 91 2267317000',
  email: 'INFO@JSSL.IN',
};

// "About Us" dropdown
export const aboutMenu = [
  { label: 'EHS', href: '/ehs' },
  { label: 'CSR', href: '/csr' },
  { label: 'Management', href: '/management' },
];

// Main menu (About Us is rendered separately because it has a dropdown)
export const mainNav = [
  { label: 'EXPERTISE', href: '/expertise' },
  { label: 'MANUFACTURING', href: '/manufacturing' },
  { label: 'PROJECTS', href: '/projects' },
  { label: 'CAREERS', href: '/careers' },
  { label: 'CONTACT US', href: '/contact' },
];

export const footerColumns = [
  {
    title: 'ABOUT US',
    links: [
      { label: 'INTRODUCTION', href: '#' },
      { label: 'MANAGEMENT TEAM', href: '/management' },
      { label: 'AWARDS & RECOGNITION', href: '#' },
      { label: 'INVESTOR INFORMATION', href: '#' },
      { label: 'EHS', href: '/ehs' },
      { label: 'CSR', href: '/csr' },
      { label: 'RDSO', href: '#' },
    ],
  },
  {
    title: 'OUR EXPERTISE',
    links: [
      { label: 'DESIGN & ENGINEERING', href: '#' },
      { label: 'FABRICATION', href: '#' },
      { label: 'ERECTION', href: '#' },
    ],
  },
  {
    title: 'PROJECTS',
    links: [
      { label: 'REAL ESTATE', href: '#' },
      { label: 'INDUSTRIAL', href: '#' },
      { label: 'INFRASTRUCTURE', href: '#' },
      { label: 'SEVERFIELD UK PROJECTS', href: '#' },
    ],
  },
  {
    title: 'HOME',
    links: [
      { label: 'MANUFACTURING', href: '/manufacturing' },
      { label: 'CAREERS', href: '/careers' },
      { label: 'CONTACT US', href: '/contact' },
    ],
  },
];

export const legalLinks = [
  { label: 'PRIVACY POLICY', href: '#' },
  { label: 'TERMS OF USE', href: '#' },
  { label: 'SITEMAP', href: '#' },
];
