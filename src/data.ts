// Every string, link and piece of seed data for the site lives here.
// Start editing from the top: SITE, then the page sections below it.

export const SITE = {
  name: 'Lastwerk',
  tagline: 'Web design and development studio',
  email: 'hello@lastwerk.studio',
  phone: '+49 30 5557 0190',
  address: ['Lastwerk Studio', 'Lohmühlenstraße 65', '12435 Berlin'],
  hours: 'Monday to Friday, 9:00–18:00 CET',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
  ],
}

/** Main navigation. The first four sit in the header; the menu shows all of them. */
export const NAV = [
  { label: 'Studio', to: '/studio' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Clients', to: '/#testimony' },
]
export const MENU = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Studio', to: '/studio' },
  { label: 'Careers', to: '/careers' },
  { label: 'Start a project', to: '/contact' },
]

/*
  Photography and renders. Every image on the site goes through this one
  constant: swap `src` for your own file in public/images/ (or any URL) and
  update `alt`. The placeholders are generated, not real client work.
  The `holo*` entries are the iridescent chrome objects (transparent webp);
  set one's `src` to '' to fall back to its SVG drawing in components/Holo.tsx.
*/
export const IMAGES = {
  aurora: { src: '/images/aurora.webp', alt: 'Soft translucent 3D forms in mint, peach and lilac on a pale background' },
  fold: { src: '/images/fold.webp', alt: 'Geometric shapes pressed into cream cotton paper beside a stack of colour-blocked book covers' },
  halcyon: { src: '/images/halcyon.webp', alt: 'Calm hotel lobby with a curved travertine reception desk and warm indirect light' },
  kite: { src: '/images/kite.webp', alt: 'Orange technical jacket hung against a green wall in hard sunlight' },
  meridian: { src: '/images/meridian.webp', alt: 'Two phones showing a banking app on a cobalt blue background' },
  nocturne: { src: '/images/nocturne.webp', alt: 'Swirling violet, magenta and teal liquid on black' },
  portrait: { src: '/images/portrait.webp', alt: 'The studio worktable with printed layouts, swatches and a moodboard in morning light' },
  ostra: { src: '/images/ostra.webp', alt: 'Ceramic jug and cups on linen in warm morning light' },
  glass: { src: '/images/glass.webp', alt: 'Clear glass carafe and tumbler casting light on a pale grey surface' },
  lookbook: { src: '/images/lookbook.webp', alt: 'Wooden bench with a folded throw beside a paper floor lamp in a bright room' },
  holoKnot: { src: '/images/holo/knot.webp', alt: '' },
  holoSphere: { src: '/images/holo/sphere.webp', alt: '' },
  holoCloud: { src: '/images/holo/cloud.webp', alt: '' },
  holoScissors: { src: '/images/holo/scissors.webp', alt: '' },
  holoStar: { src: '/images/holo/star.webp', alt: '' },
  holoPrism: { src: '/images/holo/prism.webp', alt: '' },
} as const satisfies Record<string, { src: string; alt: string }>
export type ImageKey = keyof typeof IMAGES

export const HOME = {
  stats: [
    { value: 300, label: ['Sites', 'shipped'] },
    { value: 120, label: ['Web apps', 'launched'] },
    { value: 98, label: ['Lighthouse', 'average'] },
  ],
  captionTop: 'Design and code in one small team',
  captionBottom: 'We design, build and ship fast, accessible websites and product interfaces',
  headline: ['Design', 'build', 'launch'],
  reachOut: 'Start a project',
  servicesTitle: ['Explore our', 'services'],
  manifestoTitle: ['The web', 'should feel', 'effortless'],
  manifesto:
    'Fast pages, obvious navigation and a codebase you can hand to any team. We design in the browser, build on modern frameworks and measure what matters: speed, accessibility and conversion.',
  approachTitle: ['How we', 'work'],
  workTitle: ['Selected', 'work'],
  testimonyTitle: ['Kind words', 'from clients'],
  clientsLabel: 'Trusted by teams at',
  cta: { title: ['Have a site', 'in mind?'], body: 'Tell us what you are building. We reply with a plan, a stack and a fixed price within two working days.', action: 'Start a project' },
}

export const CLIENTS = ['Aurora Labs', 'Fold Press', 'Halcyon Hotels', 'Kite Outdoor', 'Meridian', 'Nocturne Records', 'Ostra Home', 'Parallel', 'Sundial', 'Vantage']

export type Service = {
  slug: string
  title: string
  short: string
  art: HoloKind
  intro: string
  deliverables: string[]
}
export type HoloKind = 'knot' | 'sphere' | 'cloud' | 'scissors' | 'star' | 'prism'

export const SERVICES: Service[] = [
  {
    slug: 'web-design',
    title: 'Web design',
    short: 'Marketing sites that look sharp and load fast',
    art: 'cloud',
    intro: 'Editorial layouts, clear hierarchy and a component system your team can extend, designed at real sizes and tested on real devices.',
    deliverables: ['Art direction', 'Responsive page design', 'Design system and components', 'Interactive prototypes', 'Content and copy support'],
  },
  {
    slug: 'web-development',
    title: 'Web development',
    short: 'Type-safe front ends on modern frameworks',
    art: 'knot',
    intro: 'React and Next.js builds with a headless CMS, clean integrations and tests your engineers will keep. No page builders, no lock-in.',
    deliverables: ['React and Next.js builds', 'Headless CMS setup', 'API and third-party integrations', 'Automated tests and CI', 'Launch and handover'],
  },
  {
    slug: 'ux-ui',
    title: 'UX/UI design',
    short: 'Interfaces that make complex products obvious',
    art: 'prism',
    intro: 'Research, flows and interface design for web apps and dashboards. We test with real people on real tasks before a pixel is final.',
    deliverables: ['User research and interviews', 'Information architecture', 'User flows and wireframes', 'Interface design', 'Usability testing'],
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce',
    short: 'Shops that convert on the first visit',
    art: 'sphere',
    intro: 'Headless storefronts and Shopify builds where product pages load in under a second and checkout asks for as little as possible.',
    deliverables: ['Headless storefronts', 'Shopify builds', 'Checkout and payment flows', 'Product content systems', 'Analytics and A/B tests'],
  },
  {
    slug: 'performance-accessibility',
    title: 'Performance & accessibility',
    short: 'Fast, inclusive sites that rank and convert',
    art: 'star',
    intro: 'Core Web Vitals audits, WCAG 2.2 fixes and technical SEO, with performance budgets baked into the build rather than bolted on at the end.',
    deliverables: ['Core Web Vitals audits', 'WCAG 2.2 accessibility reviews', 'Technical SEO', 'Performance budgets', 'Monitoring and reports'],
  },
]

export const APPROACH = [
  { title: 'Design in the browser', body: 'We prototype in real components, so what you approve is what ships.', art: 'knot' as HoloKind, tone: 'violet' as const },
  { title: 'Performance budgets', body: 'Every page has a weight and speed target we test before launch.', art: 'scissors' as HoloKind, tone: 'white' as const },
  { title: 'One team, design and code', body: 'Designers and engineers share the same standup; nothing is lost in handoff.', art: 'star' as HoloKind, tone: 'white' as const },
  { title: 'Launch and beyond', body: 'We monitor, fix and report for 30 days after go-live, then hand over clean.', art: 'sphere' as HoloKind, tone: 'night' as const },
]

export const PROCESS = [
  { step: '01', title: 'Discover', body: 'Workshops, analytics and an audit of what you have. We leave with a one-page brief everyone signs.' },
  { step: '02', title: 'Design', body: 'Sitemap, wireframes and two or three routes, designed in the browser and argued for in plain language.' },
  { step: '03', title: 'Build', body: 'Components in a real codebase, weekly staging reviews, content migration and QA on real devices.' },
  { step: '04', title: 'Launch', body: 'Performance and accessibility checks, redirects, analytics and 30 days of support after go-live.' },
]

export const ENGAGEMENTS = [
  { name: 'Sprint', price: 'From €9k', length: '2–3 weeks', body: 'A focused burst: a landing page, a design refresh or a performance rescue.', points: ['One page or one component set', 'Two review rounds', 'Design files and code'] },
  { name: 'Project', price: 'From €35k', length: '6–12 weeks', body: 'A complete website or web app, from discovery to launch day.', points: ['Discovery and UX', 'Design and build', 'CMS and integrations', '30 days of launch support'], featured: true },
  { name: 'Partnership', price: 'From €8k / month', length: 'Ongoing', body: 'A dedicated design-and-build team that works like your in-house squad.', points: ['Reserved team capacity', 'Monthly roadmap', 'Priority fixes and releases'] },
]

export const FAQ = [
  { q: 'How soon can you start?', a: 'Most builds start three to four weeks after a brief is signed. Sprints can sometimes begin within a week.' },
  { q: 'Do you work with startups?', a: 'Yes. Around a third of our clients are seed to Series A. We have designed and shipped more than three hundred sites and web apps.' },
  { q: 'Do you build what you design?', a: 'Yes. Design and engineering sit in one team. You get the repository, the CMS and documentation your own developers can run.' },
  { q: 'What stack do you use?', a: 'React and Next.js on the front end, TypeScript throughout, and a headless CMS such as Sanity or Storyblok. We fit the stack to your team, not the other way round.' },
  { q: 'Who will I work with?', a: 'A design lead and an engineering lead run every project, with two to four people around them. You meet the whole team at kickoff and talk to them directly.' },
  { q: 'Where are you based?', a: 'In Berlin, working remotely with clients across Europe and North America. Workshops happen wherever suits you.' },
]

export type Project = {
  slug: string
  client: string
  title: string
  year: number
  disciplines: string[]
  cover: ImageKey
  gallery: ImageKey[]
  summary: string
  challenge: string
  approach: string
  results: { value: string; label: string }[]
  quote?: { text: string; name: string; role: string }
  accent: string
}

export const DISCIPLINES = ['Web design', 'Development', 'Product', 'E-commerce'] as const

export const PROJECTS: Project[] = [
  {
    slug: 'aurora-labs',
    client: 'Aurora Labs',
    title: 'A materials site that makes soft tech feel tangible',
    year: 2026,
    disciplines: ['Web design', 'Development'],
    cover: 'aurora',
    gallery: ['aurora', 'nocturne', 'glass'],
    summary: 'A marketing site for a bio-polymer lab: WebGL material studies, a headless CMS the science team edits, and 1.1s loads.',
    challenge: 'Aurora was raising a Series A with a fourteen-page brochure site that took six seconds to load. Investors could not see the material, only read about it.',
    approach: 'We built a Next.js site with a WebGL hero that renders the polymer itself, a Sanity CMS behind every claim, and a hard 180 KB JavaScript budget.',
    results: [
      { value: '1.1s', label: 'Largest Contentful Paint on 4G' },
      { value: '+64%', label: 'Demo requests after launch' },
      { value: '100', label: 'Lighthouse performance score' },
    ],
    quote: { text: 'Lastwerk gave our science a face online. Investors started the meeting talking about the site.', name: 'Dr. Ines Hartmann', role: 'Founder, Aurora Labs' },
    accent: '#b9a2ff',
  },
  {
    slug: 'meridian',
    client: 'Meridian',
    title: 'Online banking that fits in one hand',
    year: 2026,
    disciplines: ['Product', 'Development'],
    cover: 'meridian',
    gallery: ['meridian', 'aurora'],
    summary: 'A rebuild of Meridian’s web banking: 46 screens cut to 12, a design system of 180 components and an app that feels native in the browser.',
    challenge: 'Meridian’s banking app had grown to 46 screens off the home tab. Support calls were rising and the store rating had fallen to 3.1.',
    approach: 'Six weeks of research with 40 customers led to three tabs and one question per screen. We built the design system in code alongside their engineers.',
    results: [
      { value: '4.8', label: 'Store rating, up from 3.1' },
      { value: '−38%', label: 'Support calls in the first quarter' },
      { value: '180', label: 'Components in the system' },
    ],
    quote: { text: 'They sat with our engineers every week. Handoff was not a moment, it was the whole project.', name: 'Jonas Weber', role: 'VP Product, Meridian' },
    accent: '#3f5bff',
  },
  {
    slug: 'halcyon',
    client: 'Halcyon Hotels',
    title: 'One booking site for seven very different hotels',
    year: 2025,
    disciplines: ['Web design', 'E-commerce'],
    cover: 'halcyon',
    gallery: ['halcyon', 'lookbook', 'ostra'],
    summary: 'A booking site for seven small hotels that share a philosophy rather than a look: one system, a material palette per property.',
    challenge: 'Each hotel had its own site and booking engine. Guests never realised the seven belonged together, and direct bookings were only 18% of the total.',
    approach: 'One calm master site with a palette per property, a two-screen booking flow and room pages that sell the stay before the room.',
    results: [
      { value: '41%', label: 'Direct bookings, up from 18%' },
      { value: '7', label: 'Properties under one system' },
      { value: '2.1×', label: 'Time on site' },
    ],
    quote: { text: 'Calm, precise and very fast. Our seven hotels finally feel like one brand online.', name: 'Luca Bianchi', role: 'CEO, Halcyon Hotels' },
    accent: '#c7b49a',
  },
  {
    slug: 'kite-outdoor',
    client: 'Kite Outdoor',
    title: 'Campaign pages that survive a million visitors',
    year: 2025,
    disciplines: ['Web design', 'Development'],
    cover: 'kite',
    gallery: ['kite', 'nocturne'],
    summary: 'A colour-first spring campaign built as static pages: fourteen markets, six-second films and a 0.9s load on mobile.',
    challenge: 'Outdoor brands all shoot mountains. Kite needed to stand out in cities, where most of its customers live, without shipping a heavy campaign site.',
    approach: 'We left the mountains out, put the jackets on walls of pure colour and built the pages as static HTML that stays fast under launch-day traffic.',
    results: [
      { value: '62m', label: 'Campaign impressions' },
      { value: '+27%', label: 'Spring sales year on year' },
      { value: '0.9s', label: 'Mobile load time' },
    ],
    quote: { text: 'The bravest brief we ever wrote, and they made it look obvious. Spring sales were the best in our history.', name: 'Mara Olsen', role: 'Brand Director, Kite Outdoor' },
    accent: '#ff6a1f',
  },
  {
    slug: 'fold-press',
    client: 'Fold Press',
    title: 'A bookshop for forty titles a year',
    year: 2024,
    disciplines: ['Web design', 'E-commerce'],
    cover: 'fold',
    gallery: ['fold', 'glass'],
    summary: 'A catalogue and shop for an independent publisher: a strict grid, a fast search and a checkout that takes three taps.',
    challenge: 'Fold Press’s books were beautiful one by one but looked unrelated online, and every new title needed a hand-built page.',
    approach: 'We designed a cover grid with one free zone per title and wired it to their inventory, so the shop updates itself as the press publishes.',
    results: [
      { value: '40', label: 'Titles a year on the system' },
      { value: '3.9%', label: 'Shop conversion rate' },
      { value: '+19%', label: 'Repeat orders' },
    ],
    accent: '#2b2b2b',
  },
  {
    slug: 'nocturne',
    client: 'Nocturne Records',
    title: 'A release site that generates its own artwork',
    year: 2024,
    disciplines: ['Development', 'Product'],
    cover: 'nocturne',
    gallery: ['nocturne', 'aurora'],
    summary: 'A web app that turns every release’s audio into its own cover, shop entry and social loop.',
    challenge: 'Nocturne releases a record a week. Commissioning artwork and landing pages for each was slow and inconsistent.',
    approach: 'We built a tool that reads the stems in the browser, renders a fluid simulation and publishes a new release page without a developer touching it.',
    results: [
      { value: '52', label: 'Releases a year, zero briefs' },
      { value: '4×', label: 'Social engagement on release days' },
      { value: '1', label: 'Tool, open to the artists' },
    ],
    accent: '#7b3cff',
  },
  {
    slug: 'ostra-home',
    client: 'Ostra Home',
    title: 'A headless shop for a ceramics brand',
    year: 2023,
    disciplines: ['E-commerce', 'Web design'],
    cover: 'ostra',
    gallery: ['ostra', 'lookbook', 'glass'],
    summary: 'A headless shop that sells pottery like a morning ritual, with product pages that load in under a second.',
    challenge: 'Ostra was moving from markets to online and had no photography, no packaging and no shop.',
    approach: 'We art-directed one week of shoots, built the storefront on a headless CMS and kept every product page to one image and one clear action.',
    results: [
      { value: '€1.2m', label: 'Online sales in the first year' },
      { value: '0.8s', label: 'Product page load time' },
      { value: '0', label: 'Third-party scripts added' },
    ],
    accent: '#c2703d',
  },
]

export const TESTIMONIALS = [
  { quote: 'Lastwerk gave our science a face online. Investors started the meeting talking about the site.', name: 'Dr. Ines Hartmann', role: 'Founder, Aurora Labs', project: 'aurora-labs' },
  { quote: 'They sat with our engineers every week. Handoff was not a moment, it was the whole project.', name: 'Jonas Weber', role: 'VP Product, Meridian', project: 'meridian' },
  { quote: 'The bravest brief we ever wrote, and they made it look obvious. Spring sales were the best in our history.', name: 'Mara Olsen', role: 'Brand Director, Kite Outdoor', project: 'kite-outdoor' },
  { quote: 'Calm, precise and very fast. Our seven hotels finally feel like one brand online.', name: 'Luca Bianchi', role: 'CEO, Halcyon Hotels', project: 'halcyon' },
]

export const STUDIO = {
  title: ['Design', 'and build'],
  intro: 'Lastwerk is a studio of 24 designers and engineers in Berlin. Since 2015 we have designed, built and maintained websites and product interfaces for teams across Europe and North America.',
  stats: [
    { value: 24, label: 'People in the studio' },
    { value: 11, label: 'Years independent' },
    { value: 300, label: 'Sites shipped' },
    { value: 17, label: 'Countries served' },
  ],
  values: [
    { title: 'Design and code together', body: 'Designers and engineers work in the same files and the same standups, so what you approve is what ships.' },
    { title: 'Performance by default', body: 'Every page has a weight and speed budget, tested on real devices and slow networks before launch.' },
    { title: 'You own everything', body: 'Repository, CMS, design system and documentation are yours. No lock-in, ever.' },
  ],
  team: [
    { name: 'Lena Vogt', role: 'Founder, Design Director' },
    { name: 'Daniel Okafor', role: 'Engineering Lead' },
    { name: 'Sofia Marques', role: 'Head of Delivery' },
    { name: 'Yuki Tanaka', role: 'Lead Front-end Engineer' },
    { name: 'Ben Hollis', role: 'Senior Web Designer' },
    { name: 'Amira Haddad', role: 'Studio Manager' },
  ],
  awards: [
    { year: 2026, name: 'Awwwards', note: 'Site of the Day — Aurora Labs' },
    { year: 2025, name: 'CSS Design Awards', note: 'Website of the Month — Meridian' },
    { year: 2025, name: 'Webby Awards', note: 'Honoree, Best Practices — Halcyon Hotels' },
    { year: 2024, name: 'European Design Awards', note: 'Gold, Digital — Ostra Home' },
  ],
}

export type Role = {
  slug: string
  title: string
  team: string
  location: string
  type: string
  summary: string
  responsibilities: string[]
  requirements: string[]
}

export const CAREERS = {
  title: ['Build', 'with us'],
  intro: 'We hire rarely and carefully. If you care about the details of the web and like working in small, senior teams, we would love to see your work.',
  perks: [
    { title: 'Four-day weeks in August', body: 'The whole studio works Monday to Thursday all summer.' },
    { title: '€2,000 learning budget', body: 'Courses, books, conferences or a front-end workshop. Your call.' },
    { title: 'Hybrid, Berlin-first', body: 'Three days in the studio, two wherever you work best.' },
    { title: 'Ten percent time', body: 'Half a day a week for your own tools and experiments, shared at the studio demo.' },
  ],
}

export const ROLES: Role[] = [
  {
    slug: 'senior-frontend-engineer',
    title: 'Senior Front-end Engineer',
    team: 'Engineering',
    location: 'Berlin or remote (EU)',
    type: 'Full time',
    summary: 'Build fast, accessible sites in React and Next.js, from the component library to launch day.',
    responsibilities: ['Build and maintain production front ends', 'Own performance and accessibility budgets', 'Work with designers in the browser', 'Review code and mentor mid-level engineers'],
    requirements: ['Five or more years building for the production web', 'Expert TypeScript, React and Next.js', 'Strong CSS and accessibility fundamentals', 'Clear writing'],
  },
  {
    slug: 'senior-web-designer',
    title: 'Senior Web Designer',
    team: 'Design',
    location: 'Berlin, hybrid',
    type: 'Full time',
    summary: 'Design sites and design systems for clients like Aurora Labs and Meridian, from first routes to handover.',
    responsibilities: ['Art-direct sites from moodboard to handover', 'Build responsive layouts and component libraries', 'Prototype interactions in Figma or code', 'Present to clients and run weekly reviews'],
    requirements: ['Five or more years designing for the web', 'Excellent typography and layout', 'Fluent in Figma, comfortable with HTML and CSS', 'A portfolio of sites you designed'],
  },
  {
    slug: 'product-designer',
    title: 'Product Designer',
    team: 'Product',
    location: 'Berlin or remote (EU)',
    type: 'Full time',
    summary: 'Design web apps and design systems for clients like Meridian, from research to developer handoff.',
    responsibilities: ['Plan and run usability tests', 'Design flows, interfaces and prototypes', 'Build and document components', 'Pair with client engineering teams'],
    requirements: ['Three or more years in product design', 'Fluent in Figma variables and auto layout', 'Comfortable reading front-end code', 'Clear writing'],
  },
  {
    slug: 'delivery-lead',
    title: 'Delivery Lead',
    team: 'Studio',
    location: 'Berlin, hybrid',
    type: 'Full time',
    summary: 'Run two or three builds at a time, keeping clients and the team in step from kickoff to launch.',
    responsibilities: ['Plan sprints, releases and launch dates', 'Keep clients and the team in step', 'Watch scope, budget and quality', 'Write clear status notes'],
    requirements: ['Four or more years delivering digital projects', 'Comfortable with CMS and front-end workflows', 'Organised and calm under deadlines'],
  },
]

export const CONTACT = {
  title: ['Start a', 'project'],
  intro: 'Three short steps. We read every brief ourselves and reply within two working days.',
  budgets: ['Under €20k', '€20k–50k', '€50k–100k', '€100k+'] as const,
  timelines: ['As soon as possible', 'In 1–3 months', 'In 3–6 months', 'Just exploring'] as const,
  services: ['Web design', 'Web development', 'UX/UI', 'E-commerce', 'Performance & accessibility'] as const,
  steps: ['What you need', 'Budget and timing', 'About you'],
}

export const FOOTER = {
  newsletter: { title: 'Studio notes', body: 'One email a month: new work, open roles, nothing else.' },
  legal: `© ${new Date().getFullYear()} Lastwerk Studio GmbH`,
}
