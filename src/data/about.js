// About Us page content. Edit text / add items here instead of touching the components.
// Images live in /public/images/about/ (see the rename table in the chat).

const IMG = '/images/about';

export const aboutIntroText =
  'Established in 2009, JSW Severfield Structures Limited brings together the manufacturing strength of JSW Steel and the structural steel expertise of Severfield. JSSL provides integrated design, fabrication and erection solutions across commercial, residential, industrial, infrastructure and data centre projects.';

export const aboutStats = [
  { to: 250, suffix: '+', label: 'Projects\nCompleted' },
  { to: 750, suffix: 'K+', label: 'Tonnes\nDelivered' },
  { to: 175, suffix: 'K+', label: 'Tonnes Annual\nFabrication Capability' },
];

// `red: true` gives the card the red dashed border
export const missionVision = [
  {
    icon: `${IMG}/mission.png`,
    title: 'OUR MISSION',
    text: 'To bring engineering expertise, precision manufacturing and responsible execution together, helping clients realise the full potential of structural steel.',
    red: false,
  },
  {
    icon: `${IMG}/vision.png`,
    title: 'OUR VISION',
    text: 'To lead structural construction in India through the quality of our work, the strength of our partnerships and the capability of our people.',
    red: true,
  },
];

export const coreValues = [
  { icon: `${IMG}/values/delight-our-customer.svg`, label: 'Delight Our\nCustomer' },
  { icon: `${IMG}/values/develop-our-people.svg`, label: 'Develop\nOur People' },
  { icon: `${IMG}/values/depend-on-each-other.svg`, label: 'Depend On\nEach Other' },
  { icon: `${IMG}/values/deliver-on-commitment.svg`, label: 'Deliver On\nCommitment' },
];

export const valueProps = [
  { image: `${IMG}/value-prop/reduced-construction-time.jpg`, title: 'Reduced Construction Time' },
  { image: `${IMG}/value-prop/building-with-steel.jpg`, title: 'The advantages of building with steel' },
  { image: `${IMG}/value-prop/carpet-area.jpg`, title: 'Design Flexibility' },
  { image: `${IMG}/value-prop/lighter-foundations.jpg`, title: 'Sustainable & Recyclable' },
  { image: `${IMG}/value-prop/spans.jpg`, title: 'Quality & Precision' },
  { image: `${IMG}/value-prop/spans.jpg`, title: 'Quality & Precision' },
];

export const team = [
  {
    role: '[Executive Chairman]',
    name: 'Dr Derek Randall,',
    text: 'Brings extensive experience in the structural steel industry, guiding strategy, growth and long-term partnerships.',
    image: 'https://www.jssl.in/images/pic-derek.jpg?17092026',
  },
  {
    role: '[Chief Financial Officer]',
    name: 'Mr Santanu Choudhury,',
    text: 'Leads finance, business transaction structuring, strategy and stakeholder management.',
    image: 'https://www.jssl.in/images/pic-santanu.jpg?17092026',
  },
  {
    role: '[Executive Director]',
    name: 'Mr Tirthankar Roy,',
    text: 'Leads strategy, procurement, project delivery, future investments and key business initiatives.',
    image: 'https://www.jssl.in/images/pic-tirthankar.jpg?17092026',
  },
  {
    role: '[Chief Technology Officer]',
    name: 'Mr Prasad Sawant,',
    text: 'Leads engineering, design and erection technology development across business verticals.',
    image: 'https://www.jssl.in/images/pic-prasad.jpg?17092026',
  },
];

// href = link to the award PDF / image
export const awards = [
  { num: '01', title: 'SAFETY\nRECOGNITION', href: '#' },
  { num: '02', title: 'WORKPLACE\nRECOGNITION', href: '#' },
  { num: '03', title: 'PROJECT\nRECOGNITION', href: '#' },
];

export const csrItems = [
  { icon: `${IMG}/csr/education.png`, label: 'Education' },
  { icon: `${IMG}/csr/vocational.png`, label: 'Vocational\nDevelopment' },
  { icon: `${IMG}/csr/healthcare.png`, label: 'Healthcare' },
  { icon: `${IMG}/csr/clean-water.png`, label: 'Clean water' },
  { icon: `${IMG}/csr/sanitation.png`, label: 'Sanitation' },
  { icon: `${IMG}/csr/sport.png`, label: 'Sport' },
];

export const ehsItems = [
  { icon: `${IMG}/ehs/risk.png`, title: 'Risk\nAssessment' },
  { icon: `${IMG}/ehs/training.png`, title: 'Training' },
  { icon: `${IMG}/ehs/inspections.png`, title: 'Inspections' },
  { icon: `${IMG}/ehs/audits.png`, title: 'Audits and Occupational Healthcare' },
];

export const galleryItems = [
  { image: `${IMG}/gallery/engineering-progress-and-community-impact.jpg`, caption: 'ALL' },
  { image: `${IMG}/gallery/people.jpg`, caption: 'PEOPLE' },
  { image: `${IMG}/gallery/csr.jpg`, caption: 'CSR' },
  { image: `${IMG}/gallery/projects.jpg`, caption: 'FACILITIES' },
  { image: `${IMG}/gallery/facilities.jpg`, caption: 'PROJECTS' },
];
