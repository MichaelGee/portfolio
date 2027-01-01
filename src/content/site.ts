// Every visible string on the site lives here. Edit copy in this file, not in components.

export type Img = {
  /** Path without size/extension, e.g. /images/work/iddera → iddera-800.avif, iddera-1600.webp */
  base: string;
  alt: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  role: string;
  period: string;
  summary: string[];
  stack: string[];
  href?: string;
  linkLabel?: string;
  note?: string;
  images: [Img, ...Img[]];
};

export type IndexItem = {
  title: string;
  kind: string;
  stack: string;
  href?: string;
  image?: Img;
};

export type Role = {
  company: string;
  role: string;
  period: string;
  note: string;
  contract?: boolean;
};

export const profile = {
  name: 'Michael Ekwere',
  first: 'Michael',
  last: 'Ekwere',
  role: 'Software engineer',
  location: 'Lagos, Nigeria',
  timezone: 'Africa/Lagos',
  email: 'michaelgatesjr@gmail.com',
  heroLine:
    'Software engineer in Lagos. I build web, mobile and AI-powered products for healthcare, retail and fintech teams.',
  now: 'Currently building at RetailStack and Iddera',
  portrait: {
    base: '/images/me',
    alt: 'Michael Ekwere smiling, wearing gold-rimmed glasses and a white polo shirt, against a black studio background',
  },
};

export const links = {
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michaelekwere' },
  github: { label: 'GitHub', href: 'https://github.com/MichaelGee' },
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
];

/** The intro paragraph. Highlighted phrases carry the real numbers. */
export const intro: { text: string; highlight?: boolean }[] = [
  { text: 'I’ve spent' },
  { text: 'six years', highlight: true },
  { text: 'shipping software people rely on.' },
  { text: 'Four years', highlight: true },
  { text: 'running a clinical platform’s web app. One night streaming Wizkid’s Made in Lagos concert to' },
  { text: '280,000 people.', highlight: true },
  { text: 'A crop-disease model small enough to run' },
  { text: 'offline on a phone.', highlight: true },
  { text: 'And lately, retail tools where' },
  { text: 'AI does the first pass', highlight: true },
  { text: 'and a person makes the call.' },
];

export const teams = ['RetailStack', 'Iddera', 'uduX', 'Schoolable', 'Stur', 'BankeasyNG', 'CloverHub'];

export const work = {
  title: 'Selected work',
  lede: 'Four products, from a concert stream to a clinic.',
  items: [
    {
      slug: 'retailstack',
      title: 'The back office a supermarket runs on',
      company: 'RetailStack',
      role: 'Software engineer, part-time',
      period: '2025 to now',
      summary: [
        'I built the n8n and OpenAI pipeline that checks incoming product data before an analyst signs it off, the mobile-first PWA used to capture it, and the Data Hub where analysts clean and store it.',
        'I also built the store back office, covering inventory, stock counts, purchase orders, staff and role-based access. I own the web apps across RetailStack’s products, working with the Laravel backend and mobile teams.',
      ],
      stack: ['React', 'TypeScript', 'n8n', 'OpenAI', 'PWA'],
      note: 'Private product. Screens shown with demo data.',
      images: [
        {
          base: '/images/work/retailstack-dara',
          alt: 'RetailStack back office in dark mode: Dara, the in-app assistant, summarising low stock, supplier orders and expiring items for a demo store',
        },
        {
          base: '/images/work/retailstack-orders',
          alt: 'RetailStack purchase orders screen with open order value, deliveries on the way and a list of supplier orders',
        },
      ],
    },
    {
      slug: 'iddera',
      title: 'A clinic’s whole workflow, in one app',
      company: 'Iddera',
      role: 'Senior frontend engineer',
      period: '2022 to now',
      summary: [
        'Clinicians use Iddera to manage patient records and message patients in real time. I have owned its web app for more than four years, working with product, UX and backend teams.',
        'I rebuilt the legacy admin into one maintainable app covering memberships, consultations and clinical notes.',
      ],
      stack: ['React', 'TypeScript', 'Real-time messaging', 'Design system'],
      href: 'https://www.iddera.com/',
      linkLabel: 'iddera.com',
      images: [{ base: '/images/work/iddera', alt: 'Iddera website: primary care built around your life, with a personal doctor' }],
    },
    {
      slug: 'made-in-lagos',
      title: '280,000 people, one live stream',
      company: 'uduX · Made in Lagos Live',
      role: 'Frontend engineer',
      period: '2020 to 2022',
      summary: [
        'Wizkid’s Made in Lagos concert streamed on uduX to 280,000 live viewers without degrading.',
        'Around it, I integrated Paystack subscriptions and built the React components that became the foundation of the platform.',
      ],
      stack: ['React', 'Redux', 'Storybook', 'Paystack'],
      href: 'https://madeinlagos.udux.com/',
      linkLabel: 'madeinlagos.udux.com',
      images: [{ base: '/images/work/mil', alt: 'Made in Lagos live concert streaming page on uduX' }],
    },
    {
      slug: 'stur',
      title: 'Commerce tools for African merchants',
      company: 'Stur Africa',
      role: 'Lead frontend, contract',
      period: '2025',
      summary: [
        'I led the frontend for Stur’s merchant dashboard, where sellers manage products, invoices, payments and orders.',
        'I also built the customer storefront and the landing page.',
      ],
      stack: ['React', 'TypeScript', 'Tailwind CSS'],
      href: 'https://app.stur.africa/',
      linkLabel: 'app.stur.africa',
      images: [
        {
          base: '/images/work/stur',
          alt: 'Stur merchant dashboard with total sales, products, orders, a sales chart for the day and recent orders',
        },
        {
          base: '/images/work/stur-login',
          alt: 'Stur sign-in screen: a woman smiling at her phone beside the line “Turn every chat into a checkout”, with email, Google and Apple sign-in',
        },
      ],
    },
  ] satisfies CaseStudy[],
};

export const moreWork = {
  title: 'More work',
  items: [
    {
      title: 'uduX Payments',
      kind: 'Payment portal for Paystack and mobile carriers',
      stack: 'React',
      href: 'https://payments.udux.com/',
      image: { base: '/images/work/payments', alt: 'uduX payments portal' },
    },
    {
      title: 'uduX',
      kind: 'Music streaming for African listeners',
      stack: 'React, Redux',
      href: 'https://udux.com/',
      image: { base: '/images/work/udux', alt: 'uduX music streaming web app' },
    },
    {
      title: 'Crop Doctor NG',
      kind: 'Offline Android app that spots crop disease from a leaf photo. Built from dataset to device: 96% test accuracy in a 2.9 MB model',
      stack: 'Flutter, TensorFlow',
    },
  ] satisfies IndexItem[],
};

export const about = {
  title: 'About',
  paragraphs: [
    'I’m Michael, a software engineer based in Lagos. I usually join small, remote teams early and take products from architecture to release. React and TypeScript are my strongest tools, and I work hands-on with AI automation, Flutter, payments and Node.js.',
    'I like hard domains, where software has to make clinical, financial or stock decisions feel obvious. Lately that means building AI into everyday work, from an OpenAI pipeline with human review to an offline Android app that spots crop disease from a photo of a leaf, built from the dataset up.',
  ],
  skills: [
    { group: 'Web and mobile', items: ['TypeScript', 'React', 'Next.js', 'Redux', 'Tailwind CSS', 'PWAs', 'Flutter'] },
    { group: 'AI and automation', items: ['OpenAI API', 'LLM workflows', 'n8n', 'Human-in-the-loop review', 'TensorFlow', 'On-device models'] },
    { group: 'Backend and integrations', items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Go', 'Paystack', 'GCP'] },
    { group: 'Engineering practice', items: ['System architecture', 'Design systems', 'Role-based access', 'Cypress', 'Storybook', 'Accessibility'] },
  ],
};

export const experience = {
  title: 'Experience',
  roles: [
    {
      company: 'RetailStack',
      role: 'Software engineer, part-time',
      period: 'Jun 2025 – now',
      note: 'AI review pipeline, product-data PWA, Data Hub and the store back office.',
    },
    {
      company: 'Iddera',
      role: 'Senior frontend engineer',
      period: 'Mar 2022 – now',
      note: 'Sole owner of the web app for a clinical platform with patient records and real-time messaging.',
    },
    {
      company: 'Stur Africa',
      role: 'Lead frontend',
      period: 'Mar – Apr 2025',
      note: 'Merchant dashboard, customer storefront and landing page.',
      contract: true,
    },
    {
      company: 'BankeasyNG',
      role: 'Frontend engineer',
      period: 'Sep 2024 – Feb 2025',
      note: 'Dashboard for banking clients and their customers, plus super-admin tools.',
      contract: true,
    },
    {
      company: 'Schoolable (YC W19)',
      role: 'Frontend engineer',
      period: 'Jan – Apr 2022',
      note: 'Frontend architecture for school invoicing with automated payment reminders.',
    },
    {
      company: 'uduX',
      role: 'Frontend engineer',
      period: 'Oct 2020 – Feb 2022',
      note: 'Made in Lagos live stream, Paystack subscriptions and the core component library.',
    },
    {
      company: 'CloverHub',
      role: 'Frontend intern',
      period: 'Jul 2019 – Oct 2020',
      note: 'Websites and landing pages for client brands.',
    },
  ] satisfies Role[],
  education: { school: 'Miva Open University', degree: 'B.Sc. Computer Science', period: '2023 – 2026' },
};

export const contact = {
  title: 'Let’s build something.',
  line: 'Hiring a software engineer, or have a product that needs one? Email is the quickest way to reach me.',
};
