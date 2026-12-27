/**
 * Case studies for /projects/<slug>. Plain data (no JSX): used by the page, the build-time
 * prerender (build/seoPages.js) and the JSON-LD (pageSchema.js).
 *
 * Keep every line true to the live site. Concepts are labelled as concepts; there are no
 * invented clients, quotes or metrics. The one number (Campa's script size) was measured.
 */
export const CASE_STUDIES = [
  {
    slug: 'campa-redesign',
    title: 'Campa Redesign',
    kind: 'Unofficial concept',
    category: 'Website',
    year: '2026',
    link: 'https://camparedign.vercel.app/',
    cover: '/assets/images/works/campa-redesign.webp',
    coverAlt: 'Campa Redesign homepage: a purple Campa Cola can over ice with the five flavours listed beside it',
    metaTitle: 'Campa Redesign: Website Concept Case Study | C2B Studio',
    metaDescription:
      'How C2B Studio designed an unofficial website concept for Campa: a flavour-by-flavour can switcher, the brand story and where to buy, on under 10 KB of JavaScript.',
    summary:
      'An unofficial website concept for Campa, the Indian soft drink brand that returned in 2023. Made as a pitch, not affiliated with Campa or its owner.',
    brief:
      'Show how a heritage Indian soft drink brand could present its relaunch online: lead with the product, show every flavour, tell the story behind the name and send people straight to where they can buy it.',
    approach: [
      'The product carries the page. The first screen is the can itself, large and lit, with the five flavours listed beside it. The arrows and the flavour list switch between the five cans, so every flavour gets the same attention as the cola.',
      'Below the fold the page answers what a shopper asks next: which sizes exist and what they cost, where the brand comes from and where to buy it. The history runs from 1949 to the 2023 relaunch in four short steps.',
      'It is built without a heavy framework. The whole page runs on under 10 KB of JavaScript, so it loads quickly on a phone on mobile data.',
    ],
    features: [
      'Can-by-can flavour switcher: Cola, Orange, Lemon, Power Up and Zero Sugar',
      'Pack sizes and prices from retail listings',
      'Brand history timeline, 1949 to 2023',
      'Where to buy, with a link to an online grocer and a stockist enquiry form (demo)',
      'A clear note on every screen that it is an unofficial concept',
    ],
    stack: ['Vite', 'JavaScript', 'CSS animation'],
    outcome:
      'A live concept used as a pitch piece. It shows the studio’s approach to consumer brand sites: the product first, every flavour shown, the buying path one tap away, and a page light enough for any phone.',
    gallery: [
      { src: '/assets/images/works/case/campa-redesign-1.webp', alt: 'Campa Redesign story section: “Born when the big colas left” over a Campa can', mobile: false },
      { src: '/assets/images/works/case/campa-redesign-2.webp', alt: 'Campa Redesign pack sizes: the 185 ml can card over ice', mobile: false },
    ],
  },
  {
    slug: 'ak-constructions',
    title: 'AK Constructions',
    kind: 'Concept',
    category: 'Website',
    year: '2026',
    link: 'https://akconstructions.vercel.app/',
    cover: '/assets/images/works/ak-constructions.webp',
    coverAlt: 'AK Constructions homepage: an architectural sketch of a house turning into the finished building',
    metaTitle: 'AK Constructions: Design-Build Website Case Study | C2B Studio',
    metaDescription:
      'A website concept for an architecture, engineering and construction practice: a sketch-to-building opening, the design-build process and a project enquiry form.',
    summary:
      'A website concept for an architecture, engineering and construction practice that handles a building from the first sketch to completion.',
    brief:
      'A design-build firm sells one idea: that design, engineering and construction work better as one connected process. The site had to make that idea visible in seconds and turn interest into project enquiries.',
    approach: [
      'The opening shows the idea instead of stating it. The opening animation turns an architectural line drawing of a house into the finished building, under the line “Made of vision. Built to endure.”',
      'The rest of the page follows the order of a real project: why the thinking behind a building matters, a four-stage process from site analysis to the final details, and the layers of a building from the foundation to the finishes.',
      'It ends with three ways to start, depending on how far along a project is, the questions clients ask most and a short enquiry form.',
    ],
    features: [
      'Sketch-to-building opening animation drawn on canvas',
      'Four-stage process: analysis, design on paper, drawing to structure, details',
      'Building layers explained from foundation to finish, with project images',
      'Three engagement options for different project stages',
      'FAQ and a project enquiry form',
    ],
    stack: ['React', 'Vite', 'Canvas animation'],
    outcome:
      'A complete concept site for the construction and architecture sector, showing how a practice can explain its process and collect enquiries in one page.',
    gallery: [
      { src: '/assets/images/works/case/ak-constructions-1.webp', alt: 'AK Constructions section “Every element has a place in the bigger picture” with building images', mobile: false },
      { src: '/assets/images/works/case/ak-constructions-2.webp', alt: 'AK Constructions on a phone', mobile: true },
    ],
  },
  {
    slug: 'orbenyx',
    title: 'Orbenyx',
    kind: 'Concept (own brand)',
    category: 'Website',
    year: '2025',
    link: 'https://orbenyx-portfolio.vercel.app/',
    cover: '/assets/images/works/orbenyx.jpg',
    coverAlt: 'Orbenyx homepage: a chrome spade emblem inside a ring on a starfield, with the line “Engineered for impact”',
    metaTitle: 'Orbenyx: Cinematic Scroll Website Case Study | C2B Studio',
    metaDescription:
      'A showcase site for Orbenyx, our own concept studio brand, built around cinematic scroll-driven animation with GSAP, Lenis and HTML5 canvas.',
    summary:
      'A showcase site for Orbenyx, a concept technology and digital studio brand of our own, made to show what scroll-driven storytelling can do for a brand.',
    brief:
      'Build a studio website that feels like a film: the visitor scrolls and the story moves, while the page still says plainly what the studio does and how to contact it.',
    approach: [
      'Two cinematic image sequences play as the visitor scrolls, drawn frame by frame on a canvas and kept smooth with eased scrolling. The emblem, the starfield and the services scene all move with the scroll instead of on a timer.',
      'Between the scenes the content stays practical: a gallery of industry demos (a fashion store, a clinic with booking, a cafe and a travel agency), the services, the technology the studio works with and a four-step process from brief to launch.',
    ],
    features: [
      'Two scroll-driven cinematic sequences drawn on HTML5 canvas',
      'Smooth, eased scrolling',
      'Work gallery with industry demos',
      'Services, technology ecosystem and a brief-to-launch process',
      'Contact and meeting booking',
    ],
    stack: ['GSAP ScrollTrigger', 'Lenis', 'HTML5 Canvas'],
    outcome:
      'A reference piece for brands that want an immersive, story-led website, and a testbed for the scroll animation techniques the studio uses on client sites.',
    gallery: [
      { src: '/assets/images/works/case/orbenyx-1.webp', alt: 'Orbenyx services scene: a rock in space', mobile: false },
      { src: '/assets/images/works/case/orbenyx-2.webp', alt: 'Orbenyx “Who & What We Are” section', mobile: false },
    ],
  },
  {
    slug: 'prathap',
    title: 'Prathap Creative Development',
    kind: 'Developer portfolio',
    category: 'Web application',
    year: '2025',
    link: 'https://prathapdev.vercel.app/',
    cover: '/assets/images/works/project-2.webp',
    coverAlt: 'Prathap portfolio homepage: a portrait with “Hi, I am Prathap” in large type',
    metaTitle: 'Prathap: Creative Developer Portfolio Case Study | C2B Studio',
    metaDescription:
      'A creative developer portfolio with bold typography, featured projects, detailed service scopes and a 3D tech stack, built with React and Three.js.',
    summary:
      'A portfolio for Prathap, a creative developer and software engineer, showing featured projects, services and the tools behind them.',
    brief:
      'A developer portfolio has to prove skill in the first few seconds and then make it easy to start a project. It should feel crafted without hiding the work.',
    approach: [
      'The opening is a large portrait and name set in bold type, so the visitor knows whose work this is at once.',
      'Featured projects come next, each with a screenshot and one line on what it is. A services section spells out what each kind of project includes, from websites and landing pages to apps, SaaS, ERP and CRM.',
      'A 3D grid of the tech stack and two clear actions, start a project or schedule a meeting, close the page.',
    ],
    features: [
      'Bold typographic opening with portrait',
      'Featured projects with screenshots',
      'Services with detailed scopes for each project type',
      'Interactive 3D tech stack grid',
      'Start-a-project and meeting booking actions',
    ],
    stack: ['React', 'Three.js', 'Canvas 3D', 'Tailwind CSS'],
    outcome:
      'A live portfolio that presents a developer’s projects and services in one place and turns visits into project conversations.',
    gallery: [
      { src: '/assets/images/works/case/prathap-1.webp', alt: 'Prathap portfolio featured projects: Eagles Team and KeyShops', mobile: false },
      { src: '/assets/images/works/case/prathap-2.webp', alt: 'Prathap portfolio on a phone', mobile: true },
    ],
  },
];

export const getCaseStudy = (slug) => CASE_STUDIES.find((c) => c.slug === slug) || null;
export const caseStudyPath = (slug) => `/projects/${slug}`;
